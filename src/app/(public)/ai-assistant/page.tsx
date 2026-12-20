import { Sparkles } from "lucide-react";
import { ChatWindow } from "@/components/ai/ChatWindow";

export default function AiAssistantPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
          <Sparkles className="h-3.5 w-3.5" />
          Powered by Google Gemini
        </span>
        <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          CareSync AI Health Assistant
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Describe your symptoms in English or Bangla to receive initial triage guidance,
          recommended departments, and real verified specialists available for booking.
        </p>
      </div>

      <ChatWindow />
    </div>
  );
}
