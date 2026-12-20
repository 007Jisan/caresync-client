"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { adminService } from "@/services/admin.service";
import type { User, UserRole } from "@/types/user";

function AdminUsersInner() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listUsers(1, 50);
      setUsers(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    try {
      await adminService.updateUserRole(userId, role);
      toast.success("User role updated.");
      loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not change role.");
    }
  };

  const handleSuspendToggle = async (userId: string, isSuspended: boolean) => {
    try {
      await adminService.toggleUserStatus(userId, isSuspended);
      toast.success(isSuspended ? "User suspended." : "User reactivated.");
      loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Users & Role Management
        </h1>
        <p className="text-sm text-slate-500">
          Assign roles (`user`, `operator`, `admin`) and manage account status platform-wide.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading platform users..." />
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => {
                const uid = u._id || u.id;
                return (
                  <tr key={uid}>
                    <td className="px-4 py-3 font-semibold">{u.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{u.email}</td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(uid, e.target.value as UserRole)}
                        className="cs-input w-32 py-1.5 text-xs"
                      >
                        <option value="user">Patient</option>
                        <option value="operator">Operator</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          u.isSuspended
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        }`}
                      >
                        {u.isSuspended ? "Suspended" : "Active"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleSuspendToggle(uid, !u.isSuspended)}
                        className="cs-btn-secondary px-3 py-1.5 text-xs"
                      >
                        {u.isSuspended ? "Reactivate" : "Suspend"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminUsersInner />
    </ProtectedRoute>
  );
}
