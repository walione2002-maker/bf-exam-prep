import { tvmData } from './modules/tvmData';
import { riskReturnData } from './modules/riskReturnData';
import { stocksValuationData } from './modules/stocksValuationData';
import { costOfCapitalData } from './modules/costOfCapitalData';
import { capitalBudgetingData } from './modules/capitalBudgetingData';
import { fcfTcjaData } from './modules/fcfTcjaData';
import type { ModuleSectionContent } from '../types';

export const ALL_LESSON_MODULES: ModuleSectionContent[] = [
  tvmData,
  riskReturnData,
  stocksValuationData,
  costOfCapitalData,
  capitalBudgetingData,
  fcfTcjaData,
];

export const LESSON_MAP: Partial<Record<string, ModuleSectionContent>> = Object.fromEntries(
  ALL_LESSON_MODULES.map((m) => [m.id, m])
);
