import { apiRequest } from "./api";
import type { PaymentRecord } from "@/types/payment";

export interface CheckoutSessionResponse {
  gateway: "stripe" | "sslcommerz";
  sessionId?: string;
  transactionId: string;
  bookingReference: string;
  gatewayUrl: string;
  url: string;
}

export const paymentService = {
  createCheckoutSession(appointmentId: string) {
    return apiRequest<CheckoutSessionResponse>("/payments/create-checkout-session", {
      method: "POST",
      body: JSON.stringify({ appointmentId }),
    });
  },
  init(appointmentId: string) {
    return apiRequest<CheckoutSessionResponse>("/payments/init", {
      method: "POST",
      body: JSON.stringify({ appointmentId }),
    });
  },
  // Read-only lookup for /payment/success (never activates booking from client!)
  getBySessionId(sessionId: string) {
    return apiRequest<PaymentRecord>(
      `/payments/session/${encodeURIComponent(sessionId)}`
    );
  },
  listMine() {
    return apiRequest<PaymentRecord[]>("/payments/my");
  },
};
