import Link from "next/link";
import { Activity } from "lucide-react";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm transition group-hover:bg-teal-800 dark:bg-teal-600 dark:group-hover:bg-teal-500">
        <Activity className="h-5 w-5" />
      </div>
      {!compact && (
        <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Care<span className="text-teal-700 dark:text-teal-400">Sync</span>
        </span>
      )}
    </Link>
  );
}
