import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Smartphone,
  TabletSmartphone,
  Layers,
  Puzzle,
  Zap,
  Route,
  Calendar,
  Trophy,
  EyeOff,
  Repeat,
  CheckCircle,
  Rocket,
  ChevronDown,
  LayoutDashboard,
  X,
} from 'lucide-react';
import { sections } from '../../data/courseContent';
import { useProgress } from '../../context/ProgressContext';
import { getSectionProgress, getOverallProgress } from '../../lib/progress';
import { ProgressRing } from '../ui/ProgressRing';
import { ProgressBar } from '../ui/ProgressBar';
import type { Section } from '../../types/course';

const iconMap: Record<string, React.ElementType> = {
  Smartphone, TabletSmartphone, Layers, Puzzle, Zap, Route,
  Calendar, Trophy, EyeOff, Repeat, CheckCircle, Rocket,
};

function SidebarSection({ section }: { section: Section }) {
  const { completed } = useProgress();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);
  const progress = getSectionProgress(section, completed);
  const isActive = location.pathname === `/section/${section.id}`;
  const Icon = iconMap[section.icon] || Layers;

  return (
    <div>
      <NavLink
        to={`/section/${section.id}`}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group ${
          isActive
            ? 'bg-blue-500/10 text-blue-400 border-l-2 border-blue-500 ml-0'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
        }`}
        onClick={(e) => {
          if (isActive) {
            e.preventDefault();
            setExpanded(!expanded);
          }
        }}
      >
        <Icon size={16} className="shrink-0" />
        <span className="flex-1 truncate">
          <span className="text-slate-500 mr-1.5">{section.number}.</span>
          {section.title}
        </span>
        {section.subsections.length > 1 && (
          <ChevronDown
            size={14}
            className={`shrink-0 text-slate-600 transition-transform ${expanded || isActive ? 'rotate-180' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          />
        )}
      </NavLink>

      {progress > 0 && (
        <div className="ml-9 mr-3 mt-0.5">
          <ProgressBar value={progress} size="sm" />
        </div>
      )}

      {(expanded || isActive) && section.subsections.length > 1 && (
        <div className="ml-8 mt-1 space-y-0.5">
          {section.subsections.map((sub) => (
            <NavLink
              key={sub.id}
              to={`/section/${section.id}#${sub.id}`}
              className="flex items-center gap-2 px-2 py-1 rounded text-xs text-slate-500 hover:text-slate-300 hover:bg-slate-800/30 transition-colors"
            >
              {completed.has(sub.id) ? (
                <CheckCircle size={12} className="text-emerald-500 shrink-0" />
              ) : (
                <div className="w-3 h-3 rounded-full border border-slate-700 shrink-0" />
              )}
              <span className="truncate">{sub.title}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { completed } = useProgress();
  const overall = getOverallProgress(sections, completed);

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-slate-800 flex flex-col z-40 transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}
      >
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ProgressRing value={overall} size={48} strokeWidth={3} />
            <div>
              <h2 className="text-sm font-semibold text-slate-200">RN Native Dev</h2>
              <p className="text-xs text-slate-500">12-week course</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 text-slate-500 hover:text-slate-300">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                isActive
                  ? 'bg-blue-500/10 text-blue-400'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`
            }
          >
            <LayoutDashboard size={16} />
            Dashboard
          </NavLink>

          <div className="pt-2">
            <p className="px-3 pb-1 text-[10px] uppercase tracking-wider text-slate-600 font-semibold">
              Modules
            </p>
            {sections.map((section) => (
              <SidebarSection key={section.id} section={section} />
            ))}
          </div>

          <div className="pt-2">
            <NavLink
              to="/plan"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-green-500/10 text-green-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`
              }
            >
              <Calendar size={16} />
              12-Week Plan
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}
