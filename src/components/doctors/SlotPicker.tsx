"use client";

import { Calendar, Clock, MapPin, Video } from "lucide-react";
import type { Slot } from "@/types/slot";
import { formatCurrency, formatDate } from "@/lib/utils";

export function SlotPicker({
  slots,
  selectedSlotId,
  onSelect,
}: {
  slots: Slot[];
  selectedSlotId: string | null;
  onSelect: (slot: Slot) => void;
}) {
  if (slots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        No upcoming open consultation slots available right now. Please check back soon.
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {slots.map((slot) => {
        const active = selectedSlotId === slot._id;
        return (
          <button
            key={slot._id}
            type="button"
            onClick={() => onSelect(slot)}
            className={`rounded-2xl border p-4 text-left transition ${
              active
                ? "border-teal-600 bg-teal-50 ring-2 ring-teal-500/20 dark:border-teal-500 dark:bg-teal-950/50"
                : "border-slate-200 bg-white hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                <Calendar className="h-3.5 w-3.5 text-teal-600" />
                {formatDate(slot.date)}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  slot.mode === "Online"
                    ? "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300"
                    : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                }`}
              >
                {slot.mode === "Online" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                {slot.mode}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-100">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {slot.startTime} – {slot.endTime}
              </span>
              <span className="text-xs font-bold text-teal-700 dark:text-teal-400">
                {formatCurrency(slot.consultationFee)}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
