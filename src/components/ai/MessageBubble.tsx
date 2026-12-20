import { Bot, User } from "lucide-react";
import type { ChatMessage } from "@/types/ai";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? "bg-teal-700 text-white"
            : "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-tr-sm bg-teal-700 text-white"
            : "rounded-tl-sm border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-100"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
