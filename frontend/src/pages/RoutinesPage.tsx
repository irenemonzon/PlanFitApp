import { useRoutines, useCreateRoutine, useDeleteRoutine } from '../hooks/useRoutines';
import { CreateRoutineForm } from '../components/CreateRoutineForm';
import { RoutineCard } from '../components/RoutineCard';

export default function RoutinesPage() {
  const { data: routines, isLoading, isError } = useRoutines();
  const create = useCreateRoutine();
  const del = useDeleteRoutine();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Routines</h1>

      <CreateRoutineForm
        onCreate={(name) => create.mutateAsync({ name })}
        isPending={create.isPending}
      />
      {create.isError && (
        <p className="text-red-500 text-sm mb-4">Failed to create routine. Please try again.</p>
      )}

      {isLoading && <p className="text-gray-500">Loading routines…</p>}
      {isError && <p className="text-red-500">Failed to load routines.</p>}
      {!isLoading && !isError && routines?.length === 0 && (
        <p className="text-gray-500">No routines yet. Create one above.</p>
      )}
      <ul className="space-y-3">
        {routines?.map((r) => (
          <RoutineCard key={r.id} routine={r} onDelete={() => del.mutate(r.id)} />
        ))}
      </ul>
    </div>
  );
}
