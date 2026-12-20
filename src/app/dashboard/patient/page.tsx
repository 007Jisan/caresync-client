"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck2, CheckCircle2, Clock, CreditCard, Heart } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { AppointmentStatusBadge } from "@/components/dashboard/AppointmentStatusBadge";
import { appointmentService } from "@/services/appointment.service";
import { paymentService } from "@/services/payment.service";
import { wishlistService } from "@/services/wishlist.service";
import type { Appointment } from "@/types/appointment";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

function PatientOverviewInner() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [paidTotal, setPaidTotal] = useState(0);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    Promise.all([
      appointmentService.list(),
      paymentService.listMine(),
      wishlistService.list(),
    ])
      .then(([apptRes, payRes, wishRes]) => {
        setAppointments(apptRes.data || []);
        setPaidTotal(
          (payRes.data || [])
            .filter((p) => p.status === "Paid")
            .reduce((s, p) => s + p.amount, 0)
        );
        setSavedCount((wishRes.data || []).length);
      })
      .catch(() => {});
  }, []);

  const pendingCount = appointments.filter((a) => a.status === "Pending").length;
  const completedCount = appointments.filter((a) => a.status === "Completed").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Welcome, {user?.name}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track your consultations, receipts, prescriptions, and saved specialists.
          </p>
        </div>
        <Link href="/doctors" className="cs-btn-primary self-start sm:self-auto">
          Book New Consultation
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Total Bookings"
          value={appointments.length}
          icon={<CalendarCheck2 className="h-5 w-5" />}
        />
        <StatsCard
          label="Pending Payment"
          value={pendingCount}
          icon={<Clock className="h-5 w-5" />}
        />
        <StatsCard
          label="Completed Visits"
          value={completedCount}
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <StatsCard
          label="Total Paid"
          value={formatCurrency(paidTotal)}
          hint={`${savedCount} saved specialist(s)`}
          icon={<CreditCard className="h-5 w-5" />}
        />
      </div>

      <div className="cs-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recent Appointments
          </h2>
          <Link
            href="/dashboard/patient/appointments"
            className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            View All →
          </Link>
        </div>

        {appointments.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No appointments booked yet. Browse verified specialists to book your first consultation.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {appointments.slice(0, 5).map((appt) => (
              <div key={appt._id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {appt.doctorName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {appt.departmentName} • {formatDate(appt.date)} • {appt.startTime} ({appt.mode})
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {formatCurrency(appt.feeAmount)}
                  </span>
                  <AppointmentStatusBadge status={appt.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Heart className="h-4 w-4 text-rose-500" />
        <Link href="/dashboard/patient/wishlist" className="font-semibold text-teal-700 hover:underline dark:text-teal-400">
          View your {savedCount} saved specialists
        </Link>
      </div>
    </div>
  );
}

export default function PatientDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <PatientOverviewInner />
    </ProtectedRoute>
  );
}
