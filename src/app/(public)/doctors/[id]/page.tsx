"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CalendarCheck,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { doctorService } from "@/services/doctor.service";
import { useAuth } from "@/hooks/useAuth";
import type { Doctor } from "@/types/doctor";
import type { Slot } from "@/types/slot";
import type { Review } from "@/types/review";
import { SlotPicker } from "@/components/doctors/SlotPicker";
import { BookingModal } from "@/components/doctors/BookingModal";
import { ReviewList } from "@/components/doctors/ReviewList";
import { WishlistButton } from "@/components/doctors/WishlistButton";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { formatCurrency } from "@/lib/utils";

export default function DoctorDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    let active = true;
    setLoading(true);
    doctorService
      .getById(params.id)
      .then((res) => {
        if (!active) return;
        setDoctor(res.data.doctor);
        setSlots(res.data.slots || []);
        setReviews(res.data.reviews || []);
      })
      .catch((err) => {
        if (active) toast.error(err instanceof Error ? err.message : "Specialist not found.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [params?.id]);

  const handleBookClick = () => {
    if (!user) {
      toast.info("Please sign in to book a consultation slot.");
      router.push("/login");
      return;
    }
    if (user.role !== "user") {
      toast.warning("Only Patient accounts can book consultation appointments.");
      return;
    }
    if (!selectedSlot) {
      toast.warning("Please choose an available consultation time slot first.");
      return;
    }
    setBookingOpen(true);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <LoadingSpinner label="Loading specialist profile & slots..." />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Specialist not found</h1>
        <Link href="/doctors" className="cs-btn-primary mt-5">
          Back to Specialists
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/doctors"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Specialists
      </Link>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="cs-card overflow-hidden p-6">
            <div className="flex flex-col gap-5 sm:flex-row">
              <img
                src={
                  doctor.avatarUrl ||
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80"
                }
                alt={doctor.doctorName}
                className="h-36 w-36 shrink-0 rounded-2xl object-cover object-top"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    {doctor.departmentName}
                  </span>
                  <WishlistButton doctorId={doctor._id} />
                </div>

                <h1 className="mt-3 flex flex-wrap items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {doctor.doctorName}
                  {doctor.isVerified && (
                    <BadgeCheck className="h-6 w-6 text-emerald-600" aria-label="Verified Specialist" />
                  )}
                </h1>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {doctor.specialization}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {Number(doctor.averageRating || 0).toFixed(1)} ({doctor.totalReviews} reviews)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-teal-600" />
                    Reg: {doctor.registrationNumber}
                  </span>
                  <span>{doctor.experienceYears}+ yrs experience</span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2 dark:border-slate-800">
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 text-teal-600" />
                <div>
                  <p className="text-xs text-slate-400">Clinic Affiliation</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {doctor.clinicAffiliation}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-teal-600" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {doctor.chamberAddress || doctor.locationCity}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="cs-card space-y-5 p-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                About the Specialist
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {doctor.bio || "Experienced specialist delivering patient-centered medical care."}
              </p>
            </div>

            {doctor.qualifications?.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <GraduationCap className="h-4 w-4 text-teal-600" />
                  Qualifications
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {doctor.qualifications.map((q) => (
                    <span
                      key={q}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {doctor.conditionsTreated?.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Conditions Treated
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {doctor.conditionsTreated.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="cs-card p-6">
            <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
              Patient Feedback ({reviews.length})
            </h2>
            <ReviewList reviews={reviews} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="cs-card sticky top-24 p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Select Consultation Slot
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real-time availability • Double-booking protected
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase text-slate-400">Base Fee</p>
                <p className="text-lg font-extrabold text-teal-700 dark:text-teal-400">
                  {formatCurrency(doctor.baseConsultationFee)}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <SlotPicker
                slots={slots}
                selectedSlotId={selectedSlot?._id || null}
                onSelect={setSelectedSlot}
              />
            </div>

            <button
              type="button"
              onClick={handleBookClick}
              disabled={!selectedSlot}
              className="cs-btn-primary mt-6 w-full py-3"
            >
              <CalendarCheck className="h-4 w-4" />
              {selectedSlot
                ? `Continue to Book (${selectedSlot.startTime} – ${selectedSlot.endTime})`
                : "Select a Time Slot to Continue"}
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        doctor={doctor}
        slot={selectedSlot}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
