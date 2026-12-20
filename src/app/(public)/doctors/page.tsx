"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Stethoscope } from "lucide-react";
import { doctorService } from "@/services/doctor.service";
import { departmentService } from "@/services/department.service";
import { wishlistService } from "@/services/wishlist.service";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/hooks/useAuth";
import type { Doctor } from "@/types/doctor";
import type { Department } from "@/types/department";
import type { PaginationMeta } from "@/types/api";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { DoctorFilters, type DoctorFilterState } from "@/components/doctors/DoctorFilters";
import { PaginationControls } from "@/components/doctors/PaginationControls";
import { EmptyState } from "@/components/common/EmptyState";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

function DoctorsCatalogInner() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const [filters, setFilters] = useState<DoctorFilterState>({
    search: searchParams.get("search") || "",
    department: searchParams.get("department") || "all",
    location: searchParams.get("location") || "all",
    mode: "all",
    minFee: "",
    maxFee: "",
    sort: "rating_desc",
  });
  const [page, setPage] = useState(1);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [locations, setLocations] = useState<string[]>(["Dhaka", "Chattogram", "Sylhet", "Rajshahi"]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 9, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const debouncedSearch = useDebounce(filters.search, 350);

  useEffect(() => {
    departmentService
      .list()
      .then((res) => setDepartments(res.data || []))
      .catch(() => setDepartments([]));
  }, []);

  useEffect(() => {
    if (user?.role !== "user") {
      setSavedIds(new Set());
      return;
    }
    wishlistService
      .list()
      .then((res) => {
        setSavedIds(new Set((res.data || []).map((item) => item.doctorId._id)));
      })
      .catch(() => {});
  }, [user]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    doctorService
      .search({
        search: debouncedSearch,
        department: filters.department,
        location: filters.location,
        mode: filters.mode,
        minFee: filters.minFee,
        maxFee: filters.maxFee,
        sort: filters.sort,
        page,
        limit: 9,
      })
      .then((res) => {
        if (!active) return;
        setDoctors(res.data.doctors || []);
        if (res.data.locations?.length) setLocations(res.data.locations);
        if (res.meta) setMeta(res.meta);
      })
      .catch((err) => {
        if (!active) return;
        toast.error(err instanceof Error ? err.message : "Failed to fetch specialists.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [
    debouncedSearch,
    filters.department,
    filters.location,
    filters.mode,
    filters.minFee,
    filters.maxFee,
    filters.sort,
    page,
  ]);

  const handleFilterChange = (next: Partial<DoctorFilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
    setPage(1);
  };

  const handleReset = () => {
    setFilters({
      search: "",
      department: "all",
      location: "all",
      mode: "all",
      minFee: "",
      maxFee: "",
      sort: "rating_desc",
    });
    setPage(1);
  };

  const handleToggleWishlist = async (doctorId: string) => {
    if (!user) {
      toast.info("Please sign in as a patient to save specialists.");
      return;
    }
    if (user.role !== "user") {
      toast.info("Only patient accounts can bookmark specialists.");
      return;
    }
    try {
      const res = await wishlistService.toggle(doctorId);
      setSavedIds((prev) => {
        const copy = new Set(prev);
        if (res.data.saved) copy.add(doctorId);
        else copy.delete(doctorId);
        return copy;
      });
      toast.success(res.message || "Saved specialists updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update wishlist.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Verified Directory
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Find Medical Specialists
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Search, filter by department, fee, or city, and book confirmed consultation slots instantly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <DoctorFilters
            filters={filters}
            departments={departments}
            locations={locations}
            onChange={handleFilterChange}
            onReset={handleReset}
          />
        </div>

        <div className="lg:col-span-9">
          {loading ? (
            <LoadingSpinner label="Searching verified specialists..." />
          ) : doctors.length === 0 ? (
            <EmptyState
              icon={<Stethoscope className="h-6 w-6" />}
              title="No matching specialists found"
              description="Try widening your fee range, clearing the city filter, or searching another specialty."
              action={
                <button type="button" onClick={handleReset} className="cs-btn-primary">
                  Clear Filters
                </button>
              }
            />
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {doctors.map((doctor) => (
                  <DoctorCard
                    key={doctor._id}
                    doctor={doctor}
                    saved={savedIds.has(doctor._id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
              <PaginationControls
                page={meta.page}
                totalPages={meta.totalPages}
                total={meta.total}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading specialist directory..." />}>
      <DoctorsCatalogInner />
    </Suspense>
  );
}
