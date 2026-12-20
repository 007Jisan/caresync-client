import { apiRequest } from "./api";
import type { Slot } from "@/types/slot";

export const slotService = {
  listPublic(doctorId?: string, date?: string) {
    const query = new URLSearchParams();
    if (doctorId) query.set("doctorId", doctorId);
    if (date) query.set("date", date);
    return apiRequest<Slot[]>(`/slots${query.toString() ? `?${query}` : ""}`);
  },
  listMine() {
    return apiRequest<Slot[]>("/slots/my");
  },
  create(payload: {
    date: string;
    startTime: string;
    endTime: string;
    consultationFee: number;
    mode: "In-Person" | "Online";
  }) {
    return apiRequest<Slot>("/slots", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  update(
    id: string,
    payload: Partial<{
      date: string;
      startTime: string;
      endTime: string;
      consultationFee: number;
      mode: "In-Person" | "Online";
    }>
  ) {
    return apiRequest<Slot>(`/slots/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  remove(id: string) {
    return apiRequest(`/slots/${id}`, { method: "DELETE" });
  },
};
