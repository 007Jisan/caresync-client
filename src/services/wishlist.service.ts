import { apiRequest } from "./api";
import type { Doctor } from "@/types/doctor";

export interface WishlistItem {
  _id: string;
  doctorId: Doctor;
  createdAt: string;
}

export const wishlistService = {
  list() {
    return apiRequest<WishlistItem[]>("/wishlist");
  },
  toggle(doctorId: string) {
    return apiRequest<{ saved: boolean; doctorId: string }>(`/wishlist/${doctorId}`, {
      method: "POST",
    });
  },
};
