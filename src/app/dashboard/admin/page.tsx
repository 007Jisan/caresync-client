"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Activity, CalendarCheck2, DollarSign, ShieldAlert, Users } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueTrendChart, VolumeBarChart } from "@/components/dashboard/AnalyticsCharts";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import type { AdminOverviewAnalytics } from "@/types/analytics";
import { formatCurrency } from "@/lib/utils";

function AdminOverviewInner() {
  const [data, setData] = useState<AdminOverviewAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .overview()
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load admin overview."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Global Platform Overview
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Real-time aggregation metrics across revenue, users, bookings, and top specialties.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Aggregating platform metrics..." />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
              label="Total Platform Revenue"
              value={formatCurrency(data?.summary.totalRevenue || 0)}
              hint={`${data?.summary.paidTransactions || 0} paid transactions`}
              icon={<DollarSign className="h-5 w-5" />}
            />
            <StatsCard
              label="Total Users"
              value={data?.summary.totalUsers || 0}
              hint={`${data?.summary.totalDoctors || 0} registered specialists`}
              icon={<Users className="h-5 w-5" />}
            />
            <StatsCard
              label="Active Appointments"
              value={data?.summary.activeAppointments || 0}
              hint={`${data?.summary.totalAppointments || 0} total bookings`}
              icon={<CalendarCheck2 className="h-5 w-5" />}
            />
            <StatsCard
              label="Pending Verifications"
              value={data?.summary.pendingDoctors || 0}
              hint="Doctors awaiting review"
              icon={
                data?.summary.pendingDoctors ? (
                  <ShieldAlert className="h-5 w-5 text-amber-600" />
                ) : (
                  <Activity className="h-5 w-5" />
                )
              }
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <RevenueTrendChart
              title="Platform Monthly Revenue (BDT)"
              data={(data?.monthlyRevenue || []) as Array<Record<string, unknown>>}
              dataKey="revenue"
              labelKey="month"
            />
            <VolumeBarChart
              title="Top Specialties by Bookings"
              data={(data?.topSpecialties || []) as Array<Record<string, unknown>>}
              dataKey="bookings"
              labelKey="department"
            />
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminOverviewInner />
    </ProtectedRoute>
  );
}
