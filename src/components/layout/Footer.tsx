import Link from "next/link";
import { ShieldAlert, Mail, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { EMERGENCY_HOTLINE, SUPPORT_EMAIL, SUPPORT_HOTLINE } from "@/lib/constants";

function XSocialLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 fill-current"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              CareSync connects patients with verified medical specialists, transparent
              consultation schedules, instant Stripe / SSLCommerz booking, and AI-assisted triage.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="CareSync on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-teal-600 hover:text-teal-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:text-teal-400"
              >
                <XSocialLogo />
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                aria-label="Email CareSync"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-teal-600 hover:text-teal-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:text-teal-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/doctors" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Find Specialists
                </Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Clinics & Departments
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-teal-700 dark:hover:text-teal-400">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="hover:text-teal-700 dark:hover:text-teal-400">
                  AI Health Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Organization
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-teal-700 dark:hover:text-teal-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Join as a Specialist
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Portal Login
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Care Support
            </h3>
            <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Phone className="h-4 w-4 text-teal-600" />
              {SUPPORT_HOTLINE}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Emergency Helpline:{" "}
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                {EMERGENCY_HOTLINE}
              </span>
            </p>
            <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Health Disclaimer: CareSync content and AI triage guidance are informational
                only and do not substitute qualified clinical diagnosis or emergency care.
              </span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} CareSync Health Technologies. All rights reserved.</p>
          <p>Verified Specialists • Encrypted Bookings • Stripe Checkout / SSLCommerz</p>
        </div>
      </div>
    </footer>
  );
}
