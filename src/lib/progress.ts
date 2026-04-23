import type { Section } from '../types/course';
import type { TwoWeekBlock, Week } from '../types/course';

export function getSectionProgress(section: Section, completed: Set<string>): number {
  const total = section.subsections.length;
  if (total === 0) return 100;
  const done = section.subsections.filter((s) => completed.has(s.id)).length;
  return Math.round((done / total) * 100);
}

export function getOverallProgress(sections: Section[], completed: Set<string>): number {
  const allSubs = sections.flatMap((s) => s.subsections);
  if (allSubs.length === 0) return 0;
  const done = allSubs.filter((s) => completed.has(s.id)).length;
  return Math.round((done / allSubs.length) * 100);
}

export function getWeekProgress(week: Week, completed: Set<string>): number {
  const allObjs = week.days.flatMap((d) => d.objectives);
  if (allObjs.length === 0) return 100;
  const done = allObjs.filter((o) => completed.has(o.id)).length;
  return Math.round((done / allObjs.length) * 100);
}

export function getBlockProgress(block: TwoWeekBlock, completed: Set<string>): number {
  const allObjs = block.weeks.flatMap((w) => w.days.flatMap((d) => d.objectives));
  const allDels = block.deliverables;
  const totalItems = allObjs.length + allDels.length;
  if (totalItems === 0) return 100;
  const doneObjs = allObjs.filter((o) => completed.has(o.id)).length;
  const doneDels = allDels.filter((d) => completed.has(d.id)).length;
  return Math.round(((doneObjs + doneDels) / totalItems) * 100);
}

export function getPlanProgress(blocks: TwoWeekBlock[], completed: Set<string>): number {
  const allItems = blocks.flatMap((b) => [
    ...b.weeks.flatMap((w) => w.days.flatMap((d) => d.objectives.map((o) => o.id))),
    ...b.deliverables.map((d) => d.id),
  ]);
  if (allItems.length === 0) return 0;
  const done = allItems.filter((id) => completed.has(id)).length;
  return Math.round((done / allItems.length) * 100);
}
