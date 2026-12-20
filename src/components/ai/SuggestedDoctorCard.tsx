import Link from "next/link";
import { BadgeCheck, CalendarCheck, Star } from "lucide-react";
import type { Doctor } from "@/types/doctor";
import { formatCurrency } from "@/lib/utils";

export function SuggestedDoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-teal-100 bg-white p-3.5 shadow-sm dark:border-teal-900/50 dark:bg-slate-900">
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 truncate text-sm font-bold text-slate-900 dark:text-white">
          {doctor.doctorName}
          {doctor.isVerified && <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-600" />}
        </p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
          {doctor.departmentName} • {doctor.locationCity}
        </p>
        <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
          <span>{formatCurrency(doctor.baseConsultationFee)}</span>
          <span className="inline-flex items-center gap-0.5 text-amber-600">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {Number(doctor.averageRating || 0).toFixed(1)}
          </span>
        </p>
      </div>
      <Link href={`/doctors/${doctor._id}`} className="cs-btn-primary shrink-0 px-3 py-2 text-xs">
        <CalendarCheck className="h-3.5 w-3.5" />
        Book
      </Link>
    </div>
  );
}
