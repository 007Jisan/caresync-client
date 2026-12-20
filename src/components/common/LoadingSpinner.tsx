export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2.5 py-8">
      <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-teal-200 border-t-teal-700 dark:border-slate-700 dark:border-t-teal-400" />
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}
