"use client";

import { MapPin } from "lucide-react";

export function InteractiveMap() {
  return (
    <div className="cs-card overflow-hidden">
      <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800 dark:border-slate-800 dark:text-slate-100">
        <MapPin className="h-4 w-4 text-teal-600" />
        CareSync Headquarters — Dhanmondi, Dhaka
      </div>
      <iframe
        title="CareSync Clinic Location Map"
        src="https://www.openstreetmap.org/export/embed.html?bbox=90.358%2C23.735%2C90.398%2C23.760&layer=mapnik&marker=23.7465%2C90.3760"
        className="h-72 w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
