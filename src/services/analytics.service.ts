import { apiRequest } from "./api";
import type { OperatorAnalytics } from "@/types/analytics";

export const analyticsService = {
  getOperatorAnalytics(doctorId?: string) {
    const qs = doctorId ? `?doctorId=${encodeURIComponent(doctorId)}` : "";
    return apiRequest<OperatorAnalytics>(`/analytics/operator${qs}`);
  },
};
