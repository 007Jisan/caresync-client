const STYLES: Record<string, string> = {
  Paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300",
  Unpaid: "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300",
  Failed: "bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300",
  Cancelled: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

export function PaymentStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        STYLES[status] || STYLES.Unpaid
      }`}
    >
      {status}
    </span>
  );
}
