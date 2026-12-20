"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

function SuccessContent() {
  const params = useSearchParams();
  const tranId = params.get("tran_id");
  const bookingRef = params.get("ref");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="cs-card max-w-md p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Successful!
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Your consultation slot is now confirmed. Your receipt and appointment details are available in your dashboard.
        </p>

        {(tranId || bookingRef) && (
          <div className="mt-5 space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
            {bookingRef && (
              <p>
                Booking Ref: <span className="font-bold text-slate-900 dark:text-white">{bookingRef}</span>
              </p>
            )}
            {tranId && (
              <p>
                Transaction ID: <span className="font-mono font-semibold">{tranId}</span>
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link href="/dashboard/patient/appointments" className="cs-btn-primary">
            View My Appointments
          </Link>
          <Link href="/dashboard/patient/payments" className="cs-btn-secondary">
            Payment History
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
