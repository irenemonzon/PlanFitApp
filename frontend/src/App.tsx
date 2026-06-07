import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import ExercisesPage from './pages/ExercisesPage';
import ProfilePage from './pages/ProfilePage';
import RoutinesPage from './pages/RoutinesPage';
import RoutineEditorPage from './pages/RoutineEditorPage';
import RecommendationPage from './pages/RecommendationPage';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded text-sm font-medium transition ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-indigo-600'}`;

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 flex-wrap">
          <span className="font-bold text-indigo-600 mr-4 text-lg">PlanFit</span>
          <NavLink to="/exercises" className={navClass}>Exercises</NavLink>
          <NavLink to="/routines" className={navClass}>Routines</NavLink>
          <NavLink to="/recommend" className={navClass}>Recommend</NavLink>
          <NavLink to="/profile" className={navClass}>Profile</NavLink>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/exercises" replace />} />
          <Route path="/exercises" element={<ExercisesPage />} />
          <Route path="/routines" element={<RoutinesPage />} />
          <Route path="/routines/:id" element={<RoutineEditorPage />} />
          <Route path="/recommend" element={<RecommendationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}
