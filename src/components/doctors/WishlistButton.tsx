"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { wishlistService } from "@/services/wishlist.service";
import { useAuth } from "@/hooks/useAuth";

export function WishlistButton({
  doctorId,
  initialSaved = false,
}: {
  doctorId: string;
  initialSaved?: boolean;
}) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(initialSaved);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    if (!user) {
      toast.info("Please sign in as a patient to save specialists.");
      return;
    }
    if (user.role !== "user") {
      toast.info("Only patient accounts can bookmark specialists.");
      return;
    }
    setBusy(true);
    try {
      const res = await wishlistService.toggle(doctorId);
      setSaved(res.data.saved);
      toast.success(res.message || "Wishlist updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update wishlist.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      disabled={busy}
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
        saved
          ? "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      }`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      {saved ? "Saved" : "Save Specialist"}
    </button>
  );
}
