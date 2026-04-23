import { categoryMeta } from '../../types/course';
import type { SectionCategory } from '../../types/course';

const colorMap: Record<string, string> = {
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  blue: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  green: 'bg-green-500/15 text-green-400 border-green-500/30',
  rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  slate: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
};

export function CategoryBadge({ category }: { category: SectionCategory }) {
  const meta = categoryMeta[category];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorMap[meta.color] || colorMap.slate}`}>
      {meta.label}
    </span>
  );
}

export function TimeBadge({ minutes }: { minutes: number }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700">
      {minutes}m
    </span>
  );
}

export function TypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    code: 'bg-blue-500/15 text-blue-400',
    document: 'bg-amber-500/15 text-amber-400',
    demo: 'bg-green-500/15 text-green-400',
    review: 'bg-purple-500/15 text-purple-400',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colors[type] || colors.code}`}>
      {type}
    </span>
  );
}
