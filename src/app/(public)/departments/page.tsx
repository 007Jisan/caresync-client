"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Baby, Bone, Brain, Building2, HeartPulse, Sparkles, Stethoscope } from "lucide-react";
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

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    departmentService
      .list()
      .then((res) => setDepartments(res.data || []))
      .catch(() => setDepartments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Care Network
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Clinics & Medical Departments
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Explore our specialized clinical departments and accredited partner medical centers
          across Bangladesh.
        </p>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="cs-card h-56 animate-pulse bg-slate-200/60 dark:bg-slate-800/60" />
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => {
            const Icon = ICON_MAP[dept.icon] || Stethoscope;
            return (
              <div key={dept._id} className="cs-card flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {dept.doctorCount ?? 0} Specialists
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                  {dept.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {dept.description}
                </p>

                {dept.clinicPartners?.length > 0 && (
                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Partner Clinics
                    </p>
                    {dept.clinicPartners.map((clinic) => (
                      <p
                        key={clinic}
                        className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300"
                      >
                        <Building2 className="h-3.5 w-3.5 text-teal-600" />
                        {clinic}
                      </p>
                    ))}
                  </div>
                )}

                <Link
                  href={`/doctors?department=${encodeURIComponent(dept.name)}`}
                  className="cs-btn-primary mt-auto w-full pt-2.5 text-xs"
                >
                  Explore {dept.name} Specialists
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
