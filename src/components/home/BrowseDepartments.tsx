"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Baby, Bone, Brain, HeartPulse, Sparkles, Stethoscope, ArrowUpRight } from "lucide-react";
import { departmentService } from "@/services/department.service";
import type { Department } from "@/types/department";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
};

const FALLBACK_DEPARTMENTS: Department[] = [
  { _id: "cardiology", name: "Cardiology", slug: "cardiology", description: "Heart health, ECG review & hypertension care.", icon: "HeartPulse", clinicPartners: [], isActive: true },
  { _id: "neurology", name: "Neurology", slug: "neurology", description: "Migraine, nerve care & sleep disorders.", icon: "Brain", clinicPartners: [], isActive: true },
  { _id: "pediatrics", name: "Pediatrics", slug: "pediatrics", description: "Infant growth, immunity & child wellness.", icon: "Baby", clinicPartners: [], isActive: true },
  { _id: "dermatology", name: "Dermatology", slug: "dermatology", description: "Acne, eczema, hair loss & clinical skin care.", icon: "Sparkles", clinicPartners: [], isActive: true },
  { _id: "orthopedics", name: "Orthopedics", slug: "orthopedics", description: "Spine, joint pain & sports injury recovery.", icon: "Bone", clinicPartners: [], isActive: true },
  { _id: "general-medicine", name: "General Medicine", slug: "general-medicine", description: "Primary care, diabetes & thyroid checkups.", icon: "Stethoscope", clinicPartners: [], isActive: true },
];

export function BrowseDepartments() {
  const [departments, setDepartments] = useState<Department[]>(FALLBACK_DEPARTMENTS);

  useEffect(() => {
    let active = true;
    departmentService
      .list()
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setDepartments(res.data);
        }
      })
      .catch(() => {
        // Keep fallback cards cleanly rendered
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="border-y border-slate-200/70 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Medical Specialties
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Browse by Department
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Choose a clinical department to explore verified specialists and instant consultation slots.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => {
            const Icon = ICON_MAP[dept.icon] || Stethoscope;
            return (
              <Link
                key={dept._id}
                href={`/doctors?department=${encodeURIComponent(dept.name)}`}
                className="cs-card group flex h-full flex-col p-6 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:hover:border-teal-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white dark:bg-teal-950/70 dark:text-teal-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:text-teal-600" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {dept.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {dept.description}
                </p>
                {typeof dept.doctorCount === "number" && (
                  <p className="mt-auto pt-4 text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {dept.doctorCount} verified specialist{dept.doctorCount === 1 ? "" : "s"}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
