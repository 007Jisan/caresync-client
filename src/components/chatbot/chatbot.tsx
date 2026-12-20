"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, MessageSquareHeart, Send, ShieldAlert, X } from "lucide-react";
import type { ChatMessage } from "@/types/ai";
import type { Doctor } from "@/types/doctor";
import { getStoredToken } from "@/services/api";

/**
 * Floating CareSync AI Chatbot following the implementation guide:
 * uses useState, useEffect, useRef, and native fetch("/api/chat").
 */
export default function Chatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [suggestedDoctors, setSuggestedDoctors] = useState<Doctor[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm CareSync AI. Tell me your symptoms or ask how to find a verified specialist.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: text },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const token = getStoredToken();
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
      if (Array.isArray(data.suggestedDoctors) && data.suggestedDoctors.length > 0) {
        setSuggestedDoctors(data.suggestedDoctors);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (pathname === "/ai-assistant") return null;

  return (
    <>
      {isOpen && (
        <section
          aria-label="CareSync AI Health Assistant"
          className="fixed bottom-20 right-4 z-50 flex h-[min(560px,78vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between bg-teal-700 px-4 py-3 text-white dark:bg-teal-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">CareSync AI Assistant</h3>
                <p className="text-[11px] text-teal-100">Initial triage & booking help</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/ai-assistant"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-white/15 px-2 py-1 text-[11px] font-medium hover:bg-white/25"
              >
                Full View
              </Link>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>AI guidance does not replace professional medical advice. Call 999 for emergencies.</span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto rounded-br-sm bg-teal-700 text-white"
                    : "rounded-bl-sm bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                }`}
              >
                {message.content}
              </div>
            ))}

            {suggestedDoctors.length > 0 && (
              <div className="space-y-1.5 rounded-xl border border-teal-100 bg-teal-50/70 p-2.5 dark:border-teal-900/50 dark:bg-teal-950/30">
                <p className="text-[11px] font-semibold text-teal-800 dark:text-teal-300">
                  Suggested Verified Specialists
                </p>
                {suggestedDoctors.slice(0, 2).map((doc) => (
                  <Link
                    key={doc._id}
                    href={`/doctors/${doc._id}`}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg bg-white px-2.5 py-1.5 text-xs shadow-sm transition hover:bg-teal-50 dark:bg-slate-900 dark:hover:bg-slate-800"
                  >
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {doc.doctorName}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400">
                      {doc.departmentName} • BDT {doc.baseConsultationFee}
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {isLoading && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Analyzing your message...
              </p>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                {error}
                {error.toLowerCase().includes("log in") && (
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="ml-1.5 font-semibold underline"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Describe symptoms or ask a question..."
              maxLength={2000}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white transition hover:bg-teal-800 disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 transition hover:scale-[1.02] hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
      >
        <MessageSquareHeart className="h-4 w-4" />
        {isOpen ? "Close Chat" : "AI Assistant"}
      </button>
    </>
  );
}
