"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, FilePlus2, PlayCircle, UserCheck, Video } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AppointmentStatusBadge } from "@/components/dashboard/AppointmentStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { PrescriptionModal } from "@/components/dashboard/PrescriptionModal";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { appointmentService } from "@/services/appointment.service";
import type { Appointment } from "@/types/appointment";
import { formatDate } from "@/lib/utils";

function OperatorQueueInner() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [rxTarget, setRxTarget] = useState<Appointment | null>(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const res = await appointmentService.list();
      setAppointments(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load patient queue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const handleUpdate = async (
    id: string,
    payload: {
      status?: "Confirmed" | "In-Progress" | "Completed";
      attendanceStatus?: "present" | "absent";
    }
  ) => {
    try {
      await appointmentService.updateStatus(id, payload);
      toast.success("Patient queue updated.");
      loadQueue();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          My Patients Queue
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Inspect symptom logs, mark attendance, update progress, and issue digital prescriptions.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading scheduled patients..." />
      ) : appointments.length === 0 ? (
        <EmptyState
          title="Your patient queue is empty"
          description="Scheduled consultations will appear here once patients reserve your slots."
        />
      ) : (
        <div className="space-y-4">
          {appointments.map((appt) => {
            const patientObj =
              typeof appt.patientId === "object" && appt.patientId !== null
                ? appt.patientId
                : null;
            return (
              <div key={appt._id} className="cs-card space-y-4 p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {appt.bookingReference}
                      </span>
                      <AppointmentStatusBadge status={appt.status} />
                      <PaymentStatusBadge status={appt.paymentStatus} />
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        Attendance: {appt.attendanceStatus}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {patientObj?.name || "Patient"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {patientObj?.email} • {formatDate(appt.date)} • {appt.startTime}–{appt.endTime} ({appt.mode})
                    </p>
                  </div>
                  {appt.mode === "Online" && appt.meetingLink && (
                    <a
                      href={appt.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="cs-btn-secondary px-3 py-1.5 text-xs"
                    >
                      <Video className="h-3.5 w-3.5" />
                      Video Room
                    </a>
                  )}
                </div>

                <div className="grid gap-3 rounded-xl bg-slate-50 p-3.5 text-xs sm:grid-cols-2 dark:bg-slate-800/50">
                  <div>
                    <p className="font-semibold text-slate-700 dark:text-slate-200">
                      Reported Symptoms
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      {appt.symptoms || "No symptoms recorded."}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 dark:text-slate-200">
                      Medical History
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      {appt.medicalHistorySnapshot || patientObj?.medicalHistory || "None provided."}
                    </p>
                  </div>
                </div>

                {appt.status !== "Cancelled" && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleUpdate(appt._id, { attendanceStatus: "present" })}
                      className="cs-btn-secondary px-3 py-1.5 text-xs"
                    >
                      <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Mark Present
                    </button>
                    {appt.status !== "In-Progress" && appt.status !== "Completed" && (
                      <button
                        type="button"
                        onClick={() => handleUpdate(appt._id, { status: "In-Progress" })}
                        className="cs-btn-secondary px-3 py-1.5 text-xs"
                      >
                        <PlayCircle className="h-3.5 w-3.5 text-indigo-600" />
                        Start Consultation
                      </button>
                    )}
                    {appt.status !== "Completed" && (
                      <button
                        type="button"
                        onClick={() => handleUpdate(appt._id, { status: "Completed" })}
                        className="cs-btn-secondary px-3 py-1.5 text-xs"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Mark Completed
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setRxTarget(appt)}
                      className="cs-btn-primary px-3 py-1.5 text-xs"
                    >
                      <FilePlus2 className="h-3.5 w-3.5" />
                      {appt.prescription?.diagnosis ? "Edit Prescription" : "Issue Prescription"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <PrescriptionModal
        open={Boolean(rxTarget)}
        appointment={rxTarget}
        onClose={() => setRxTarget(null)}
        onSaved={loadQueue}
      />
    </div>
  );
}

export default function OperatorQueuePage() {
  return (
    <ProtectedRoute allowedRoles={["operator"]}>
      <OperatorQueueInner />
    </ProtectedRoute>
  );
}
