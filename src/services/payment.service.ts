import { apiRequest } from "./api";
import type { PaymentRecord } from "@/types/payment";

export const paymentService = {
  init(appointmentId: string) {
    return apiRequest<{
      transactionId: string;
      bookingReference: string;
      gatewayUrl: string | null;
      sandboxConfigured: boolean;
      message?: string;
    }>("/payments/init", {
      method: "POST",
      body: JSON.stringify({ appointmentId }),
    });
  },
  listMine() {
    return apiRequest<PaymentRecord[]>("/payments/my");
  },
};
