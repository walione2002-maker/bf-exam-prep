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

const ACADEMIC_INDIGO: ModuleAccent = {
  topBar: 'bg-indigo-600',
  dot: 'bg-indigo-600 dark:bg-indigo-400',
  badgeBg: 'bg-indigo-50/90 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/30',
  badgeText: 'text-indigo-800 dark:text-indigo-300',
  sidebarActive:
    'bg-indigo-50/90 dark:bg-indigo-500/15 text-[#1C1917] dark:text-[#EAEDF3] border-l-2 border-indigo-600 dark:border-indigo-400 font-semibold',
  sidebarNumActive: 'bg-indigo-600 text-white',
  sidebarNumIdle:
    'bg-[#EDEAE2] dark:bg-[#232836] text-[#57534E] dark:text-[#A1A7B5]',
  cardBorderHover:
    'hover:border-indigo-300 dark:hover:border-indigo-500/45 hover:shadow-sm',
  cardTopStripe: 'bg-indigo-600/85 dark:bg-indigo-500/85',
  cardTitleHover: 'group-hover:text-indigo-700 dark:group-hover:text-indigo-300',
  tintBox:
    'bg-[#FBF9F5] dark:bg-[#14171F] border-[#E6E1D6] dark:border-[#282E3D]',
  buttonGradient: 'bg-indigo-600 hover:bg-indigo-700',
};

const ACADEMIC_TEAL: ModuleAccent = {
  ...ACADEMIC_INDIGO,
  dot: 'bg-teal-600 dark:bg-teal-400',
  badgeBg: 'bg-teal-50/90 dark:bg-teal-500/15 border-teal-200 dark:border-teal-500/30',
  badgeText: 'text-teal-800 dark:text-teal-300',
  sidebarActive:
    'bg-teal-50/90 dark:bg-teal-500/15 text-[#1C1917] dark:text-[#EAEDF3] border-l-2 border-teal-600 dark:border-teal-400 font-semibold',
  sidebarNumActive: 'bg-teal-700 text-white',
  cardBorderHover:
    'hover:border-teal-300 dark:hover:border-teal-500/45 hover:shadow-sm',
  cardTopStripe: 'bg-teal-600/85 dark:bg-teal-500/85',
  cardTitleHover: 'group-hover:text-teal-700 dark:group-hover:text-teal-300',
  buttonGradient: 'bg-teal-700 hover:bg-teal-800',
};

const ACADEMIC_AMBER: ModuleAccent = {
  ...ACADEMIC_INDIGO,
  dot: 'bg-amber-600 dark:bg-amber-400',
  badgeBg: 'bg-amber-50/90 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30',
  badgeText: 'text-amber-800 dark:text-amber-300',
  sidebarActive:
    'bg-amber-50/90 dark:bg-amber-500/15 text-[#1C1917] dark:text-[#EAEDF3] border-l-2 border-amber-600 dark:border-amber-400 font-semibold',
  sidebarNumActive: 'bg-amber-700 text-white',
  cardBorderHover:
    'hover:border-amber-300 dark:hover:border-amber-500/45 hover:shadow-sm',
  cardTopStripe: 'bg-amber-600/85 dark:bg-amber-500/85',
  cardTitleHover: 'group-hover:text-amber-700 dark:group-hover:text-amber-300',
  buttonGradient: 'bg-amber-700 hover:bg-amber-800',
};

export const MODULE_ACCENTS: Record<ModuleId, ModuleAccent> = {
  'command-center': ACADEMIC_TEAL,
  tvm: ACADEMIC_INDIGO,
  'fcf-tcja': ACADEMIC_INDIGO,
  'risk-return': ACADEMIC_INDIGO,
  'stocks-valuation': ACADEMIC_INDIGO,
  'cost-of-capital': ACADEMIC_INDIGO,
  'corporate-valuation': ACADEMIC_INDIGO,
  'capital-budgeting': ACADEMIC_INDIGO,
  'cheat-sheet': ACADEMIC_TEAL,
  'concept-quiz': ACADEMIC_TEAL,
  'trap-hunter': ACADEMIC_AMBER,
  'mock-finals': ACADEMIC_AMBER,
};

export function getModuleAccent(id: string): ModuleAccent {
  return MODULE_ACCENTS[id as ModuleId] ?? ACADEMIC_INDIGO;
}
