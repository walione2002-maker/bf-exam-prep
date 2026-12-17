import { tvmData } from './modules/tvmData';
import { fcfTcjaData } from './modules/fcfTcjaData';
import { riskReturnData } from './modules/riskReturnData';
import { stocksValuationData } from './modules/stocksValuationData';
import { costOfCapitalData } from './modules/costOfCapitalData';
import { corporateValuationData } from './modules/corporateValuationData';
import { capitalBudgetingData } from './modules/capitalBudgetingData';
import type { ModuleSectionContent } from '../types';

export const ALL_LESSON_MODULES: ModuleSectionContent[] = [
  tvmData,
  fcfTcjaData,
  riskReturnData,
  stocksValuationData,
  costOfCapitalData,
  corporateValuationData,
  capitalBudgetingData,
];

export const LESSON_MAP: Partial<Record<string, ModuleSectionContent>> = Object.fromEntries(
  ALL_LESSON_MODULES.map((m) => [m.id, m])
);
