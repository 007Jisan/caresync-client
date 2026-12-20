import { ShieldAlert } from "lucide-react";

export function MedicalDisclaimer({ text }: { text?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <p>
        {text ||
          "Safety Disclaimer: CareSync AI provides initial health triage guidance and department recommendations only. It does not replace professional medical diagnosis, treatment, or emergency care. For severe symptoms, call 999 immediately."}
      </p>
    </div>
  );
}
