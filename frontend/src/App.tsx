import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import ExercisesPage from './pages/ExercisesPage';
import ProfilePage from './pages/ProfilePage';
import RoutinesPage from './pages/RoutinesPage';
import RoutineEditorPage from './pages/RoutineEditorPage';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive ? 'bg-indigo-500 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-700'
  }`;

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-slate-900 sticky top-0 z-40 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-1">
          <span className="font-bold text-white mr-6 text-lg tracking-tight select-none">
            Plan<span className="text-indigo-400">Fit</span>
          </span>
          <NavLink to="/exercises" className={navClass}>Exercises</NavLink>
          <NavLink to="/routines" className={navClass}>Routines</NavLink>
          <NavLink to="/profile" className={navClass}>Profile</NavLink>
        </div>
      </nav>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/exercises" replace />} />
          <Route path="/exercises" element={<ExercisesPage />} />
          <Route path="/routines" element={<RoutinesPage />} />
          <Route path="/routines/:id" element={<RoutineEditorPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}
