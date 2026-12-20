import { Star } from "lucide-react";
import type { Review } from "@/types/review";
import { formatDate } from "@/lib/utils";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No patient reviews yet for this specialist.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {reviews.map((review) => (
        <div
          key={review._id}
          className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {review.patientName}
            </p>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: review.rating }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
          {review.createdAt && (
            <p className="mt-2 text-[11px] text-slate-400">{formatDate(review.createdAt)}</p>
          )}
        </div>
      ))}
    </div>
  );
}
