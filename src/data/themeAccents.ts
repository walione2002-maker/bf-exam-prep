import type { ModuleId } from '../types';

export interface ModuleAccent {
  topBar: string;
  dot: string;
  badgeBg: string;
  badgeText: string;
  sidebarActive: string;
  sidebarNumActive: string;
  sidebarNumIdle: string;
  cardBorderHover: string;
  cardTopStripe: string;
  cardTitleHover: string;
  tintBox: string;
  buttonGradient: string;
}

const EMERALD: ModuleAccent = {
  topBar: 'from-emerald-500 to-teal-400',
  dot: 'bg-emerald-500',
  badgeBg: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/35',
  badgeText: 'text-emerald-700 dark:text-emerald-300',
  sidebarActive:
    'bg-emerald-50/90 dark:bg-emerald-500/15 text-emerald-950 dark:text-white border-l-2 border-emerald-500 font-semibold',
  sidebarNumActive: 'bg-emerald-600 text-white shadow-2xs',
  sidebarNumIdle:
    'bg-emerald-100/80 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  cardBorderHover:
    'hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:shadow-md hover:shadow-emerald-500/5',
  cardTopStripe: 'bg-gradient-to-r from-emerald-500 to-teal-400',
  cardTitleHover: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-300',
  tintBox:
    'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-500/25',
  buttonGradient: 'from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400',
};

const SKY: ModuleAccent = {
  topBar: 'from-sky-500 to-cyan-400',
  dot: 'bg-sky-500',
  badgeBg: 'bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/35',
  badgeText: 'text-sky-700 dark:text-sky-300',
  sidebarActive:
    'bg-sky-50/90 dark:bg-sky-500/15 text-sky-950 dark:text-white border-l-2 border-sky-500 font-semibold',
  sidebarNumActive: 'bg-sky-600 text-white shadow-2xs',
  sidebarNumIdle: 'bg-sky-100/80 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300',
  cardBorderHover:
    'hover:border-sky-400 dark:hover:border-sky-500/50 hover:shadow-md hover:shadow-sky-500/5',
  cardTopStripe: 'bg-gradient-to-r from-sky-500 to-cyan-400',
  cardTitleHover: 'group-hover:text-sky-700 dark:group-hover:text-sky-300',
  tintBox: 'bg-sky-50/50 dark:bg-sky-950/20 border-sky-200/80 dark:border-sky-500/25',
  buttonGradient: 'from-sky-600 to-cyan-500 hover:from-sky-500 hover:to-cyan-400',
};

const INDIGO: ModuleAccent = {
  topBar: 'from-indigo-500 to-violet-400',
  dot: 'bg-indigo-500',
  badgeBg: 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/35',
  badgeText: 'text-indigo-700 dark:text-indigo-300',
  sidebarActive:
    'bg-indigo-50/90 dark:bg-indigo-500/15 text-indigo-950 dark:text-white border-l-2 border-indigo-500 font-semibold',
  sidebarNumActive: 'bg-indigo-600 text-white shadow-2xs',
  sidebarNumIdle:
    'bg-indigo-100/80 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
  cardBorderHover:
    'hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:shadow-md hover:shadow-indigo-500/5',
  cardTopStripe: 'bg-gradient-to-r from-indigo-500 to-violet-400',
  cardTitleHover: 'group-hover:text-indigo-700 dark:group-hover:text-indigo-300',
  tintBox:
    'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200/80 dark:border-indigo-500/25',
  buttonGradient: 'from-indigo-600 to-violet-500 hover:from-indigo-500 hover:to-violet-400',
};

const AMBER: ModuleAccent = {
  topBar: 'from-amber-500 to-orange-400',
  dot: 'bg-amber-500',
  badgeBg: 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/35',
  badgeText: 'text-amber-700 dark:text-amber-300',
  sidebarActive:
    'bg-amber-50/90 dark:bg-amber-500/15 text-amber-950 dark:text-white border-l-2 border-amber-500 font-semibold',
  sidebarNumActive: 'bg-amber-500 text-white shadow-2xs',
  sidebarNumIdle: 'bg-amber-100/80 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300',
  cardBorderHover:
    'hover:border-amber-400 dark:hover:border-amber-500/50 hover:shadow-md hover:shadow-amber-500/5',
  cardTopStripe: 'bg-gradient-to-r from-amber-500 to-orange-400',
  cardTitleHover: 'group-hover:text-amber-700 dark:group-hover:text-amber-300',
  tintBox:
    'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-500/25',
  buttonGradient: 'from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400',
};

