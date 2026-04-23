import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TwoWeekBlock } from '../../types/course';
import { useProgress } from '../../context/ProgressContext';
import { getBlockProgress } from '../../lib/progress';
import { ProgressBar } from '../ui/ProgressBar';
import { DailyObjectiveItem } from './DailyObjective';
import { DeliverableCard } from './DeliverableCard';

export function WeekBlockCard({ block }: { block: TwoWeekBlock }) {
  const [expanded, setExpanded] = useState(false);
  const { completed } = useProgress();
  const progress = getBlockProgress(block, completed);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 p-4 hover:bg-slate-800/30 transition-colors text-left"
      >
        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-400 shrink-0">
          {block.blockNumber}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-200 truncate">{block.title}</h3>
          <div className="flex items-center gap-3 mt-1">
            <ProgressBar value={progress} size="sm" className="flex-1 max-w-48" />
            <span className="text-xs text-slate-500">{progress}%</span>
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-slate-600 transition-transform shrink-0 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Content */}
      {expanded && (
        <div className="border-t border-slate-800 p-4 space-y-6">
          {block.weeks.map((week) => (
            <div key={week.id}>
              <div className="mb-3">
                <h4 className="text-sm font-medium text-slate-300">
                  Week {week.weekNumber}: {week.title}
                </h4>
                <p className="text-xs text-slate-500">{week.theme}</p>
              </div>
              <div className="space-y-3">
                {week.days.map((day) => (
                  <div key={day.id}>
                    <p className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      {day.label}
                    </p>
                    <div className="ml-3.5 space-y-0.5">
                      {day.objectives.map((obj) => (
                        <DailyObjectiveItem key={obj.id} objective={obj} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Deliverables */}
          {block.deliverables.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                Deliverables
              </h4>
              <div className="space-y-2">
                {block.deliverables.map((d) => (
                  <DeliverableCard key={d.id} deliverable={d} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
