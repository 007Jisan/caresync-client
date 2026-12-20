"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { X } from "lucide-react";
import type { Slot } from "@/types/slot";
import { slotService } from "@/services/slot.service";

export function SlotFormModal({
  open,
  editingSlot,
  onClose,
  onSaved,
}: {
  open: boolean;
  editingSlot: Slot | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("10:30");
  const [consultationFee, setConsultationFee] = useState("1000");
  const [mode, setMode] = useState<"In-Person" | "Online">("Online");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingSlot) {
      setDate(editingSlot.date);
      setStartTime(editingSlot.startTime);
      setEndTime(editingSlot.endTime);
      setConsultationFee(String(editingSlot.consultationFee));
      setMode(editingSlot.mode);
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().slice(0, 10));
      setStartTime("10:00");
      setEndTime("10:30");
      setConsultationFee("1200");
      setMode("Online");
    }
  }, [editingSlot, open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        date,
        startTime,
        endTime,
        consultationFee: Number(consultationFee),
        mode,
      };
      if (editingSlot) {
        await slotService.update(editingSlot._id, payload);
        toast.success("Consultation slot updated.");
      } else {
        await slotService.create(payload);
        toast.success("Consultation slot created.");
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save slot.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="cs-card w-full max-w-md p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {editingSlot ? "Edit Time Slot" : "Create Consultation Slot"}
            </h3>
            <p className="text-xs text-slate-500">
              Your doctor ID, name & clinic affiliation are injected automatically from your session.
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="cs-input"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="cs-input"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="cs-input"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Consultation Fee (BDT)</label>
              <input
                type="number"
                min={0}
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                className="cs-input"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as "In-Person" | "Online")}
                className="cs-input"
              >
                <option value="Online">Online</option>
                <option value="In-Person">In-Person</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="cs-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="cs-btn-primary">
              {saving ? "Saving..." : editingSlot ? "Update Slot" : "Create Slot"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