const ROSE: ModuleAccent = {
  topBar: 'from-rose-500 to-pink-400',
  dot: 'bg-rose-500',
  badgeBg: 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/35',
  badgeText: 'text-rose-700 dark:text-rose-300',
  sidebarActive:
    'bg-rose-50/90 dark:bg-rose-500/15 text-rose-950 dark:text-white border-l-2 border-rose-500 font-semibold',
  sidebarNumActive: 'bg-rose-600 text-white shadow-2xs',
  sidebarNumIdle: 'bg-rose-100/80 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300',
  cardBorderHover:
    'hover:border-rose-400 dark:hover:border-rose-500/50 hover:shadow-md hover:shadow-rose-500/5',
  cardTopStripe: 'bg-gradient-to-r from-rose-500 to-pink-400',
  cardTitleHover: 'group-hover:text-rose-700 dark:group-hover:text-rose-300',
  tintBox: 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200/80 dark:border-rose-500/25',
  buttonGradient: 'from-rose-600 to-pink-500 hover:from-rose-500 hover:to-pink-400',
};

const VIOLET: ModuleAccent = {
  topBar: 'from-violet-500 to-fuchsia-400',
  dot: 'bg-violet-500',
  badgeBg: 'bg-violet-50 dark:bg-violet-500/15 border-violet-200 dark:border-violet-500/35',
  badgeText: 'text-violet-700 dark:text-violet-300',
  sidebarActive:
    'bg-violet-50/90 dark:bg-violet-500/15 text-violet-950 dark:text-white border-l-2 border-violet-500 font-semibold',
  sidebarNumActive: 'bg-violet-600 text-white shadow-2xs',
  sidebarNumIdle:
    'bg-violet-100/80 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300',
  cardBorderHover:
    'hover:border-violet-400 dark:hover:border-violet-500/50 hover:shadow-md hover:shadow-violet-500/5',
  cardTopStripe: 'bg-gradient-to-r from-violet-500 to-fuchsia-400',
  cardTitleHover: 'group-hover:text-violet-700 dark:group-hover:text-violet-300',
  tintBox:
    'bg-violet-50/50 dark:bg-violet-950/20 border-violet-200/80 dark:border-violet-500/25',
  buttonGradient: 'from-violet-600 to-fuchsia-500 hover:from-violet-500 hover:to-fuchsia-400',
};

const TEAL: ModuleAccent = {
  topBar: 'from-teal-500 to-emerald-400',
  dot: 'bg-teal-500',
  badgeBg: 'bg-teal-50 dark:bg-teal-500/15 border-teal-200 dark:border-teal-500/35',
  badgeText: 'text-teal-700 dark:text-teal-300',
  sidebarActive:
    'bg-teal-50/90 dark:bg-teal-500/15 text-teal-950 dark:text-white border-l-2 border-teal-500 font-semibold',
  sidebarNumActive: 'bg-teal-600 text-white shadow-2xs',
  sidebarNumIdle: 'bg-teal-100/80 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300',
  cardBorderHover:
    'hover:border-teal-400 dark:hover:border-teal-500/50 hover:shadow-md hover:shadow-teal-500/5',
  cardTopStripe: 'bg-gradient-to-r from-teal-500 to-emerald-400',
  cardTitleHover: 'group-hover:text-teal-700 dark:group-hover:text-teal-300',
  tintBox: 'bg-teal-50/50 dark:bg-teal-950/20 border-teal-200/80 dark:border-teal-500/25',
  buttonGradient: 'from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400',
};

export const MODULE_ACCENTS: Record<ModuleId, ModuleAccent> = {
  'command-center': EMERALD,
  tvm: EMERALD,
  'risk-return': SKY,
  'stocks-valuation': INDIGO,
  'cost-of-capital': AMBER,
  'capital-budgeting': ROSE,
  'fcf-tcja': VIOLET,
  'cheat-sheet': TEAL,
  'trap-hunter': ROSE,
  'concept-quiz': INDIGO,
  'mock-finals': AMBER,
};

export function getModuleAccent(id: string): ModuleAccent {
  return MODULE_ACCENTS[id as ModuleId] ?? EMERALD;
}
