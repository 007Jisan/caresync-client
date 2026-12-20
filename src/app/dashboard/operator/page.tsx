"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CalendarCheck2, CheckCircle2, DollarSign, Star } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueTrendChart, VolumeBarChart } from "@/components/dashboard/AnalyticsCharts";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { analyticsService } from "@/services/analytics.service";
import type { OperatorAnalytics } from "@/types/analytics";
import { formatCurrency } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

function OperatorOverviewInner() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<OperatorAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService
      .getOperatorAnalytics()
      .then((res) => setAnalytics(res.data))
      .catch((err) => toast.error(err instanceof Error ? err.message : "Failed to load analytics."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Analytics & Earnings
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Powered by MongoDB aggregation pipeline (`$match`, `$group`, `$project`).
          </p>
        </div>

        {user?.verificationStatus && user.verificationStatus !== "approved" && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            Verification Status: {user.verificationStatus.toUpperCase()}
          </span>
        )}
      </div>

      {loading ? (
        <LoadingSpinner label="Calculating aggregation analytics..." />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
              label="Total Revenue"
              value={formatCurrency(analytics?.summary.totalRevenue || 0)}
              hint={`${analytics?.summary.paidTransactions || 0} paid bookings`}
              icon={<DollarSign className="h-5 w-5" />}
            />
            <StatsCard
              label="Total Appointments"
              value={analytics?.summary.totalAppointments || 0}
              icon={<CalendarCheck2 className="h-5 w-5" />}
            />
            <StatsCard
              label="Completed"
              value={analytics?.summary.completedAppointments || 0}
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
            <StatsCard
              label="Average Rating"
              value={`${Number(analytics?.summary.averageRating || 0).toFixed(2)} / 5`}
              hint={`${analytics?.summary.totalReviews || 0} patient reviews`}
              icon={<Star className="h-5 w-5" />}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <RevenueTrendChart
              title="Monthly Revenue Trend (BDT)"
              data={(analytics?.monthlyAppointmentVolume || []) as Array<Record<string, unknown>>}
              dataKey="revenue"
              labelKey="month"
            />
            <VolumeBarChart
              title="Monthly Appointment Volume"
              data={(analytics?.monthlyAppointmentVolume || []) as Array<Record<string, unknown>>}
              dataKey="appointments"
              labelKey="month"
            />
          </div>
        </>
      )}
    </div>
  );
}

export default function OperatorDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["operator"]}>
      <OperatorOverviewInner />
    </ProtectedRoute>
  );
}
