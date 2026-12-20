import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4">
      <div className="cs-card max-w-lg p-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
          <Stethoscope className="h-7 w-7" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The page or specialist profile you are looking for may have moved or does not exist.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="cs-btn-primary">
            Back to Home
          </Link>
          <Link href="/doctors" className="cs-btn-secondary">
            Find Specialists
          </Link>
        </div>
      </div>
    </div>
  );
}
