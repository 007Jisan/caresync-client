"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CalendarCheck, CreditCard, X } from "lucide-react";
import type { Doctor } from "@/types/doctor";
import type { Slot } from "@/types/slot";
import { appointmentService } from "@/services/appointment.service";
import { paymentService } from "@/services/payment.service";
import { formatCurrency, formatDate } from "@/lib/utils";

export function BookingModal({
  open,
  doctor,
  slot,
  onClose,
}: {
  open: boolean;
  doctor: Doctor;
  slot: Slot | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [symptoms, setSymptoms] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open || !slot) return null;

  const handleConfirmAndPay = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const bookingRes = await appointmentService.create({
        slotId: slot._id,
        symptoms: symptoms.trim(),
        medicalHistory: medicalHistory.trim(),
      });
      const appointmentId = bookingRes.data._id;

      // Initiate SSLCommerz payment session
      const payRes = await paymentService.init(appointmentId);
      if (payRes.data.gatewayUrl) {
        toast.success("Redirecting to SSLCommerz secure payment gateway...");
        window.location.href = payRes.data.gatewayUrl;
        return;
      }

      toast.info(
        payRes.data.message ||
          "Appointment reserved as Pending. Configure SSLCommerz keys to complete live sandbox checkout."
      );
      onClose();
      router.push("/dashboard/patient/appointments");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not reserve this slot.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="cs-card w-full max-w-lg p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Confirm Consultation Booking
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {doctor.doctorName} • {doctor.departmentName}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-teal-100 bg-teal-50/70 p-3 text-xs dark:border-teal-900/50 dark:bg-teal-950/30">
          <div>
            <p className="text-slate-500">Date</p>
            <p className="font-semibold text-slate-900 dark:text-white">{formatDate(slot.date)}</p>
          </div>
          <div>
            <p className="text-slate-500">Time ({slot.mode})</p>
            <p className="font-semibold text-slate-900 dark:text-white">
              {slot.startTime}–{slot.endTime}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Fee</p>
            <p className="font-bold text-teal-700 dark:text-teal-300">
              {formatCurrency(slot.consultationFee)}
            </p>
          </div>
        </div>

        <form onSubmit={handleConfirmAndPay} className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Describe Your Symptoms
            </label>
            <textarea
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., Persistent mild headache for 3 days, dizziness in the morning..."
              className="cs-input"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Relevant Medical History / Allergies (optional)
            </label>
            <textarea
              rows={2}
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              placeholder="Current medications, allergies, prior conditions..."
              className="cs-input"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={onClose} className="cs-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="cs-btn-primary">
              {submitting ? (
                <>
                  <CalendarCheck className="h-4 w-4 animate-pulse" />
                  Reserving...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Reserve & Pay ({formatCurrency(slot.consultationFee)})
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
