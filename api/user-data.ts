import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

interface ProgressPayload {
  version: number;
  completedLessons: string[];
  passedTasks: Record<string, number>;
  solvedConceptChecks?: string[];
  solvedTraps: string[];
  passedMocks: Record<string, number>;
  quizCorrectIds: string[];
}

interface PreferencesPayload {
  theme?: 'dark' | 'light';
  fontScale?: 'compact' | 'default' | 'large';
  lastModule?: string | null;
}

interface UserStatePayload {
  progress?: ProgressPayload;
  preferences?: PreferencesPayload;
}

let cachedSql: ReturnType<typeof neon> | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function getSql() {
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

async function ensureSchema() {
  if (!schemaReadyPromise) {
    const sql = getSql();
    schemaReadyPromise = sql`
      CREATE TABLE IF NOT EXISTS bf_ip_user_state (
        ip_hash TEXT PRIMARY KEY,
        state JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `
      .then(() => undefined)
      .catch((err) => {
        schemaReadyPromise = null;
        throw err;
      });
  }
  return schemaReadyPromise;
}

function isUndefinedTableError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const code = (error as { code?: unknown }).code;
  return code === '42P01';
}

async function runWithSchemaFallback<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (!isUndefinedTableError(error)) throw error;
    await ensureSchema();
    return fn();
  }
}

function getClientIpHash(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const firstIp = forwardedFor ? forwardedFor.split(',')[0]?.trim() : '';
  const realIp = request.headers.get('x-real-ip')?.trim() ?? '';
  const cfIp = request.headers.get('cf-connecting-ip')?.trim() ?? '';
  const rawIp = firstIp || realIp || cfIp || 'local-dev-ip';

  return createHash('sha256')
    .update(`bf-exam-prep-ip-v1:${rawIp}`)
    .digest('hex');
}

function sanitizeStringArray(val: unknown, maxLen = 500): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((item): item is string => typeof item === 'string' && item.length <= 120)
    .slice(0, maxLen);
}

function sanitizeScoreMap(val: unknown, maxKeys = 500): Record<string, number> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, number> = {};
  let count = 0;
  for (const [k, v] of Object.entries(val)) {
    if (count >= maxKeys) break;
    if (typeof k === 'string' && k.length <= 120 && typeof v === 'number' && Number.isFinite(v)) {
      out[k] = Math.max(0, Math.min(100, v));
      count++;
    }
  }
  return out;
}

function sanitizePayload(raw: unknown): UserStatePayload {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const obj = raw as Record<string, unknown>;
  const result: UserStatePayload = {};

  if (obj.progress && typeof obj.progress === 'object' && !Array.isArray(obj.progress)) {
    const p = obj.progress as Record<string, unknown>;
    result.progress = {
      version: 1,
      completedLessons: sanitizeStringArray(p.completedLessons, 50),
      passedTasks: sanitizeScoreMap(p.passedTasks, 500),
      solvedConceptChecks: sanitizeStringArray(p.solvedConceptChecks, 300),
      solvedTraps: sanitizeStringArray(p.solvedTraps, 200),
      passedMocks: sanitizeScoreMap(p.passedMocks, 50),
      quizCorrectIds: sanitizeStringArray(p.quizCorrectIds, 300),
    };
  }

  if (obj.preferences && typeof obj.preferences === 'object' && !Array.isArray(obj.preferences)) {
    const pref = obj.preferences as Record<string, unknown>;
    const cleanPref: PreferencesPayload = {};
    if (pref.theme === 'dark' || pref.theme === 'light') {
      cleanPref.theme = pref.theme;
    }
    if (
      pref.fontScale === 'compact' ||
      pref.fontScale === 'default' ||
      pref.fontScale === 'large'
    ) {
      cleanPref.fontScale = pref.fontScale;
    }
    if (typeof pref.lastModule === 'string' && pref.lastModule.length <= 64) {
      cleanPref.lastModule = pref.lastModule;
    } else if (pref.lastModule === null) {
      cleanPref.lastModule = null;
    }
    result.preferences = cleanPref;
  }

  return result;
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  });
}

export async function GET(request: Request) {
  try {
    const sql = getSql();
    const ipHash = getClientIpHash(request);

    const rows = (await runWithSchemaFallback(
      () => sql`
        SELECT state, updated_at
        FROM bf_ip_user_state
        WHERE ip_hash = ${ipHash}
        LIMIT 1
      `
    )) as Array<{ state: UserStatePayload; updated_at: string }>;

    if (!rows || rows.length === 0) {
      return jsonResponse({ found: false, state: null });
    }

    return jsonResponse({
      found: true,
      state: rows[0].state,
      updatedAt: rows[0].updated_at,
    });
  } catch (error) {
    console.error('GET /api/user-data failed:', error);
    return jsonResponse({ found: false, state: null, offline: true }, 200);
  }
}

export async function PUT(request: Request) {
  try {
    const rawText = await request.text();
    if (rawText.length > 100_000) {
      return jsonResponse({ ok: false, error: 'Payload too large' }, 413);
    }

    const parsed = JSON.parse(rawText) as unknown;
    const incoming = sanitizePayload(parsed);

    const sql = getSql();
    const ipHash = getClientIpHash(request);
    const hasProgress = incoming.progress !== undefined;
    const progressJson = hasProgress ? JSON.stringify(incoming.progress) : null;
    const prefsJson = JSON.stringify(incoming.preferences ?? {});

    // Single atomic JSONB upsert eliminates the extra SELECT round-trip and lost-update races.
    const updated = (await runWithSchemaFallback(
      () => sql`
        INSERT INTO bf_ip_user_state (ip_hash, state, updated_at)
        VALUES (
          ${ipHash},
          CASE
            WHEN ${hasProgress}
              THEN jsonb_build_object('progress', ${progressJson}::jsonb, 'preferences', ${prefsJson}::jsonb)
            ELSE jsonb_build_object('preferences', ${prefsJson}::jsonb)
          END,
          NOW()
        )
        ON CONFLICT (ip_hash)
        DO UPDATE SET
          state = jsonb_strip_nulls(
            jsonb_build_object(
              'progress',
              CASE
                WHEN ${hasProgress} THEN ${progressJson}::jsonb
                ELSE bf_ip_user_state.state -> 'progress'
              END,
              'preferences',
              COALESCE(bf_ip_user_state.state -> 'preferences', '{}'::jsonb) || ${prefsJson}::jsonb
            )
          ),
          updated_at = NOW()
        RETURNING updated_at
      `
    )) as Array<{ updated_at: string }>;

    return jsonResponse({
      ok: true,
      updatedAt: updated?.[0]?.updated_at ?? new Date().toISOString(),
    });
  } catch (error) {
    console.error('PUT /api/user-data failed:', error);
    return jsonResponse({ ok: false }, 500);
  }
}

export async function DELETE(request: Request) {
  try {
    const sql = getSql();
    const ipHash = getClientIpHash(request);

    await runWithSchemaFallback(
      () => sql`
        DELETE FROM bf_ip_user_state
        WHERE ip_hash = ${ipHash}
      `
    );

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error('DELETE /api/user-data failed:', error);
    return jsonResponse({ ok: false }, 500);
  }
}
