"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import type { PaymentRecord } from "@/types/payment";
import { formatCurrency, formatDate } from "@/lib/utils";

function AdminTransactionsInner() {
  const [transactions, setTransactions] = useState<PaymentRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminService
      .listTransactions(statusFilter)
      .then((res) => setTransactions(res.data || []))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load transactions."))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Transaction Audit
          </h1>
          <p className="text-sm text-slate-500">
            Monitor all payment transactions processed through SSLCommerz / Stripe.
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="cs-input w-44"
        >
          <option value="all">All Statuses</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Failed">Failed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading transactions..." />
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Booking Ref</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold">
                    {tx.transactionId}
                  </td>
                  <td className="px-4 py-3 text-xs">{tx.bookingReference}</td>
                  <td className="px-4 py-3 text-xs">
                    {typeof tx.patientId === "object" && tx.patientId !== null
                      ? tx.patientId.name
                      : "Patient"}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold">
                    {typeof tx.doctorId === "object" && tx.doctorId !== null
                      ? tx.doctorId.doctorName
                      : "Doctor"}
                  </td>
                  <td className="px-4 py-3 text-xs font-bold">
                    {formatCurrency(tx.amount, tx.currency)}
                  </td>
                  <td className="px-4 py-3">
                    <PaymentStatusBadge status={tx.status} />
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {formatDate(tx.paidAt || tx.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminTransactionsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminTransactionsInner />
    </ProtectedRoute>
  );
}
