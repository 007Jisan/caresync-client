"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import type { SupportTicket } from "@/types/api";
import { formatDate } from "@/lib/utils";

function AdminTicketsInner() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listTickets();
      setTickets(res.data || []);
    } catch {
      toast.error("Failed to load support tickets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const handleStatusChange = async (
    id: string,
    status: "open" | "in_review" | "resolved"
  ) => {
    try {
      await adminService.updateTicketStatus(id, status);
      toast.success("Ticket status updated.");
      loadTickets();
    } catch {
      toast.error("Could not update ticket status.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Support Tickets
        </h1>
        <p className="text-sm text-slate-500">
          Review and resolve inquiries submitted via the Contact page.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading tickets..." />
      ) : tickets.length === 0 ? (
        <EmptyState
          title="No support tickets yet"
          description="Incoming inquiries from patients and clinics will appear here."
        />
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <div key={ticket._id} className="cs-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {ticket.subject}
                </p>
                <p className="text-xs text-slate-500">
                  {ticket.name} ({ticket.email}) • {formatDate(ticket.createdAt)}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {ticket.message}
                </p>
              </div>
              <select
                value={ticket.status}
                onChange={(e) =>
                  handleStatusChange(
                    ticket._id,
                    e.target.value as "open" | "in_review" | "resolved"
                  )
                }
                className="cs-input w-36 shrink-0 text-xs"
              >
                <option value="open">Open</option>
                <option value="in_review">In Review</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminTicketsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminTicketsInner />
    </ProtectedRoute>
  );
}
