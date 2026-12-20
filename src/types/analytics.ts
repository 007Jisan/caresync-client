export interface OperatorAnalytics {
  summary: {
    totalRevenue: number;
    paidTransactions: number;
    totalAppointments: number;
    completedAppointments: number;
    averageRating: number;
    totalReviews: number;
  };
  monthlyAppointmentVolume: Array<{
    month: string;
    appointments: number;
    completed: number;
    revenue: number;
  }>;
  statusBreakdown: Array<{
    status: string;
    count: number;
  }>;
}

export interface AdminOverviewAnalytics {
  summary: {
    totalRevenue: number;
    paidTransactions: number;
    totalUsers: number;
    totalDoctors: number;
    pendingDoctors: number;
    activeAppointments: number;
    totalAppointments: number;
  };
  topSpecialties: Array<{
    department: string;
    bookings: number;
    revenue: number;
  }>;
  monthlyRevenue: Array<{
    month: string;
    revenue: number;
    transactions: number;
  }>;
}
