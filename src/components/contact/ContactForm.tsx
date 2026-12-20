"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { ticketService } from "@/services/ticket.service";
import { contactSchema } from "@/lib/validators";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ name, email, subject, message });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please fill in all fields properly.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await ticketService.submit(parsed.data);
      toast.success(res.message || "Support ticket submitted!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit ticket.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="cs-card space-y-4 p-6">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        Submit a Support Ticket
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="cs-input"
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="cs-input"
            required
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Subject
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Booking inquiry, billing help, specialist verification..."
          className="cs-input"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Message
        </label>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how our care support team can assist you..."
          className="cs-input"
          required
        />
      </div>

      <button type="submit" disabled={submitting} className="cs-btn-primary">
        <Send className="h-4 w-4" />
        {submitting ? "Submitting Ticket..." : "Submit Support Ticket"}
      </button>
    </form>
  );
}
