export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export const AUTH_TOKEN_KEY = "caresync_access_token";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
] as const;

export const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  operator: "Specialist",
  user: "Patient",
};

export const ROLE_DASHBOARD_PATH: Record<string, string> = {
  admin: "/dashboard/admin",
  operator: "/dashboard/operator",
  user: "/dashboard/patient",
};

export const EMERGENCY_HOTLINE = "999 / +880-1700-911-911";
export const SUPPORT_HOTLINE = "+880-9612-345-678";
export const SUPPORT_EMAIL = "support@caresync.com";
