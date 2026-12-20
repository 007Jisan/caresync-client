"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Ban } from "lucide-react";

function CancelContent() {
  const params = useSearchParams();
  const tranId = params.get("tran_id");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="cs-card max-w-md p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
          <Ban className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Cancelled
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          You cancelled the payment session before completion. You can resume payment or pick a different time slot anytime.
        </p>
        {tranId && (
          <p className="mt-4 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Reference: {tranId}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link href="/dashboard/patient/appointments" className="cs-btn-primary">
            Back to Appointments
          </Link>
          <Link href="/doctors" className="cs-btn-secondary">
            Find Specialists
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={null}>
      <CancelContent />
    </Suspense>
  );
}
