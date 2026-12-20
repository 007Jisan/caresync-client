"use client";

import { RotateCcw, Search } from "lucide-react";
import type { Department } from "@/types/department";

export interface DoctorFilterState {
  search: string;
  department: string;
  location: string;
  mode: string;
  minFee: string;
  maxFee: string;
  sort: string;
}

export function DoctorFilters({
  filters,
  departments,
  locations,
  onChange,
  onReset,
}: {
  filters: DoctorFilterState;
  departments: Department[];
  locations: string[];
  onChange: (next: Partial<DoctorFilterState>) => void;
  onReset: () => void;
}) {
  return (
    <aside className="cs-card space-y-5 p-5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Filter Specialists</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Search Doctor / Condition
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="e.g., migraine, cardiology..."
            className="cs-input pl-9"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Department
        </label>
        <select
          value={filters.department}
          onChange={(e) => onChange({ department: e.target.value })}
          className="cs-input"
        >
          <option value="all">All Departments</option>
          {departments.map((dept) => (
            <option key={dept._id} value={dept.name}>
              {dept.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Location / City
        </label>
        <select
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value })}
          className="cs-input"
        >
          <option value="all">All Cities</option>
          {locations.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Consultation Mode
        </label>
        <select
          value={filters.mode}
          onChange={(e) => onChange({ mode: e.target.value })}
          className="cs-input"
        >
          <option value="all">All Modes</option>
          <option value="Online">Online Video</option>
          <option value="In-Person">In-Person Chamber</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Fee Range (BDT)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            value={filters.minFee}
            onChange={(e) => onChange({ minFee: e.target.value })}
            placeholder="Min"
            className="cs-input"
          />
          <input
            type="number"
            min={0}
            value={filters.maxFee}
            onChange={(e) => onChange({ maxFee: e.target.value })}
            placeholder="Max"
            className="cs-input"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          Sort By
        </label>
        <select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className="cs-input"
        >
          <option value="rating_desc">Highest Rated</option>
          <option value="fee_asc">Fee: Low to High</option>
          <option value="fee_desc">Fee: High to Low</option>
          <option value="experience_desc">Most Experienced</option>
          <option value="newest">Newest Specialists</option>
        </select>
      </div>
    </aside>
  );
}
