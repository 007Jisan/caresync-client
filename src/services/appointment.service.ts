import { API_URL } from "@/lib/constants";
import { apiRequest, getStoredToken } from "./api";
import type { Appointment, PrescriptionItem } from "@/types/appointment";

export const appointmentService = {
  list(status?: string) {
    const qs = status && status !== "all" ? `?status=${encodeURIComponent(status)}` : "";
    return apiRequest<Appointment[]>(`/appointments${qs}`);
  },
  getById(id: string) {
    return apiRequest<{ appointment: Appointment; payment: unknown }>(`/appointments/${id}`);
  },
  create(payload: { slotId: string; symptoms?: string; medicalHistory?: string }) {
    return apiRequest<Appointment>("/appointments", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  cancel(id: string, reason?: string) {
    return apiRequest<Appointment>(`/appointments/${id}/cancel`, {
      method: "PATCH",
      body: JSON.stringify({ reason }),
    });
  },
  updateStatus(
    id: string,
    payload: {
      status?: "Confirmed" | "In-Progress" | "Completed";
      attendanceStatus?: "pending" | "present" | "absent";
      meetingLink?: string;
    }
  ) {
    return apiRequest<Appointment>(`/appointments/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  issuePrescription(
    id: string,
    payload: {
      diagnosis: string;
      medicines: PrescriptionItem[];
      advice: string;
      followUpDate?: string;
      consultationNotes?: string;
    }
  ) {
    return apiRequest<Appointment>(`/appointments/${id}/prescription`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  async downloadInvoice(id: string, bookingReference: string) {
    const token = getStoredToken();
    const res = await fetch(`${API_URL}/appointments/${id}/invoice`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to download consultation invoice.");
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CareSync-Invoice-${bookingReference}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};
