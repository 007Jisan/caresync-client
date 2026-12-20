import { API_URL, AUTH_TOKEN_KEY } from "@/lib/constants";
import type { ApiResponse } from "@/types/api";

export class ApiClientError extends Error {
  status: number;
  errors?: Array<{ field: string; message: string }>;

  constructor(
    status: number,
    message: string,
    errors?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(AUTH_TOKEN_KEY, token);
      // Mirror lightweight cookie on frontend origin so Next.js Server Route /api/chat can verify auth
      document.cookie = `caresync_token=${encodeURIComponent(token)}; path=/; max-age=${
        7 * 24 * 60 * 60
      }; SameSite=Lax`;
    } else {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
      document.cookie = "caresync_token=; path=/; max-age=0; SameSite=Lax";
    }
  } catch {
    // ignore storage errors
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;

  const headers = new Headers(options.headers);
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  let payload: ApiResponse<T> | null = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new ApiClientError(
      response.status,
      payload?.message || `Request failed (${response.status})`,
      payload?.errors
    );
  }

  return payload as ApiResponse<T>;
}
