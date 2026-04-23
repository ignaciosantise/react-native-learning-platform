import { useOutletContext } from 'react-router-dom';
import { weeklyPlan } from '../data/weeklyPlan';
import { useProgress } from '../context/ProgressContext';
import { getPlanProgress } from '../lib/progress';
import { ProgressBar } from '../components/ui/ProgressBar';
import { TopBar } from '../components/layout/TopBar';
import { WeekBlockCard } from '../components/plan/WeekBlock';

export function WeeklyPlanPage() {
  const { completed } = useProgress();
  const { onMenuClick } = useOutletContext<{ onMenuClick: () => void }>();
  const progress = getPlanProgress(weeklyPlan, completed);

  const totalObjectives = weeklyPlan.flatMap((b) =>
    b.weeks.flatMap((w) => w.days.flatMap((d) => d.objectives)),
  ).length;
  const doneObjectives = weeklyPlan.flatMap((b) =>
    b.weeks.flatMap((w) => w.days.flatMap((d) => d.objectives)),
  ).filter((o) => completed.has(o.id)).length;

  return (
    <div>
      <TopBar title="12-Week Improvement Plan" subtitle="Daily objectives & deliverables" onMenuClick={onMenuClick} />
      <div className="p-4 sm:p-6 max-w-3xl mx-auto">
        {/* Overview */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-200">Overall Plan Progress</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {doneObjectives}/{totalObjectives} objectives completed
              </p>
            </div>
            <span className="text-2xl font-bold text-slate-200">{progress}%</span>
          </div>
          <ProgressBar value={progress} size="lg" />
        </div>

        {/* Blocks */}
        <div className="space-y-3">
          {weeklyPlan.map((block) => (
            <WeekBlockCard key={block.id} block={block} />
          ))}
        </div>
      </div>
    </div>
  );
}
