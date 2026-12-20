import { apiRequest } from "./api";
import type { Doctor } from "@/types/doctor";
import type { Slot } from "@/types/slot";
import type { Review } from "@/types/review";

export interface DoctorQueryParams {
  search?: string;
  department?: string;
  location?: string;
  mode?: string;
  minFee?: string | number;
  maxFee?: string | number;
  sort?: string;
  page?: number;
  limit?: number;
}

export const doctorService = {
  search(params: DoctorQueryParams = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "" && value !== "all") {
        query.set(key, String(value));
      }
    });
    const qs = query.toString();
    return apiRequest<{ doctors: Doctor[]; locations: string[] }>(
      `/doctors${qs ? `?${qs}` : ""}`
    );
  },
  featured(limit = 6) {
    return apiRequest<Doctor[]>(`/doctors/featured?limit=${limit}`);
  },
  getById(id: string) {
    return apiRequest<{ doctor: Doctor; slots: Slot[]; reviews: Review[] }>(
      `/doctors/${id}`
    );
  },
  getMyProfile() {
    return apiRequest<Doctor>("/doctors/me/profile");
  },
  updateMyProfile(payload: Partial<Doctor>) {
    return apiRequest<Doctor>("/doctors/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
};
