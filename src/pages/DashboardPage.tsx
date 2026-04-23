import { Link, useOutletContext } from 'react-router-dom';
import {
  Smartphone, TabletSmartphone, Layers, Puzzle, Zap, Route,
  Calendar, Trophy, EyeOff, Repeat, CheckCircle, Rocket, ArrowRight,
} from 'lucide-react';
import { sections } from '../data/courseContent';
import { weeklyPlan } from '../data/weeklyPlan';
import { useProgress } from '../context/ProgressContext';
import { getSectionProgress, getOverallProgress, getPlanProgress } from '../lib/progress';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ProgressRing } from '../components/ui/ProgressRing';
import { CategoryBadge } from '../components/ui/Badge';
import { TopBar } from '../components/layout/TopBar';

const iconMap: Record<string, React.ElementType> = {
  Smartphone, TabletSmartphone, Layers, Puzzle, Zap, Route,
  Calendar, Trophy, EyeOff, Repeat, CheckCircle, Rocket,
};

export function DashboardPage() {
  const { completed } = useProgress();
  const { onMenuClick } = useOutletContext<{ onMenuClick: () => void }>();
  const overall = getOverallProgress(sections, completed);
  const planProgress = getPlanProgress(weeklyPlan, completed);
  const totalSubs = sections.flatMap((s) => s.subsections).length;
  const doneSubs = sections.flatMap((s) => s.subsections).filter((s) => completed.has(s.id)).length;

  return (
    <div>
      <TopBar title="Dashboard" subtitle="React Native Native Development" onMenuClick={onMenuClick} />
      <div className="p-4 sm:p-6 max-w-5xl mx-auto">
        {/* Stats overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
            <ProgressRing value={overall} size={56} strokeWidth={4} />
            <div>
              <p className="text-2xl font-bold text-slate-100">{overall}%</p>
              <p className="text-xs text-slate-500">Course Progress</p>
            </div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
            <p className="text-2xl font-bold text-slate-100">{doneSubs}<span className="text-slate-500 text-lg">/{totalSubs}</span></p>
            <p className="text-xs text-slate-500 mt-1">Topics Completed</p>
          </div>
          <Link to="/plan" className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-100">{planProgress}%</p>
                <p className="text-xs text-slate-500 mt-1">12-Week Plan</p>
              </div>
              <ArrowRight size={18} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>
          </Link>
        </div>

        {/* Section grid */}
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sections.map((section) => {
            const progress = getSectionProgress(section, completed);
            const doneCount = section.subsections.filter((s) => completed.has(s.id)).length;
            const Icon = iconMap[section.icon] || Layers;

            return (
              <Link
                key={section.id}
                to={`/section/${section.id}`}
                className="bg-slate-900/30 border border-slate-800 rounded-xl p-4 hover:border-slate-700 hover:bg-slate-900/50 transition-all group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-slate-200 group-hover:text-slate-100 truncate">
                      <span className="text-slate-600 mr-1">{section.number}.</span>
                      {section.title}
                    </h3>
                    <CategoryBadge category={section.category} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ProgressBar value={progress} size="sm" className="flex-1" />
                  <span className="text-xs text-slate-500 w-16 text-right">
                    {doneCount}/{section.subsections.length}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
