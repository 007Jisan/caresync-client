"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, AlertTriangle, ArrowLeft } from "lucide-react";
import { paymentService } from "@/services/payment.service";
import type { PaymentRecord } from "@/types/payment";
import { InvoiceDownloadButton } from "@/components/dashboard/InvoiceDownloadButton";
import { formatCurrency } from "@/lib/utils";

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const tranIdParam = params.get("tran_id");
  const bookingRefParam = params.get("ref");

  const [payment, setPayment] = useState<PaymentRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(sessionId));
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (!sessionId) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const verify = async (attemptCount: number) => {
      try {
        const res = await paymentService.getBySessionId(sessionId);
        if (!active) return;
        setPayment(res.data);
        setError("");
        setLoading(false);

        // If webhook hasn't arrived yet, poll read-only status up to 5 times (never mutates DB!)
        if (res.data.status !== "Paid" && attemptCount < 5) {
          timer = setTimeout(() => {
            setAttempts(attemptCount + 1);
            verify(attemptCount + 1);
          }, 2000);
        }
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Could not verify payment session status. Sign in and check your dashboard."
        );
        setLoading(false);
      }
    };

    verify(0);
    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [sessionId]);

  const isVerifiedPaid = payment?.status === "Paid";
  const apptId =
    payment && typeof payment.appointmentId === "object" && payment.appointmentId !== null
      ? payment.appointmentId._id
      : payment
      ? String(payment.appointmentId)
      : "";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <div className="cs-card w-full max-w-md p-8 text-center shadow-xl">
        {loading ? (
          <>
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-teal-200 border-t-teal-700" />
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Verifying Your Payment...
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Checking verified Stripe webhook confirmation. Please wait a moment.
            </p>
          </>
        ) : error ? (
          <>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <AlertTriangle className="h-9 w-9" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Verification Pending
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{error}</p>
          </>
        ) : sessionId && !isVerifiedPaid ? (
          <>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
              <Clock className="h-9 w-9" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Awaiting Webhook Confirmation
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Your consultation will be marked <strong>Confirmed</strong> strictly after the
              verified Stripe webhook event arrives{attempts < 5 ? " (checking...)" : "."}
            </p>
            {payment && (
              <div className="mt-5 space-y-1.5 rounded-xl bg-slate-50 p-4 text-left text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                <p>
                  Booking Ref:{" "}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {payment.bookingReference}
                  </span>
                </p>
                <p>
                  Transaction ID:{" "}
                  <span className="font-mono font-semibold">{payment.transactionId}</span>
                </p>
                <p>
                  Amount:{" "}
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(payment.amount, payment.currency)}
                  </span>
                </p>
                <p>
                  Current Status: <span className="font-semibold">{payment.status}</span>
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Payment Confirmed!
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Your payment has been verified and your consultation slot is confirmed.
            </p>

            <div className="mt-5 space-y-2 rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-4 text-left text-xs text-slate-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-slate-200">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Booking Reference</span>
                <span className="font-bold">
                  {payment?.bookingReference || bookingRefParam || "—"}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Transaction ID</span>
                <span className="font-mono font-semibold">
                  {payment?.transactionId || tranIdParam || "—"}
                </span>
              </div>
              {payment && (
                <>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Amount Paid</span>
                    <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                      {formatCurrency(payment.amount, payment.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Gateway</span>
                    <span className="uppercase font-semibold">{payment.gateway}</span>
                  </div>
                </>
              )}
            </div>

            {apptId && payment && (
              <div className="mt-4 flex justify-center">
                <InvoiceDownloadButton
                  appointmentId={apptId}
                  bookingReference={payment.bookingReference}
                  label="Download PDF Receipt"
                />
              </div>
            )}
          </>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link href="/dashboard/patient" className="cs-btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <Link href="/dashboard/patient/appointments" className="cs-btn-secondary">
            My Appointments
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
