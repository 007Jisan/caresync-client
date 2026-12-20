"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { departmentService } from "@/services/department.service";
import type { Department } from "@/types/department";

function AdminDepartmentsInner() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("Stethoscope");
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Department | null>(null);

  const loadDepartments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await departmentService.list(true);
      setDepartments(res.data || []);
    } catch {
      toast.error("Failed to load departments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await departmentService.create({ name, description, icon });
      toast.success("Department added successfully.");
      setName("");
      setDescription("");
      loadDepartments();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add department.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await departmentService.remove(deleteTarget._id);
      toast.success("Department removed.");
      setDeleteTarget(null);
      loadDepartments();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Manage Departments / Categories
        </h1>
        <p className="text-sm text-slate-500">
          Add or remove medical specialties displayed across CareSync discovery pages.
        </p>
      </div>

      <form onSubmit={handleCreate} className="cs-card grid gap-3 p-5 sm:grid-cols-12">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Department name (e.g., Psychiatry)"
          className="cs-input sm:col-span-3"
          required
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short specialty description..."
          className="cs-input sm:col-span-5"
        />
        <select
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          className="cs-input sm:col-span-2"
        >
          {["Stethoscope", "HeartPulse", "Brain", "Baby", "Sparkles", "Bone"].map((ic) => (
            <option key={ic} value={ic}>{ic}</option>
          ))}
        </select>
        <button type="submit" disabled={submitting} className="cs-btn-primary sm:col-span-2">
          <Plus className="h-4 w-4" />
          Add
        </button>
      </form>

      {loading ? (
        <LoadingSpinner label="Loading departments..." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => (
            <div key={dept._id} className="cs-card flex flex-col justify-between p-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{dept.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{dept.description}</p>
                <p className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {dept.doctorCount ?? 0} verified specialist(s)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDeleteTarget(dept)}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Department?"
        description={`Remove "${deleteTarget?.name}" from active platform specialties?`}
        confirmLabel="Delete"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default function AdminDepartmentsPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDepartmentsInner />
    </ProtectedRoute>
  );
}
