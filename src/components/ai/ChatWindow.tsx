"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send, Sparkles } from "lucide-react";
import type { ChatMessage } from "@/types/ai";
import type { Doctor } from "@/types/doctor";
import { sendAiChatMessage } from "@/services/ai.service";
import { MessageBubble } from "./MessageBubble";
import { SuggestedDoctorCard } from "./SuggestedDoctorCard";
import { MedicalDisclaimer } from "./MedicalDisclaimer";

const QUICK_PROMPTS = [
  "I have recurring headaches and dizziness for 4 days",
  "My 5-year-old has fever and cough since yesterday",
  "I notice skin rash and itching on my arms",
  "How do I book an online consultation and pay?",
];

export function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to CareSync AI Health Assistant! Describe your symptoms or ask about our specialties, and I will suggest the right medical department and verified doctors available on our platform.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [departments, setDepartments] = useState<string[]>([]);
  const [suggestedDoctors, setSuggestedDoctors] = useState<Doctor[]>([]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const data = await sendAiChatMessage(nextMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      if (data.recommendedDepartments?.length) {
        setDepartments(data.recommendedDepartments);
      }
      if (data.suggestedDoctors?.length) {
        setSuggestedDoctors(data.suggestedDoctors);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to get a response right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="cs-card flex h-[640px] flex-col overflow-hidden lg:col-span-8">
        <div className="border-b border-slate-200 p-4 dark:border-slate-800">
          <MedicalDisclaimer />
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 sm:p-5 dark:bg-slate-950/40">
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-400">
              <Sparkles className="h-4 w-4 animate-spin" />
              CareSync AI is analyzing your symptoms...
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
              {error.toLowerCase().includes("log in") && (
                <Link href="/login" className="ml-2 font-bold underline">
                  Sign in here
                </Link>
              )}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2.5 border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={2000}
            placeholder="Describe your symptoms in English or Bangla..."
            className="cs-input flex-1"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="cs-btn-primary px-5"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </form>
      </div>

      <div className="space-y-5 lg:col-span-4">
        <div className="cs-card p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Quick Symptom Prompts
          </h3>
          <div className="mt-3 space-y-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:border-teal-400 hover:bg-teal-50 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-teal-600"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {departments.length > 0 && (
          <div className="cs-card p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recommended Departments
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {departments.map((dept) => (
                <Link
                  key={dept}
                  href={`/doctors?department=${encodeURIComponent(dept)}`}
                  className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-200 dark:bg-teal-950 dark:text-teal-300"
                >
                  {dept} →
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="cs-card p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Matched Verified Specialists
          </h3>
          <div className="mt-3 space-y-2.5">
            {suggestedDoctors.length > 0 ? (
              suggestedDoctors.map((doc) => (
                <SuggestedDoctorCard key={doc._id} doctor={doc} />
              ))
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Describe your symptoms to see relevant CareSync specialists matched from our live database.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
