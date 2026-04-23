import { HashRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { SectionPage } from './pages/SectionPage';
import { WeeklyPlanPage } from './pages/WeeklyPlanPage';

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="section/:sectionId" element={<SectionPage />} />
            <Route path="plan" element={<WeeklyPlanPage />} />
            <Route path="*" element={<DashboardPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}
