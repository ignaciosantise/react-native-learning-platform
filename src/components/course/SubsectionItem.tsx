import { CheckCircle2, Circle, Target, BookOpen, HelpCircle } from 'lucide-react';
import type { Subsection } from '../../types/course';
import { useProgress } from '../../context/ProgressContext';
import { ResourceLink } from './ResourceLink';
import { StudyQuestion } from './StudyQuestion';

export function SubsectionItem({ subsection }: { subsection: Subsection }) {
  const { toggle, isCompleted } = useProgress();
  const done = isCompleted(subsection.id);

  return (
    <div id={subsection.id} className="scroll-mt-20">
      <div className={`rounded-xl border transition-all ${done ? 'bg-slate-900/50 border-emerald-500/20' : 'bg-slate-900/30 border-slate-800 hover:border-slate-700'}`}>
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start gap-3">
            <button
              onClick={() => toggle(subsection.id)}
              className="mt-0.5 shrink-0 transition-colors"
            >
              {done ? (
                <CheckCircle2 size={22} className="text-emerald-500" />
              ) : (
                <Circle size={22} className="text-slate-600 hover:text-slate-400" />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <h3 className={`text-base font-semibold ${done ? 'text-slate-500 line-through decoration-slate-700' : 'text-slate-200'}`}>
                {subsection.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                {subsection.description}
              </p>
            </div>
          </div>

          {/* Resources */}
          {subsection.resources.length > 0 && (
            <div className="mt-4 ml-9">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={13} className="text-blue-500/70" />
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Resources</span>
              </div>
              <div className="grid gap-1.5">
                {subsection.resources.map((r) => (
                  <ResourceLink key={r.id} resource={r} />
                ))}
              </div>
            </div>
          )}

          {/* Study Questions */}
          {subsection.studyQuestions.length > 0 && (
            <div className="mt-4 ml-9">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle size={13} className="text-amber-500/70" />
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Study Questions</span>
              </div>
              <div className="space-y-2">
                {subsection.studyQuestions.map((q) => (
                  <StudyQuestion key={q.id} question={q} />
                ))}
              </div>
            </div>
          )}

          {/* Outcomes */}
          {subsection.outcomes.length > 0 && (
            <div className="mt-4 ml-9">
              <div className="flex items-center gap-2 mb-2">
                <Target size={13} className="text-emerald-500/70" />
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Outcomes</span>
              </div>
              <ul className="space-y-1">
                {subsection.outcomes.map((o, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="text-emerald-600 mt-1">-</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
