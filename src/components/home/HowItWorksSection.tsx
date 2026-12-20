import { CalendarClock, CreditCard, SearchCheck, Video } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Find Doctor",
    description:
      "Search verified specialists by department, symptom, city, or consultation fee—or ask the AI assistant.",
    icon: SearchCheck,
  },
  {
    step: "02",
    title: "Pick Slot",
    description:
      "Inspect real-time non-overlapping time slots and choose In-Person clinic or Online video consultation.",
    icon: CalendarClock,
  },
  {
    step: "03",
    title: "Instant Payment",
    description:
      "Complete payment securely via SSLCommerz sandbox with instant slot locking and receipt confirmation.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Get Consultation",
    description:
      "Attend your visit, receive a digital prescription, download notes and PDF invoice from your dashboard.",
    icon: Video,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Simple Care Journey
        </p>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          How CareSync Works
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
          From initial symptom guidance to confirmed consultation in four streamlined steps.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="cs-card relative flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white dark:bg-teal-600">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-2xl font-extrabold text-slate-200 dark:text-slate-700">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
