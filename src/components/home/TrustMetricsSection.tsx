"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { reviewService } from "@/services/review.service";
import type { Review } from "@/types/review";

const METRICS = [
  { label: "Consultations Completed", value: "10,000+" },
  { label: "Patient Satisfaction", value: "98.4%" },
  { label: "Verified Specialists", value: "320+" },
  { label: "Partner Medical Centers", value: "60+" },
];

const FALLBACK_TESTIMONIALS = [
  {
    _id: "t1",
    patientName: "Farzana Akter",
    rating: 5,
    comment:
      "The AI Health Assistant pointed me to Cardiology for recurring palpitations, and I confirmed a video slot with a senior specialist within minutes.",
    doctorName: "Dr. Mahfuzul Karim",
  },
  {
    _id: "t2",
    patientName: "Imran Chowdhury",
    rating: 5,
    comment:
      "Transparent fees, instant SSLCommerz payment confirmation, and a downloadable PDF prescription right after our pediatric checkup.",
    doctorName: "Dr. Tanvir Ahmed",
  },
  {
    _id: "t3",
    patientName: "Nabila Rahman",
    rating: 5,
    comment:
      "No more calling clinics repeatedly to confirm availability. CareSync shows exact open slots and prevents double-booking.",
    doctorName: "Dr. Nusrat Jahan",
  },
];

export function TrustMetricsSection() {
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let active = true;
    reviewService
      .testimonials()
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setTestimonials(
            res.data.map((r: Review) => ({
              _id: r._id,
              patientName: r.patientName,
              rating: r.rating,
              comment: r.comment,
              doctorName:
                typeof r.doctorId === "object" && r.doctorId !== null
                  ? r.doctorId.doctorName
                  : "Verified Specialist",
            }))
          );
        }
      })
      .catch(() => {
        // Keep realistic fallback testimonials
      });
    return () => {
      active = false;
    };
  }, []);

  const current = testimonials[index % testimonials.length];

  return (
    <section className="border-t border-slate-200/70 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
            >
              <p className="text-3xl font-extrabold tracking-tight">{metric.value}</p>
              <p className="mt-1 text-sm text-teal-100">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <Quote className="h-8 w-8 text-teal-300" />
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-300 text-amber-300" />
                ))}
              </div>
              <p className="mt-4 text-lg font-medium leading-relaxed text-white sm:text-xl">
                “{current.comment}”
              </p>
              <p className="mt-4 text-sm text-teal-100">
                <span className="font-bold text-white">{current.patientName}</span> • Consulted{" "}
                {current.doctorName}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 transition hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((prev) => (prev + 1) % testimonials.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 transition hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
