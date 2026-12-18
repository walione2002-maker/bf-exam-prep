import type { ModuleId, ModuleSectionContent } from '../types';

export const LESSON_ORDER: ModuleId[] = [
  'tvm',
  'fcf-tcja',
  'risk-return',
  'stocks-valuation',
  'cost-of-capital',
  'corporate-valuation',
  'capital-budgeting',
];

const LESSON_LOADERS: Partial<
  Record<ModuleId, () => Promise<ModuleSectionContent>>
> = {
  tvm: () => import('./modules/tvmData').then((m) => m.tvmData),
  'fcf-tcja': () => import('./modules/fcfTcjaData').then((m) => m.fcfTcjaData),
  'risk-return': () =>
    import('./modules/riskReturnData').then((m) => m.riskReturnData),
  'stocks-valuation': () =>
    import('./modules/stocksValuationData').then((m) => m.stocksValuationData),
  'cost-of-capital': () =>
    import('./modules/costOfCapitalData').then((m) => m.costOfCapitalData),
  'corporate-valuation': () =>
    import('./modules/corporateValuationData').then(
      (m) => m.corporateValuationData
    ),
  'capital-budgeting': () =>
    import('./modules/capitalBudgetingData').then((m) => m.capitalBudgetingData),
};

const lessonCache = new Map<ModuleId, ModuleSectionContent>();
const inflightLoads = new Map<ModuleId, Promise<ModuleSectionContent>>();

export function isLessonModuleId(id: ModuleId): boolean {
  return id in LESSON_LOADERS;
}

export function getCachedLessonModule(
  id: ModuleId
): ModuleSectionContent | null {
  return lessonCache.get(id) ?? null;
}

export function loadLessonModule(
  id: ModuleId
): Promise<ModuleSectionContent | null> {
  const cached = lessonCache.get(id);
  if (cached) return Promise.resolve(cached);

  const loader = LESSON_LOADERS[id];
  if (!loader) return Promise.resolve(null);

  const inflight = inflightLoads.get(id);
  if (inflight) return inflight;

  const promise = loader()
    .then((mod) => {
      lessonCache.set(id, mod);
      inflightLoads.delete(id);
      return mod;
    })
    .catch((err) => {
      inflightLoads.delete(id);
      throw err;
    });

  inflightLoads.set(id, promise);
  return promise;
}

export function prefetchLessonModule(id: ModuleId): void {
  if (lessonCache.has(id) || inflightLoads.has(id) || !(id in LESSON_LOADERS)) {
    return;
  }
  void loadLessonModule(id).catch(() => {
    // ignore prefetch failures; real navigation will retry
  });
}

export async function loadAllLessonModules(): Promise<ModuleSectionContent[]> {
  const results = await Promise.all(LESSON_ORDER.map((id) => loadLessonModule(id)));
  return results.filter((m): m is ModuleSectionContent => m !== null);
}
