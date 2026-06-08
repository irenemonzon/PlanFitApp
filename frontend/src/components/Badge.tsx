export function Badge({ label }: { label: string }) {
  return (
    <span className="capitalize text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full px-2 py-0.5">
      {label}
    </span>
  );
}
