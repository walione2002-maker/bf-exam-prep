import type { ProgressState } from '../types';

export type SyncStatus = 'loading' | 'synced' | 'saving' | 'local';

export interface RemotePreferences {
  theme?: 'dark' | 'light';
  fontScale?: 'compact' | 'default' | 'large';
  lastModule?: string | null;
}

export interface RemoteUserState {
  progress?: ProgressState;
  preferences?: RemotePreferences;
}

interface GetResponse {
  found: boolean;
  state: RemoteUserState | null;
  offline?: boolean;
}

let initialFetchPromise: Promise<GetResponse> | null = null;
let pendingPatch: RemoteUserState = {};
let saveTimer: number | null = null;
let lifecycleBound = false;
const statusListeners = new Set<() => void>();
let currentStatus: SyncStatus = 'loading';

function notifyStatus(next: SyncStatus) {
  if (currentStatus === next) return;
  currentStatus = next;
  statusListeners.forEach((fn) => fn());
}

export function getSyncStatus(): SyncStatus {
  return currentStatus;
}

export function subscribeSyncStatus(fn: () => void): () => void {
  statusListeners.add(fn);
  return () => {
    statusListeners.delete(fn);
  };
}

function bindLifecycleFlush() {
  if (lifecycleBound || typeof window === 'undefined') return;
  lifecycleBound = true;

  const flushIfHidden = () => {
    if (pendingPatch.progress || pendingPatch.preferences) {
      flushRemoteSave(true);
    }
  };

  window.addEventListener('pagehide', flushIfHidden);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushIfHidden();
    }
  });
}

export function fetchRemoteUserData(): Promise<GetResponse> {
  bindLifecycleFlush();
  if (!initialFetchPromise) {
    notifyStatus('loading');
    initialFetchPromise = fetch('/api/user-data', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then(async (res) => {
        if (!res.ok) {
          notifyStatus('local');
          return { found: false, state: null, offline: true };
        }
        const data = (await res.json()) as GetResponse;
        notifyStatus(data.offline ? 'local' : 'synced');
        return data;
      })
      .catch(() => {
        notifyStatus('local');
        return { found: false, state: null, offline: true };
      });
  }
  return initialFetchPromise;
}

function flushRemoteSave(keepalive = false) {
  const payload = pendingPatch;
  pendingPatch = {};
  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
  }

  if (!payload.progress && !payload.preferences) return;

  notifyStatus('saving');
  fetch('/api/user-data', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive,
  })
    .then((res) => {
      notifyStatus(res.ok ? 'synced' : 'local');
    })
    .catch(() => {
      notifyStatus('local');
    });
}

export function queueRemoteSave(patch: RemoteUserState) {
  bindLifecycleFlush();
  pendingPatch = {
    progress: patch.progress ?? pendingPatch.progress,
    preferences:
      patch.preferences || pendingPatch.preferences
        ? { ...(pendingPatch.preferences ?? {}), ...(patch.preferences ?? {}) }
        : undefined,
  };

  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
  }
  saveTimer = window.setTimeout(() => {
    flushRemoteSave(false);
  }, 600);
}

export async function clearRemoteUserData() {
  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
  }
  pendingPatch = {};
  notifyStatus('saving');
  try {
    const res = await fetch('/api/user-data', { method: 'DELETE' });
    notifyStatus(res.ok ? 'synced' : 'local');
  } catch {
    notifyStatus('local');
  }
}

export function mergeProgressStates(
  local: ProgressState,
  remote: Partial<ProgressState>
): ProgressState {
  const union = (a?: string[], b?: string[]) =>
    Array.from(new Set([...(a ?? []), ...(b ?? [])]));

  const mergeScores = (
    a?: Record<string, number>,
    b?: Record<string, number>
  ): Record<string, number> => {
    const out: Record<string, number> = { ...(a ?? {}) };
    for (const [k, v] of Object.entries(b ?? {})) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        out[k] = Math.max(out[k] ?? 0, v);
      }
    }
    return out;
  };

  return {
    version: 1,
    completedLessons: union(local.completedLessons, remote.completedLessons),
    passedTasks: mergeScores(local.passedTasks, remote.passedTasks),
    solvedConceptChecks: union(local.solvedConceptChecks, remote.solvedConceptChecks),
    solvedTraps: union(local.solvedTraps, remote.solvedTraps),
    passedMocks: mergeScores(local.passedMocks, remote.passedMocks),
    quizCorrectIds: union(local.quizCorrectIds, remote.quizCorrectIds),
  };
}
