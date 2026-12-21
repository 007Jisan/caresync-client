"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, Search, X } from "lucide-react";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useDebounce } from "@/hooks/useDebounce";
import { adminService } from "@/services/admin.service";
import type { User, UserRole } from "@/types/user";
import { formatDate } from "@/lib/utils";

function AdminUsersInner() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 300);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listUsers(1, 50, debouncedSearch, roleFilter);
      setUsers(res.data || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, roleFilter]);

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
      setSelectedUser(null);
      loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Users & Role Management
          </h1>
          <p className="text-sm text-slate-500">
            Search users by name/email, filter by role, inspect details, and manage access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="cs-input w-56 pl-9 py-2 text-xs"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="cs-input w-36 py-2 text-xs"
          >
            <option value="all">All Roles</option>
            <option value="user">Patient</option>
            <option value="operator">Operator</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading platform users..." />
      ) : users.length === 0 ? (
        <div className="cs-card p-8 text-center text-sm text-slate-500">
          No users match the current search or role filter.
        </div>
      ) : (
        <div className="cs-card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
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
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedUser(u)}
                          className="cs-btn-secondary px-2.5 py-1.5 text-xs"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuspendToggle(uid, !u.isSuspended)}
                          className="cs-btn-secondary px-2.5 py-1.5 text-xs"
                        >
                          {u.isSuspended ? "Reactivate" : "Suspend"}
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

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="cs-card w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedUser.name}
                </h3>
                <p className="text-xs text-slate-500">{selectedUser.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Role</span>
                <span className="font-semibold capitalize">{selectedUser.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Auth Provider</span>
                <span className="font-semibold capitalize">
                  {selectedUser.authProvider || "local"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone</span>
                <span className="font-medium">{selectedUser.phone || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account Status</span>
                <span className="font-semibold">
                  {selectedUser.isSuspended ? "Suspended" : "Active"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Joined</span>
                <span className="font-medium">{formatDate(selectedUser.createdAt)}</span>
              </div>
              {selectedUser.bio && (
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">Bio</p>
                  {selectedUser.bio}
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="cs-btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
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
