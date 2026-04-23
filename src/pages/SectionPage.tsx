import { useEffect } from 'react';
import { useParams, useLocation, useOutletContext } from 'react-router-dom';
import { sectionMap } from '../data/courseContent';
import { useProgress } from '../context/ProgressContext';
import { SectionView } from '../components/course/SectionView';
import { TopBar } from '../components/layout/TopBar';

export function SectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const location = useLocation();
  const { setLastVisited } = useProgress();
  const { onMenuClick } = useOutletContext<{ onMenuClick: () => void }>();
  const section = sectionId ? sectionMap.get(sectionId) : undefined;

  useEffect(() => {
    if (sectionId) setLastVisited(sectionId);
  }, [sectionId, setLastVisited]);

  // Scroll to hash fragment
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  if (!section) {
    return (
      <div>
        <TopBar title="Not Found" onMenuClick={onMenuClick} />
        <div className="p-6 text-center">
          <p className="text-slate-400">Section not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar
        title={`${section.number}. ${section.title}`}
        subtitle={`${section.subsections.length} topics`}
        onMenuClick={onMenuClick}
      />
      <div className="p-4 sm:p-6">
        <SectionView section={section} />
      </div>
    </div>
  );
}
