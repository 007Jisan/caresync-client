import { apiRequest, setStoredToken } from "./api";
import type { User } from "@/types/user";

export interface AuthPayload {
  token: string;
  user: User;
}

export const authService = {
  async register(data: Record<string, unknown>) {
    const res = await apiRequest<AuthPayload>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    setStoredToken(res.data.token);
    return res;
  },

  async login(email: string, password: string) {
    const res = await apiRequest<AuthPayload>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(res.data.token);
    return res;
  },

  async googleLogin(
    payload: { credential?: string; accessToken?: string; role?: "user" | "operator" }
  ) {
    const res = await apiRequest<AuthPayload>("/auth/google", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setStoredToken(res.data.token);
    return res;
  },

  async logout() {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } finally {
      setStoredToken(null);
    }
  },

  async me() {
    return apiRequest<{ user: User }>("/auth/me");
  },
};
