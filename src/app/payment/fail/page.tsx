"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle } from "lucide-react";

function FailContent() {
  const params = useSearchParams();
  const tranId = params.get("tran_id");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="cs-card max-w-md p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
          <XCircle className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Failed
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          We could not complete your payment. No charges were confirmed, and the slot hold has been released.
        </p>
        {tranId && (
          <p className="mt-4 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Transaction: {tranId}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link href="/dashboard/patient/appointments" className="cs-btn-primary">
            Retry from Appointments
          </Link>
          <Link href="/doctors" className="cs-btn-secondary">
            Browse Specialists
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailPage() {
  return (
    <Suspense fallback={null}>
      <FailContent />
    </Suspense>
  );
}
