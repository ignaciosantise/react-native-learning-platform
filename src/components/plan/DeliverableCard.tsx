import { CheckCircle2, Circle, Package } from 'lucide-react';
import type { Deliverable } from '../../types/course';
import { useProgress } from '../../context/ProgressContext';
import { TypeBadge } from '../ui/Badge';

export function DeliverableCard({ deliverable }: { deliverable: Deliverable }) {
  const { toggle, isCompleted } = useProgress();
  const done = isCompleted(deliverable.id);

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border transition-all ${
      done ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-slate-800/30 border-slate-800 hover:border-slate-700'
    }`}>
      <button onClick={() => toggle(deliverable.id)} className="mt-0.5 shrink-0">
        {done ? (
          <CheckCircle2 size={18} className="text-emerald-500" />
        ) : (
          <Circle size={18} className="text-slate-600 hover:text-slate-400 transition-colors" />
        )}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Package size={13} className="text-slate-500" />
          <span className={`text-sm font-medium ${done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
            {deliverable.title}
          </span>
          <TypeBadge type={deliverable.type} />
        </div>
        <p className="text-xs text-slate-500">{deliverable.description}</p>
      </div>
    </div>
  );
}
