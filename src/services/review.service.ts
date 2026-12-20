import { apiRequest } from "./api";
import type { Review } from "@/types/review";

export const reviewService = {
  testimonials() {
    return apiRequest<Review[]>("/reviews/testimonials");
  },
  byDoctor(doctorId: string) {
    return apiRequest<Review[]>(`/reviews/doctor/${doctorId}`);
  },
  create(payload: { appointmentId: string; rating: number; comment: string }) {
    return apiRequest<Review>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
