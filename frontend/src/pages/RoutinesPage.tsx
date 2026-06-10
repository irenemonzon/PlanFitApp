import { useRoutines, useCreateRoutine, useDeleteRoutine } from '../hooks/useRoutines';
import { CreateRoutineForm } from '../components/CreateRoutineForm';
import { RoutineCard } from '../components/RoutineCard';

export default function RoutinesPage() {
  const { data: routines, isLoading, isError } = useRoutines();
  const create = useCreateRoutine();
  const del = useDeleteRoutine();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Routines</h1>
        <p className="text-sm text-gray-500 mt-1">Create and manage your workout routines</p>
      </div>

      <CreateRoutineForm
        onCreate={(name) => create.mutateAsync({ name })}
        isPending={create.isPending}
      />
      {create.isError && (
        <p className="text-red-500 text-sm mb-4 -mt-2">Failed to create routine. Please try again.</p>
      )}

      {isLoading && (
        <ul className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i} className="bg-white border border-gray-200 rounded-xl p-5 animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/5" />
            </li>
          ))}
        </ul>
      )}

      {isError && <p className="text-red-500 text-sm">Failed to load routines.</p>}

      {!isLoading && !isError && routines?.length === 0 && (
        <div className="text-center py-16 text-gray-400 border border-dashed border-gray-200 rounded-xl">
          <p className="text-lg font-medium">No routines yet</p>
          <p className="text-sm mt-1">Type a name above and hit Create to get started.</p>
        </div>
      )}

      {routines && routines.length > 0 && (
        <ul className="space-y-3">
          {routines.map((r) => (
            <RoutineCard key={r.id} routine={r} onDelete={() => del.mutate(r.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}
