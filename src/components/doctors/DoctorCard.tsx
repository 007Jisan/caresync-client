"use client";

import Link from "next/link";
import { BadgeCheck, CalendarCheck, Heart, MapPin, Star, Video } from "lucide-react";
import type { Doctor } from "@/types/doctor";
import { formatCurrency } from "@/lib/utils";

export function DoctorCard({
  doctor,
  saved = false,
  onToggleWishlist,
}: {
  doctor: Doctor;
  saved?: boolean;
  onToggleWishlist?: (doctorId: string) => void;
}) {
  return (
    <article className="cs-card group flex h-full flex-col overflow-hidden hover:border-teal-300 hover:shadow-md dark:hover:border-teal-700">
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {doctor.avatarUrl ? (
          <img
            src={doctor.avatarUrl}
            alt={doctor.doctorName}
            className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-3xl font-bold text-teal-700">
            {doctor.doctorName.slice(0, 2)}
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          {doctor.isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm dark:bg-slate-900/90 dark:text-emerald-400">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>

        {onToggleWishlist && (
          <button
            type="button"
            onClick={() => onToggleWishlist(doctor._id)}
            aria-label={saved ? "Remove from saved specialists" : "Save specialist"}
            className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition ${
              saved
                ? "bg-rose-500 text-white"
                : "bg-white/95 text-slate-600 hover:text-rose-500 dark:bg-slate-900/90 dark:text-slate-300"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
            {doctor.departmentName}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {Number(doctor.averageRating || 0).toFixed(1)}
            <span className="font-normal text-slate-400">({doctor.totalReviews || 0})</span>
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          {doctor.doctorName}
        </h3>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
          {doctor.specialization}
        </p>

        <div className="mt-3 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <p className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
            {doctor.clinicAffiliation} • {doctor.locationCity}
          </p>
          <p className="flex items-center gap-1.5">
            <Video className="h-3.5 w-3.5 shrink-0 text-sky-600" />
            {doctor.modes.join(" & ")} • {doctor.experienceYears}+ yrs exp.
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Fee
            </p>
            <p className="text-base font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(doctor.baseConsultationFee)}
            </p>
          </div>
          <Link href={`/doctors/${doctor._id}`} className="cs-btn-primary px-3.5 py-2 text-xs">
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Slot
          </Link>
        </div>
      </div>
    </article>
  );
}
