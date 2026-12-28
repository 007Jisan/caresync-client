"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { CreditCard, FileDown, FileText, Star, Video, XCircle } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AppointmentStatusBadge } from "@/components/dashboard/AppointmentStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { InvoiceDownloadButton } from "@/components/dashboard/InvoiceDownloadButton";
import { ReviewModal } from "@/components/dashboard/ReviewModal";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { appointmentService } from "@/services/appointment.service";
import { paymentService } from "@/services/payment.service";
import type { Appointment } from "@/types/appointment";
import { formatCurrency, formatDate } from "@/lib/utils";

function PatientAppointmentsInner() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [reviewTarget, setReviewTarget] = useState<Appointment | null>(null);

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await appointmentService.list();
      setAppointments(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await appointmentService.cancel(cancelTarget._id, "Cancelled by patient.");
      toast.success("Pending appointment cancelled and slot released.");
      setCancelTarget(null);
      loadAppointments();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not cancel appointment.");
    } finally {
      setCancelling(false);
    }
  };

  const handleDownloadPrescription = (appt: Appointment) => {
    const lines: string[] = [
      "CARESYNC — DIGITAL PRESCRIPTION & CONSULTATION NOTES",
      "====================================================",
      `Booking Reference : ${appt.bookingReference}`,
      `Specialist        : ${appt.doctorName} (${appt.departmentName})`,
      `Clinic            : ${appt.clinicAffiliation}`,
      `Consultation Date : ${formatDate(appt.date)} | ${appt.startTime} - ${appt.endTime} (${appt.mode})`,
      `Status            : ${appt.status}`,
      "",
    ];

    if (appt.prescription?.diagnosis) {
      lines.push(`DIAGNOSIS: ${appt.prescription.diagnosis}`);
      lines.push("");
      if (appt.prescription.medicines?.length) {
        lines.push("PRESCRIBED MEDICINES:");
        appt.prescription.medicines.forEach((m, idx) => {
          lines.push(
            `  ${idx + 1}. ${m.medicine} — ${m.dosage} (${m.duration})${
              m.instructions ? ` | ${m.instructions}` : ""
            }`
          );
        });
        lines.push("");
      }
      if (appt.prescription.advice) {
        lines.push(`CARE ADVICE: ${appt.prescription.advice}`);
      }
      if (appt.prescription.followUpDate) {
        lines.push(`FOLLOW-UP DATE: ${formatDate(appt.prescription.followUpDate)}`);
      }
      lines.push("");
    }

    if (appt.consultationNotes) {
      lines.push("CONSULTATION NOTES:");
      lines.push(appt.consultationNotes);
      lines.push("");
    }

    lines.push("----------------------------------------------------");
    lines.push("Issued via CareSync Telehealth Platform (support@caresync.com)");

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CareSync-Prescription-${appt.bookingReference}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    toast.success("Prescription & consultation notes downloaded.");
  };

  const handlePayNow = async (appointmentId: string) => {
    try {
      const res = await paymentService.init(appointmentId);
      const redirectUrl = res.data.url || res.data.gatewayUrl;
      if (!redirectUrl) {
        throw new Error("Payment gateway did not return a checkout URL.");
      }
      toast.success("Redirecting to secure payment checkout...");
      window.location.href = redirectUrl;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not initialize checkout.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          My Appointments
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Track status, complete pending payments, cancel pending bookings, and access prescriptions.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your appointments..." />
      ) : appointments.length === 0 ? (
        <EmptyState
          title="No appointments yet"
          description="When you reserve a consultation slot with a specialist, it will appear here."
        />
      ) : (
        <div className="space-y-4">
          {appointments.map((appt) => (
            <div key={appt._id} className="cs-card p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {appt.bookingReference}
                    </span>
                    <AppointmentStatusBadge status={appt.status} />
                    <PaymentStatusBadge status={appt.paymentStatus} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {appt.doctorName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {appt.departmentName} • {appt.clinicAffiliation} • {formatDate(appt.date)} •{" "}
                    {appt.startTime}–{appt.endTime} ({appt.mode})
                  </p>
                  {appt.symptoms && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold">Symptoms:</span> {appt.symptoms}
                    </p>
                  )}
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-lg font-extrabold text-teal-700 dark:text-teal-400">
                    {formatCurrency(appt.feeAmount)}
                  </p>
                </div>
              </div>

              {(appt.prescription?.diagnosis || appt.consultationNotes) && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                      <FileText className="h-4 w-4" />
                      {appt.prescription?.diagnosis
                        ? `Digital Prescription Issued — ${appt.prescription.diagnosis}`
                        : "Consultation Notes Attached"}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleDownloadPrescription(appt)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-emerald-950"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      Download Notes / Rx
                    </button>
                  </div>
                  {appt.prescription?.medicines?.length ? (
                    <ul className="mt-2 space-y-1 text-slate-700 dark:text-slate-200">
                      {appt.prescription.medicines.map((m, idx) => (
                        <li key={idx}>
                          • <span className="font-semibold">{m.medicine}</span> — {m.dosage} ({m.duration})
                          {m.instructions ? ` • ${m.instructions}` : ""}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {appt.prescription?.advice && (
                    <p className="mt-2 text-slate-600 dark:text-slate-300">
                      <span className="font-semibold">Advice:</span> {appt.prescription.advice}
                    </p>
                  )}
                  {appt.prescription?.followUpDate && (
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      <span className="font-semibold">Follow-Up:</span>{" "}
                      {formatDate(appt.prescription.followUpDate)}
                    </p>
                  )}
                  {appt.consultationNotes && (
                    <p className="mt-2 rounded-lg border border-emerald-200/70 bg-white/80 p-2.5 text-slate-700 dark:border-emerald-900/50 dark:bg-slate-900/60 dark:text-slate-200">
                      <span className="font-semibold">Consultation Notes:</span>{" "}
                      {appt.consultationNotes}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                {appt.status === "Pending" && appt.paymentStatus !== "Paid" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePayNow(appt._id)}
                      className="cs-btn-primary px-3 py-1.5 text-xs"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      Pay Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setCancelTarget(appt)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Cancel Pending
                    </button>
                  </>
                )}

                {appt.mode === "Online" &&
                  appt.meetingLink &&
                  ["Confirmed", "In-Progress"].includes(appt.status) && (
                    <a
                      href={appt.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="cs-btn-primary px-3 py-1.5 text-xs"
                    >
                      <Video className="h-3.5 w-3.5" />
                      Join Video Call
                    </a>
                  )}

                <InvoiceDownloadButton
                  appointmentId={appt._id}
                  bookingReference={appt.bookingReference}
                />

                {appt.status === "Completed" && !appt.userRating && (
                  <button
                    type="button"
                    onClick={() => setReviewTarget(appt)}
                    className="cs-btn-secondary px-3 py-1.5 text-xs text-amber-600 dark:text-amber-400"
                  >
                    <Star className="h-3.5 w-3.5" />
                    Rate Doctor
                  </button>
                )}

                {appt.userRating && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    Rated {appt.userRating}/5
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel Pending Appointment?"
        description={`Cancel booking ${cancelTarget?.bookingReference} with ${cancelTarget?.doctorName}? The slot will be released immediately.`}
        confirmLabel="Yes, Cancel"
        destructive
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />

      <ReviewModal
        open={Boolean(reviewTarget)}
        appointmentId={reviewTarget?._id || null}
        doctorName={reviewTarget?.doctorName || ""}
        onClose={() => setReviewTarget(null)}
        onSubmitted={loadAppointments}
      />
    </div>
  );
}

export default function PatientAppointmentsPage() {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <PatientAppointmentsInner />
    </ProtectedRoute>
  );
}
