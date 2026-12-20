"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  CalendarClock,
  CalendarCheck2,
  CreditCard,
  Heart,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  ReceiptText,
  ShieldCheck,
  Stethoscope,
  UserCircle,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { ROLE_LABELS } from "@/lib/constants";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PATIENT_NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard/patient", icon: LayoutDashboard },
  { label: "My Appointments", href: "/dashboard/patient/appointments", icon: CalendarCheck2 },
  { label: "Payment History", href: "/dashboard/patient/payments", icon: CreditCard },
  { label: "Saved Specialists", href: "/dashboard/patient/wishlist", icon: Heart },
  { label: "Profile Settings", href: "/dashboard/patient/profile", icon: UserCircle },
];

const OPERATOR_NAV: NavItem[] = [
  { label: "Analytics & Earnings", href: "/dashboard/operator", icon: LayoutDashboard },
  { label: "Manage Slots", href: "/dashboard/operator/slots", icon: CalendarClock },
  { label: "My Patients Queue", href: "/dashboard/operator/queue", icon: Stethoscope },
  { label: "Specialist Profile", href: "/dashboard/operator/profile", icon: UserCircle },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Global Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Doctor Verification", href: "/dashboard/admin/doctors", icon: ShieldCheck },
  { label: "Users & Roles", href: "/dashboard/admin/users", icon: Users },
  { label: "Departments", href: "/dashboard/admin/departments", icon: Building2 },
  { label: "All Bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck2 },
  { label: "Transaction Audit", href: "/dashboard/admin/transactions", icon: ReceiptText },
  { label: "Support Tickets", href: "/dashboard/admin/tickets", icon: LifeBuoy },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const items =
    user?.role === "admin"
      ? ADMIN_NAV
      : user?.role === "operator"
      ? OPERATOR_NAV
      : PATIENT_NAV;

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center justify-between px-2">
          <BrandLogo />
          <ThemeToggle />
        </div>

        <div className="mb-5 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
            {user?.name}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {user?.email}
          </p>
          <span className="mt-2 inline-block rounded-lg bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
            {ROLE_LABELS[user?.role || "user"]} Portal
          </span>
        </div>

        <nav className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-teal-700 text-white shadow-sm dark:bg-teal-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        <Link
          href="/doctors"
          className="flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Browse Specialists
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-900">
        <BrandLogo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/50" onClick={() => setOpen(false)} />
          <aside className="relative z-50 h-full w-72 bg-white shadow-2xl dark:bg-slate-900">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:block dark:border-slate-800 dark:bg-slate-900">
        {sidebarContent}
      </aside>
    </>
  );
}
