import type { ChatMessage, ChatResponse } from "@/types/ai";
import { getStoredToken } from "./api";

export async function sendAiChatMessage(
  messages: ChatMessage[]
): Promise<ChatResponse> {
  const token = getStoredToken();
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ messages }),
  });

  const data = (await response.json()) as ChatResponse;
  if (!response.ok) {
    throw new Error(data.error || "Unable to reach CareSync AI right now.");
  }
  return data;
}
