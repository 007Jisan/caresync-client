import { AlertCircle, Mail, MapPin, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { InteractiveMap } from "@/components/contact/InteractiveMap";
import { EMERGENCY_HOTLINE, SUPPORT_EMAIL, SUPPORT_HOTLINE } from "@/lib/constants";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Care Support Center
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Contact & Emergency Support
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Reach our support team for booking assistance, specialist onboarding, or billing inquiries.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-900/60 dark:bg-rose-950/40">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              <div>
                <h2 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                  24/7 Emergency Helpline
                </h2>
                <p className="mt-1 text-lg font-extrabold text-rose-700 dark:text-rose-300">
                  {EMERGENCY_HOTLINE}
                </p>
                <p className="mt-1 text-xs text-rose-800/80 dark:text-rose-200/80">
                  For chest pain, severe breathing trouble, or life-threatening emergencies, seek immediate emergency hospital care.
                </p>
              </div>
            </div>
          </div>

          <div className="cs-card space-y-4 p-5 text-sm">
            <div className="flex items-center gap-3">
              <PhoneCall className="h-4 w-4 text-teal-600" />
              <div>
                <p className="text-xs text-slate-400">Support Hotline</p>
                <p className="font-semibold text-slate-900 dark:text-white">{SUPPORT_HOTLINE}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-teal-600" />
              <div>
                <p className="text-xs text-slate-400">Support Email</p>
                <p className="font-semibold text-slate-900 dark:text-white">{SUPPORT_EMAIL}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-teal-600" />
              <div>
                <p className="text-xs text-slate-400">Headquarters</p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  House 18, Road 27, Dhanmondi, Dhaka 1209
                </p>
              </div>
            </div>
          </div>

          <InteractiveMap />
        </div>
      </div>
    </div>
  );
}
