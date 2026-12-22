import type { FormulaLabPageNumber } from './formulaLabData';
import { loadAllLessonModules } from './lessonsRegistry';
import { MODULES_META } from './navigation';
import type { ModuleId } from '../types';

export interface SearchHit {
  id: string;
  kind:
    | 'Module'
    | 'Concept'
    | 'Formula Lab'
    | 'Practice Problem'
    | 'Exam Trap'
    | 'Formula Sheet'
    | 'Mock Paper'
    | 'Definition';
  title: string;
  subtitle: string;
  targetModule: ModuleId;
  targetSectionId?: string;
  formulaLabPage?: FormulaLabPageNumber;
  badge: string;
  /** Precomputed lowercase searchable text for O(n) substring filtering per keystroke */
  haystack: string;
}

let cachedIndex: SearchHit[] | null = null;
let inflightIndex: Promise<SearchHit[]> | null = null;

function withHaystack(hit: Omit<SearchHit, 'haystack'>): SearchHit {
  return {
    ...hit,
    haystack: `${hit.title}\n${hit.subtitle}\n${hit.badge}`.toLowerCase(),
  };
}

export function getCachedSearchIndex(): SearchHit[] | null {
  return cachedIndex;
}

export function loadSearchIndex(): Promise<SearchHit[]> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (inflightIndex) return inflightIndex;

  inflightIndex = Promise.all([
    loadAllLessonModules(),
    import('./formulaLabData'),
    import('./glossary'),
    import('./modules/cheatSheetData'),
    import('./modules/mockExamsData'),
    import('./modules/trapHunterData'),
  ])
    .then(
      ([
        allLessons,
        { FORMULA_LAB_CHAPTERS },
        { FINANCE_GLOSSARY },
        { CHEAT_SHEET_CARDS },
        { MOCK_EXAMS },
        { TRAP_HUNTER_ITEMS },
      ]) => {
        const moduleHits: SearchHit[] = MODULES_META.map((m) =>
          withHaystack({
            id: `mod_${m.id}`,
            kind: 'Module',
            title: `${m.number}. ${m.title}`,
            subtitle: `${m.chapterRef} — ${m.subtitle} (${m.keywords.join(' ')})`,
            targetModule: m.id,
            badge: m.whiteboardRef ?? m.chapterRef,
          })
        );

        const conceptHits: SearchHit[] = allLessons.flatMap((mod) =>
          (mod.conceptSections ?? []).flatMap((sec) => [
            withHaystack({
              id: `sec_${sec.id}`,
              kind: 'Concept',
              title: `${sec.number}. ${sec.title}`,
              subtitle: `${sec.subtitle} — ${sec.practice.numericals.map((n) => n.title).join(' | ')}`,
              targetModule: mod.id,
              targetSectionId: sec.id,
              badge: mod.id.toUpperCase(),
            }),
            ...sec.practice.numericals.map((n, idx) =>
              withHaystack({
                id: `drill_${n.id}`,
                kind: 'Practice Problem',
                title: `${sec.number} Drill ${idx + 1}: ${n.title}`,
                subtitle: `${n.sourceRef} — ${n.prompt}`,
                targetModule: mod.id,
                targetSectionId: sec.id,
                badge: `${mod.id.toUpperCase()} · D${idx + 1}`,
              })
            ),
          ])
        );

        const labHits: SearchHit[] = FORMULA_LAB_CHAPTERS.flatMap((chap) =>
          chap.groups.flatMap((group) =>
            group.items.map((item) =>
              withHaystack({
                id: `lab_${item.id}`,
                kind: 'Formula Lab',
                title: item.title,
                subtitle: `${group.groupTitle} — ${item.examRule}`,
                targetModule: 'cheat-sheet',
                formulaLabPage: chap.pageNumber,
                badge: `Lab Pg ${chap.pageNumber}`,
              })
            )
          )
        );

        const taskHits: SearchHit[] = allLessons.flatMap((mod) =>
          mod.practiceProblems.map((p) =>
            withHaystack({
              id: `prob_${p.id}`,
              kind: 'Practice Problem',
              title: p.title,
              subtitle: p.prompt,
              targetModule: mod.id,
              targetSectionId: `prob_${p.id}`,
              badge: p.sourceRef,
            })
          )
        );

        const trapHits: SearchHit[] = TRAP_HUNTER_ITEMS.map((t) =>
          withHaystack({
            id: `trap_${t.id}`,
            kind: 'Exam Trap',
            title: `Trap #${t.number}: ${t.title}`,
            subtitle: `${t.topic} — ${t.symptom}`,
            targetModule: 'trap-hunter',
            targetSectionId: `trap_${t.id}`,
            badge: t.chapterRef,
          })
        );

        const cheatHits: SearchHit[] = CHEAT_SHEET_CARDS.map((c) =>
          withHaystack({
            id: `cs_${c.id}`,
            kind: 'Formula Sheet',
            title: c.title,
            subtitle: c.description,
            targetModule: 'cheat-sheet',
            badge: c.badge,
          })
        );

        const mockHits: SearchHit[] = MOCK_EXAMS.flatMap((m) => [
          withHaystack({
            id: `mock_${m.id}`,
            kind: 'Mock Paper',
            title: m.title,
            subtitle: m.topicsTested.join(' · '),
            targetModule: 'mock-finals',
            badge: `Paper ${m.number}`,
          }),
          ...m.questions.map((q) =>
            withHaystack({
              id: `mockq_${q.id}`,
              kind: 'Mock Paper',
              title: `Paper ${m.number} Q${q.number}: ${q.title}`,
              subtitle: `${q.topicTag} (${q.marks} Marks)`,
              targetModule: 'mock-finals',
              badge: `P${m.number} · ${q.marks}m`,
            })
          ),
        ]);

        const defHits: SearchHit[] = FINANCE_GLOSSARY.map((g) =>
          withHaystack({
            id: `def_${g.term}`,
            kind: 'Definition',
            title: `${g.term} — ${g.fullForm}`,
            subtitle: g.formula ? `${g.definition} (${g.formula})` : g.definition,
            targetModule: 'cheat-sheet',
            badge: 'Definition',
          })
        );

        cachedIndex = [
          ...defHits,
          ...moduleHits,
          ...conceptHits,
          ...labHits,
          ...taskHits,
          ...trapHits,
          ...cheatHits,
          ...mockHits,
        ];
        inflightIndex = null;
        return cachedIndex;
      }
    )
    .catch((err) => {
      inflightIndex = null;
      throw err;
    });

  return inflightIndex;
}
