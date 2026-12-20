"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin, Search, ShieldCheck, Sparkles, Video } from "lucide-react";

export function HeroSection() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (location.trim()) params.set("location", location.trim());
    router.push(`/doctors${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-teal-50 via-white to-sky-50 py-16 lg:py-24 dark:border-slate-800 dark:from-slate-950 dark:via-slate-950 dark:to-teal-950/30">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            <ShieldCheck className="h-4 w-4 text-teal-600" />
            Verified Specialists • Instant Slot Confirmation
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Find trusted specialists & book care{" "}
            <span className="text-teal-700 dark:text-teal-400">without the wait.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Explore BMDC-verified doctors, inspect live in-person and online video consultation
            slots, get AI-guided symptom triage, and confirm appointments securely in seconds.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 grid gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg shadow-slate-900/5 sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative sm:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Specialty, doctor, or symptom..."
                className="w-full rounded-xl bg-slate-50 py-3 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-2 focus:ring-teal-500/30 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="relative sm:col-span-4">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City (e.g., Dhaka)"
                className="w-full rounded-xl bg-slate-50 py-3 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-2 focus:ring-teal-500/30 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button type="submit" className="cs-btn-primary py-3 sm:col-span-3">
              Search
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Double-booking protected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video className="h-4 w-4 text-sky-600" />
              Online & In-Person care
            </span>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline dark:text-teal-400"
            >
              <Sparkles className="h-4 w-4" />
              Try AI Health Triage
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-2xl shadow-teal-900/10 dark:border-slate-800 dark:bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=85"
                alt="Telehealth consultation with verified specialist"
                className="h-[360px] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Patient Satisfaction
              </p>
              <p className="text-2xl font-extrabold text-teal-700 dark:text-teal-400">98.4%</p>
            </div>

            <div className="absolute -right-4 top-6 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Verified Clinics
              </p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">60+ Centers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
