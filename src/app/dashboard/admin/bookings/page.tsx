"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { AppointmentStatusBadge } from "@/components/dashboard/AppointmentStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/PaymentStatusBadge";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { appointmentService } from "@/services/appointment.service";
import type { Appointment } from "@/types/appointment";
import { formatCurrency, formatDate } from "@/lib/utils";

function AdminBookingsInner() {
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    appointmentService
      .list()
      .then((res) => setBookings(res.data || []))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load bookings."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          All System Bookings
        </h1>
        <p className="text-sm text-slate-500">
          Platform-wide consultation booking ledger.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading bookings..." />
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">Booking Ref</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Specialist</th>
                <th className="px-4 py-3">Schedule</th>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {bookings.map((appt) => {
                const patient =
                  typeof appt.patientId === "object" && appt.patientId !== null
                    ? appt.patientId.name
                    : "Patient";
                return (
                  <tr key={appt._id}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold">
                      {appt.bookingReference}
                    </td>
                    <td className="px-4 py-3 text-xs">{patient}</td>
                    <td className="px-4 py-3 text-xs font-semibold">{appt.doctorName}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {formatDate(appt.date)} • {appt.startTime} ({appt.mode})
                    </td>
                    <td className="px-4 py-3 text-xs font-bold">
                      {formatCurrency(appt.feeAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <AppointmentStatusBadge status={appt.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PaymentStatusBadge status={appt.paymentStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminBookingsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminBookingsInner />
    </ProtectedRoute>
  );
}
