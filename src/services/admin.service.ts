import { apiRequest } from "./api";
import type { AdminOverviewAnalytics } from "@/types/analytics";
import type { Doctor } from "@/types/doctor";
import type { User, UserRole } from "@/types/user";
import type { PaymentRecord } from "@/types/payment";
import type { SupportTicket } from "@/types/api";

export const adminService = {
  overview() {
    return apiRequest<AdminOverviewAnalytics>("/admin/overview");
  },
  listDoctors(status = "all") {
    return apiRequest<Doctor[]>(`/admin/doctors?status=${encodeURIComponent(status)}`);
  },
  verifyDoctor(
    doctorId: string,
    payload: {
      verificationStatus?: "pending" | "approved" | "rejected";
      isVerified?: boolean;
      rejectionReason?: string;
    }
  ) {
    return apiRequest<Doctor>(`/admin/doctors/${doctorId}/verify`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  toggleDoctorStatus(doctorId: string, isSuspended: boolean) {
    return apiRequest(`/admin/doctors/${doctorId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ isSuspended }),
    });
  },
  listUsers(page = 1, limit = 20) {
    return apiRequest<User[]>(`/admin/users?page=${page}&limit=${limit}`);
  },
  updateUserRole(userId: string, role: UserRole) {
    return apiRequest<User>(`/admin/users/${userId}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
  },
  toggleUserStatus(userId: string, isSuspended: boolean) {
    return apiRequest<User>(`/admin/users/${userId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ isSuspended }),
    });
  },
  listTransactions(status = "all") {
    return apiRequest<PaymentRecord[]>(
      `/admin/transactions?status=${encodeURIComponent(status)}`
    );
  },
  listTickets() {
    return apiRequest<SupportTicket[]>("/admin/tickets");
  },
  updateTicketStatus(id: string, status: "open" | "in_review" | "resolved") {
    return apiRequest<SupportTicket>(`/admin/tickets/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  },
};
