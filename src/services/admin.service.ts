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
  listDoctors(status = "all", search = "") {
    const query = new URLSearchParams();
    if (status && status !== "all") query.set("status", status);
    if (search.trim()) query.set("search", search.trim());
    const qs = query.toString();
    return apiRequest<Doctor[]>(`/admin/doctors${qs ? `?${qs}` : ""}`);
  },
  deleteDoctorListing(doctorId: string) {
    return apiRequest(`/admin/doctors/${doctorId}`, { method: "DELETE" });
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
  listUsers(page = 1, limit = 20, search = "", role = "all") {
    const query = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (search.trim()) query.set("search", search.trim());
    if (role && role !== "all") query.set("role", role);
    return apiRequest<User[]>(`/admin/users?${query.toString()}`);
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
  listTransactions(status = "all", search = "") {
    const query = new URLSearchParams();
    if (status && status !== "all") query.set("status", status);
    if (search.trim()) query.set("search", search.trim());
    const qs = query.toString();
    return apiRequest<PaymentRecord[]>(`/admin/transactions${qs ? `?${qs}` : ""}`);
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
