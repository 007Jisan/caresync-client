"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { InvoiceDownloadButton } from "@/components/dashboard/InvoiceDownloadButton";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { paymentService } from "@/services/payment.service";
import type { PaymentRecord } from "@/types/payment";
import { formatCurrency, formatDate } from "@/lib/utils";

function PatientPaymentsInner() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    paymentService
      .listMine()
      .then((res) => setPayments(res.data || []))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load payments."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment History
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Review all SSLCommerz transaction records and download PDF consultation receipts.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading payment history..." />
      ) : payments.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Your consultation payment records and downloadable PDF receipts will appear here."
        />
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Booking Ref</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {payments.map((pay) => {
                const apptId =
                  typeof pay.appointmentId === "object" && pay.appointmentId !== null
                    ? pay.appointmentId._id
                    : String(pay.appointmentId);
                return (
                  <tr key={pay._id}>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold">
                      {pay.transactionId}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium">{pay.bookingReference}</td>
                    <td className="px-4 py-3.5 font-bold">
                      {formatCurrency(pay.amount, pay.currency)}
                    </td>
                    <td className="px-4 py-3.5">
                      <PaymentStatusBadge status={pay.status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {formatDate(pay.paidAt || pay.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <InvoiceDownloadButton
                        appointmentId={apptId}
                        bookingReference={pay.bookingReference}
                        label="Receipt"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function PatientPaymentsPage() {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <PatientPaymentsInner />
    </ProtectedRoute>
  );
}
