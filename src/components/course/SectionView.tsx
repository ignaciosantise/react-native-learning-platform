import type { Section } from '../../types/course';
import { useProgress } from '../../context/ProgressContext';
import { getSectionProgress } from '../../lib/progress';
import { CategoryBadge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { SubsectionItem } from './SubsectionItem';

export function SectionView({ section }: { section: Section }) {
  const { completed } = useProgress();
  const progress = getSectionProgress(section, completed);
  const doneCount = section.subsections.filter((s) => completed.has(s.id)).length;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <CategoryBadge category={section.category} />
          <span className="text-xs text-slate-500">
            {doneCount}/{section.subsections.length} completed
          </span>
        </div>
        <h2 className="text-2xl font-bold text-slate-100 mb-2">
          <span className="text-slate-600 mr-2">{section.number}.</span>
          {section.title}
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed">{section.description}</p>
        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={progress} size="md" className="flex-1" />
          <span className="text-sm font-medium text-slate-400 w-10 text-right">{progress}%</span>
        </div>
      </div>

      {/* Subsections */}
      <div className="space-y-4">
        {section.subsections.map((sub) => (
          <SubsectionItem key={sub.id} subsection={sub} />
        ))}
      </div>
    </div>
  );
}
