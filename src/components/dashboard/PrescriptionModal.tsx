"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, X } from "lucide-react";
import type { Appointment, PrescriptionItem } from "@/types/appointment";
import { appointmentService } from "@/services/appointment.service";

export function PrescriptionModal({
  open,
  appointment,
  onClose,
  onSaved,
}: {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [diagnosis, setDiagnosis] = useState(appointment?.prescription?.diagnosis || "");
  const [advice, setAdvice] = useState(appointment?.prescription?.advice || "");
  const [followUpDate, setFollowUpDate] = useState(appointment?.prescription?.followUpDate || "");
  const [consultationNotes, setConsultationNotes] = useState(appointment?.consultationNotes || "");
  const [medicines, setMedicines] = useState<PrescriptionItem[]>(
    appointment?.prescription?.medicines?.length
      ? appointment.prescription.medicines
      : [{ medicine: "", dosage: "", duration: "", instructions: "" }]
  );
  const [saving, setSaving] = useState(false);

  if (!open || !appointment) return null;

  const updateMedicine = (index: number, field: keyof PrescriptionItem, value: string) => {
    setMedicines((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedMedicines = medicines.filter(
        (m) => m.medicine.trim() && m.dosage.trim() && m.duration.trim()
      );
      await appointmentService.issuePrescription(appointment._id, {
        diagnosis: diagnosis.trim(),
        medicines: cleanedMedicines,
        advice: advice.trim(),
        followUpDate: followUpDate || undefined,
        consultationNotes: consultationNotes.trim(),
      });
      toast.success("Digital prescription issued & appointment marked Completed.");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save prescription.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="cs-card my-8 w-full max-w-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Issue Digital Prescription & Notes
            </h3>
            <p className="text-xs text-slate-500">
              Booking Ref: {appointment.bookingReference}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Clinical Diagnosis</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g., Acute viral upper respiratory infection"
              className="cs-input"
              required
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold">Medicines</label>
              <button
                type="button"
                onClick={() =>
                  setMedicines((prev) => [
                    ...prev,
                    { medicine: "", dosage: "", duration: "", instructions: "" },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Medicine
              </button>
            </div>

            {medicines.map((item, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-12">
                <input
                  type="text"
                  placeholder="Medicine name"
                  value={item.medicine}
                  onChange={(e) => updateMedicine(idx, "medicine", e.target.value)}
                  className="cs-input sm:col-span-4"
                />
                <input
                  type="text"
                  placeholder="Dosage (1+0+1)"
                  value={item.dosage}
                  onChange={(e) => updateMedicine(idx, "dosage", e.target.value)}
                  className="cs-input sm:col-span-3"
                />
                <input
                  type="text"
                  placeholder="Duration (7 days)"
                  value={item.duration}
                  onChange={(e) => updateMedicine(idx, "duration", e.target.value)}
                  className="cs-input sm:col-span-4"
                />
                <button
                  type="button"
                  onClick={() => setMedicines((prev) => prev.filter((_, i) => i !== idx))}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50 sm:col-span-1"
                  aria-label="Remove medicine"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Care Advice</label>
              <textarea
                rows={3}
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                placeholder="Rest, hydration, dietary advice..."
                className="cs-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Consultation Notes (downloadable)
              </label>
              <textarea
                rows={3}
                value={consultationNotes}
                onChange={(e) => setConsultationNotes(e.target.value)}
                placeholder="Clinical findings & lab test recommendations..."
                className="cs-input"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">Follow-Up Date (optional)</label>
            <input
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              className="cs-input max-w-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="cs-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="cs-btn-primary">
              {saving ? "Issuing..." : "Issue Prescription"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
