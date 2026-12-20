import { apiRequest } from "./api";
import type { SupportTicket } from "@/types/api";

export const ticketService = {
  submit(payload: { name: string; email: string; subject: string; message: string }) {
    return apiRequest<SupportTicket>("/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
