import type { Doctor } from "./doctor";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  reply: string;
  recommendedDepartments?: string[];
  suggestedDoctors?: Doctor[];
  disclaimer?: string;
  error?: string;
}
