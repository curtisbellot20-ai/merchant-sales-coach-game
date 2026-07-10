import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AgentProvider, useAgent } from './hooks/useAgent';
import Onboarding from './components/Onboarding';
import HUD from './components/HUD';
import Dashboard from './components/Dashboard';
import AcademyMap from './components/AcademyMap';
import LessonSlide from './components/LessonSlide';
import QuizEngine from './components/QuizEngine';
import RoleplaySelect from './components/RoleplaySelect';
import RoleplayArena from './components/RoleplayArena';
import StatementLab from './components/StatementLab';
import Leaderboard from './components/Leaderboard';

function RequireAgent({ children }) {
  const { agent } = useAgent();
  if (!agent) return <Navigate to="/" replace />;
  return children;
}

function Root() {
  const { agent } = useAgent();
  return <Navigate to={agent ? '/dashboard' : '/onboarding'} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Root />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route
        element={
          <RequireAgent>
            <HUD />
          </RequireAgent>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/academy" element={<AcademyMap />} />
        <Route path="/lesson/:pillarId" element={<LessonSlide />} />
        <Route path="/quiz/:pillarId" element={<QuizEngine />} />
        <Route path="/roleplay" element={<RoleplaySelect />} />
        <Route path="/roleplay/:scenarioId" element={<RoleplayArena />} />
        <Route path="/statement-lab" element={<StatementLab />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AgentProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AgentProvider>
  );
}
