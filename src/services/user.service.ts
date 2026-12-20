import { apiRequest } from "./api";
import type { User } from "@/types/user";

export const userService = {
  getProfile() {
    return apiRequest<User>("/users/profile");
  },
  updateProfile(payload: Partial<User>) {
    return apiRequest<User>("/users/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append("image", file);
    return apiRequest<{ url: string }>("/upload/avatar", {
      method: "POST",
      body: formData,
    });
  },
};
