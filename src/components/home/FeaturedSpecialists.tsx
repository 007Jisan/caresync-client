"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctorService } from "@/services/doctor.service";
import type { Doctor } from "@/types/doctor";
import { DoctorCard } from "@/components/doctors/DoctorCard";

export function FeaturedSpecialists() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    doctorService
      .featured(6)
      .then((res) => {
        if (active) setDoctors(res.data || []);
      })
      .catch(() => {
        if (active) setDoctors([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Top-Rated Specialists
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured Medical Specialists
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Dynamically fetched verified doctors trusted by patients across Bangladesh.
          </p>
        </div>
        <Link href="/doctors" className="cs-btn-secondary self-start sm:self-auto">
          View All Specialists
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="cs-card h-[380px] animate-pulse bg-slate-200/60 dark:bg-slate-800/60" />
          ))}
        </div>
      ) : doctors.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="cs-card mt-8 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Connect your MongoDB database and run the seed script to display verified featured specialists.
        </div>
      )}
    </section>
  );
}
