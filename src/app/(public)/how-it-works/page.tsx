import Link from "next/link";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

const FAQS = [
  {
    q: "How are specialists verified on CareSync?",
    a: "Every specialist submits their BMDC registration number and medical license credentials, which our admin clinical team reviews before granting a Verified badge and enabling public bookings.",
  },
  {
    q: "Can two patients book the exact same time slot?",
    a: "No. CareSync enforces both server-side slot collision checks and a MongoDB partial unique index for confirmed bookings, along with temporary checkout holds.",
  },
  {
    q: "Can I cancel an appointment after booking?",
    a: "You can cancel Pending (unpaid) appointments directly from your Patient Dashboard. Confirmed (paid) bookings can be rescheduled or reviewed via CareSync support.",
  },
  {
    q: "Is the AI Health Assistant a replacement for a doctor?",
    a: "No. It provides initial health triage guidance and helps direct you to the right medical department and verified specialists. For emergencies, always call 999 immediately.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <HowItWorksSection />

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="cs-card p-8">
          <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="border-b border-slate-100 pb-5 last:border-0 last:pb-0 dark:border-slate-800"
              >
                <h3 className="flex items-start gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  {item.q}
                </h3>
                <p className="mt-2 pl-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/doctors" className="cs-btn-primary">
              Find a Specialist
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/ai-assistant" className="cs-btn-secondary">
              Try AI Health Triage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
