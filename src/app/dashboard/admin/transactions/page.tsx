"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Lock, Search } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useDebounce } from "@/hooks/useDebounce";
import { adminService } from "@/services/admin.service";
import type { PaymentRecord } from "@/types/payment";
import { formatCurrency, formatDate } from "@/lib/utils";

/**
 * Strictly READ-ONLY Transaction Audit view:
 * Admin can never edit or manually override payment statuses.
 */
function AdminTransactionsInner() {
  const [transactions, setTransactions] = useState<PaymentRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    setLoading(true);
    adminService
      .listTransactions(statusFilter, debouncedSearch)
      .then((res) => setTransactions(res.data || []))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load transactions."))
      .finally(() => setLoading(false));
  }, [statusFilter, debouncedSearch]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Transaction Audit
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Lock className="h-3 w-3" />
              Read-Only
            </span>
          </h1>
          <p className="text-sm text-slate-500">
            Immutable audit log of all verified Stripe & SSLCommerz payments. Records cannot be edited manually.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Transaction ID or ref..."
              className="cs-input w-52 pl-9 py-2 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="cs-input w-36 py-2 text-xs"
          >
            <option value="all">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Failed">Failed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading transactions..." />
      ) : transactions.length === 0 ? (
        <div className="cs-card p-8 text-center text-sm text-slate-500">
          No payment transactions found matching the filter.
        </div>
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Booking Ref</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Gateway</th>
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
                  <td className="px-4 py-3 text-xs uppercase font-semibold text-slate-500">
                    {tx.gateway}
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
