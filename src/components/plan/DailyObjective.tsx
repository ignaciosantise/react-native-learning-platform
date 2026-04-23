import { CheckCircle2, Circle } from 'lucide-react';
import type { DailyObjective as DOType } from '../../types/course';
import { useProgress } from '../../context/ProgressContext';
import { TimeBadge } from '../ui/Badge';

export function DailyObjectiveItem({ objective }: { objective: DOType }) {
  const { toggle, isCompleted } = useProgress();
  const done = isCompleted(objective.id);

  return (
    <div
      className={`flex items-start gap-2.5 py-1.5 ${done ? 'opacity-60' : ''}`}
    >
      <button onClick={() => toggle(objective.id)} className="mt-0.5 shrink-0">
        {done ? (
          <CheckCircle2 size={16} className="text-emerald-500" />
        ) : (
          <Circle size={16} className="text-slate-600 hover:text-slate-400 transition-colors" />
        )}
      </button>
      <span className={`text-sm flex-1 ${done ? 'text-slate-500 line-through decoration-slate-700' : 'text-slate-300'}`}>
        {objective.description}
      </span>
      {objective.estimatedMinutes > 0 && <TimeBadge minutes={objective.estimatedMinutes} />}
    </div>
  );
}
