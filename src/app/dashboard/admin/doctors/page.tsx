"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, Eye, Search, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { DoctorVerificationDrawer } from "@/components/dashboard/DoctorVerificationDrawer";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useDebounce } from "@/hooks/useDebounce";
import { adminService } from "@/services/admin.service";
import type { Doctor } from "@/types/doctor";

function AdminDoctorsInner() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Doctor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 300);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listDoctors(statusFilter, debouncedSearch);
      setDoctors(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, debouncedSearch]);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  const handleVerify = async (
    doctorId: string,
    payload: { verificationStatus?: "approved" | "rejected" | "pending"; isVerified?: boolean }
  ) => {
    try {
      await adminService.verifyDoctor(doctorId, payload);
      toast.success("Doctor verification updated.");
      setSelected(null);
      loadDoctors();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleSuspend = async (doctorId: string, isSuspended: boolean) => {
    try {
      await adminService.toggleDoctorStatus(doctorId, isSuspended);
      toast.success(isSuspended ? "Doctor account suspended." : "Doctor account reactivated.");
      setSelected(null);
      loadDoctors();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminService.deleteDoctorListing(deleteTarget._id);
      toast.success("Doctor listing removed.");
      setDeleteTarget(null);
      loadDoctors();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Doctor Verification & Management
          </h1>
          <p className="text-sm text-slate-500">
            Search & filter listings, inspect licenses, approve/reject, toggle badges, or remove listings.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, reg no, clinic..."
              className="cs-input w-56 pl-9 py-2 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="cs-input w-40 py-2 text-xs"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading specialist applications..." />
      ) : doctors.length === 0 ? (
        <div className="cs-card p-8 text-center text-sm text-slate-500">
          No specialist listings match the current filter.
        </div>
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">Specialist</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Reg. No</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Badge</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {doctors.map((doc) => {
                const userObj =
                  typeof doc.userId === "object" && doc.userId !== null ? doc.userId : null;
                return (
                  <tr key={doc._id}>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-slate-900 dark:text-white">{doc.doctorName}</p>
                      <p className="text-xs text-slate-500">
                        {userObj?.email} {userObj?.isSuspended ? "(Suspended)" : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">{doc.departmentName}</td>
                    <td className="px-4 py-3.5 font-mono text-xs">{doc.registrationNumber}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          doc.verificationStatus === "approved"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : doc.verificationStatus === "rejected"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {doc.verificationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {doc.isVerified ? (
                        <BadgeCheck className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <span className="text-xs text-slate-400">Off</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelected(doc)}
                          className="cs-btn-secondary px-3 py-1.5 text-xs"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Inspect
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(doc)}
                          aria-label="Delete listing"
                          className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <DoctorVerificationDrawer
        doctor={selected}
        onClose={() => setSelected(null)}
        onVerify={handleVerify}
        onSuspendToggle={handleSuspend}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Specialist Listing?"
        description={`Permanently remove ${deleteTarget?.doctorName}'s public specialist listing? It will disappear from all public discovery pages.`}
        confirmLabel="Delete Listing"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default function AdminDoctorsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDoctorsInner />
    </ProtectedRoute>
  );
}
