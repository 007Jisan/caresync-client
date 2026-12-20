"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Calendar, Clock, Edit2, Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { SlotFormModal } from "@/components/dashboard/SlotFormModal";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { slotService } from "@/services/slot.service";
import type { Slot } from "@/types/slot";
import { formatCurrency, formatDate } from "@/lib/utils";

function OperatorSlotsInner() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Slot | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Slot | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadSlots = useCallback(async () => {
    setLoading(true);
    try {
      const res = await slotService.listMine();
      setSlots(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load slots.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await slotService.remove(deleteTarget._id);
      toast.success("Consultation slot removed.");
      setDeleteTarget(null);
      loadSlots();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete slot.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Manage Schedule & Slots
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Create, edit, or delete consultation slots. Overlapping slots are automatically blocked.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="cs-btn-primary"
        >
          <Plus className="h-4 w-4" />
          Add Time Slot
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your schedule..." />
      ) : slots.length === 0 ? (
        <EmptyState
          title="No consultation slots yet"
          description="Create your first In-Person or Online availability slot so patients can book you."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {slots.map((slot) => (
            <div key={slot._id} className="cs-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    <Calendar className="h-4 w-4 text-teal-600" />
                    {formatDate(slot.date)}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      slot.status === "booked"
                        ? "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300"
                        : slot.status === "held"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    }`}
                  >
                    {slot.status}
                  </span>
                </div>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <Clock className="h-4 w-4 text-slate-400" />
                  {slot.startTime} – {slot.endTime} ({slot.mode})
                </p>
                <p className="mt-2 text-lg font-extrabold text-teal-700 dark:text-teal-400">
                  {formatCurrency(slot.consultationFee)}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(slot);
                    setModalOpen(true);
                  }}
                  className="cs-btn-secondary flex-1 py-1.5 text-xs"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(slot)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <SlotFormModal
        open={modalOpen}
        editingSlot={editing}
        onClose={() => setModalOpen(false)}
        onSaved={loadSlots}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Consultation Slot?"
        description={`Remove the ${deleteTarget?.date} (${deleteTarget?.startTime}–${deleteTarget?.endTime}) slot? Confirmed slots cannot be removed.`}
        confirmLabel="Delete Slot"
        destructive
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default function OperatorSlotsPage() {
  return (
    <ProtectedRoute allowedRoles={["operator"]}>
      <OperatorSlotsInner />
    </ProtectedRoute>
  );
}
