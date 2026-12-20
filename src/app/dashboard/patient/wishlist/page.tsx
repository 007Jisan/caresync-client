"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Heart } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { wishlistService, type WishlistItem } from "@/services/wishlist.service";

function WishlistInner() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWishlist = () => {
    setLoading(true);
    wishlistService
      .list()
      .then((res) => setItems(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleToggle = async (doctorId: string) => {
    try {
      const res = await wishlistService.toggle(doctorId);
      setItems((prev) => prev.filter((item) => item.doctorId._id !== doctorId));
      toast.success(res.message || "Removed from saved specialists.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update saved list.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Saved Specialists
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Your bookmarked doctors for quick re-booking.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading saved specialists..." />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-6 w-6" />}
          title="No saved specialists yet"
          description="Bookmark your preferred specialists from the directory for quick access."
          action={
            <Link href="/doctors" className="cs-btn-primary">
              Explore Specialists
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <DoctorCard
              key={item._id}
              doctor={item.doctorId}
              saved
              onToggleWishlist={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function PatientWishlistPage() {
  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <WishlistInner />
    </ProtectedRoute>
  );
}
