"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Star, X } from "lucide-react";
import { reviewService } from "@/services/review.service";

export function ReviewModal({
  open,
  appointmentId,
  doctorName,
  onClose,
  onSubmitted,
}: {
  open: boolean;
  appointmentId: string | null;
  doctorName: string;
  onClose: () => void;
  onSubmitted: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open || !appointmentId) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim().length < 5) {
      toast.error("Please write at least 5 characters of feedback.");
      return;
    }
    setSubmitting(true);
    try {
      await reviewService.create({ appointmentId, rating, comment: comment.trim() });
      toast.success("Thank you for rating your consultation!");
      setComment("");
      setRating(5);
      onSubmitted();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="cs-card w-full max-w-md p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Rate Your Consultation
            </h3>
            <p className="text-xs text-slate-500">{doctorName}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              Rating
            </p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`h-7 w-7 ${
                      star <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300 dark:text-slate-700"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Your Experience
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="How was the consultation clarity, punctuality, and care plan?"
              className="cs-input"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="cs-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="cs-btn-primary">
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
