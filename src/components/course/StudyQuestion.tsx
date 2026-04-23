import { useState } from 'react';
import { HelpCircle, ChevronDown, Lightbulb } from 'lucide-react';
import type { StudyQuestion as SQType } from '../../types/course';

export function StudyQuestion({ question }: { question: SQType }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="bg-slate-800/30 border border-slate-800 rounded-lg p-3">
      <div className="flex items-start gap-2.5">
        <HelpCircle size={14} className="text-amber-500/70 mt-0.5 shrink-0" />
        <p className="text-sm text-slate-300 flex-1">{question.question}</p>
      </div>
      {question.hint && (
        <div className="mt-2 ml-6">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-amber-400 transition-colors"
          >
            <Lightbulb size={12} />
            {showHint ? 'Hide hint' : 'Show hint'}
            <ChevronDown size={12} className={`transition-transform ${showHint ? 'rotate-180' : ''}`} />
          </button>
          {showHint && (
            <p className="mt-1.5 text-xs text-slate-500 italic bg-amber-500/5 rounded p-2 border border-amber-500/10">
              {question.hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
