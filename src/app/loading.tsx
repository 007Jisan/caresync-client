export default function GlobalLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-200 border-t-teal-700 dark:border-slate-700 dark:border-t-teal-400" />
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Loading CareSync...
        </p>
      </div>
    </div>
  );
}
