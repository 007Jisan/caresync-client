import { Award, Building2, HeartHandshake, ShieldCheck, Target } from "lucide-react";

const ADVISORS = [
  {
    name: "Prof. Dr. Anisur Rahman",
    role: "Chief Medical Advisor • Cardiology",
    bio: "25+ years leading cardiac care quality programs and digital clinical governance across Dhaka.",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
  },
  {
    name: "Dr. Shirin Akhter",
    role: "Clinical Safety Director • Internal Medicine",
    bio: "Oversees specialist credential verification standards and ethical AI triage protocols.",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
  },
  {
    name: "Dr. Tareq Mahmood",
    role: "Telehealth Standards Lead • Pediatrics",
    bio: "Championing accessible remote follow-ups and structured digital prescriptions for families.",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
  },
];

const PARTNERS = [
  "CareSync Heart Institute",
  "Dhaka Neuro Care",
  "LittleCare Children Clinic",
  "DermaPlus Skin Studio",
  "Apex Ortho & Trauma Care",
  "CareSync Central Clinic",
];

const STANDARDS = [
  {
    title: "Strict Credential Verification",
    desc: "Every specialist undergoes manual license review before earning the CareSync Verified badge.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing & Slots",
    desc: "Clear consultation fees with server-enforced slot locking and zero double-booking.",
    icon: Award,
  },
  {
    title: "Patient-First Privacy",
    desc: "Encrypted authentication, protected symptom logs, and responsible AI disclaimers.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            About CareSync
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Making verified specialist healthcare transparent, timely, and human-centered.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            CareSync was founded to solve everyday healthcare friction: unverified listings,
            unclear clinic schedules, double-booked queues, and fragmented paper prescriptions.
            Our platform unites patients, specialists, and clinical administrators in one secure
            telehealth ecosystem.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="cs-card p-5">
              <Target className="h-5 w-5 text-teal-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">Our Mission</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Deliver guaranteed appointment booking and AI-assisted department discovery for
                every patient across Bangladesh.
              </p>
            </div>
            <div className="cs-card p-5">
              <ShieldCheck className="h-5 w-5 text-teal-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">Our Vision</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                A connected, paperless specialist care network where trust, pricing clarity, and
                timely follow-up come standard.
              </p>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg dark:border-slate-800">
          <img
            src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=900&q=85"
            alt="CareSync medical advisory collaboration"
            className="h-[380px] w-full object-cover"
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Core Clinical Standards
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="cs-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Healthcare Advisory Team
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {ADVISORS.map((advisor) => (
            <div key={advisor.name} className="cs-card flex h-full flex-col overflow-hidden">
              <img
                src={advisor.avatar}
                alt={advisor.name}
                className="h-52 w-full object-cover object-top"
              />
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {advisor.name}
                </h3>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {advisor.role}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{advisor.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-card p-8">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Partner Medical Centers
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((center) => (
            <div
              key={center}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
            >
              <Building2 className="h-4 w-4 text-teal-600" />
              {center}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
