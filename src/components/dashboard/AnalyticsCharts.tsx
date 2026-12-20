"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";

export function RevenueTrendChart({
  data,
  dataKey = "revenue",
  labelKey = "month",
  title,
}: {
  data: Array<Record<string, unknown>>;
  dataKey?: string;
  labelKey?: string;
  title: string;
}) {
  return (
    <div className="cs-card p-5">
      <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
      {data.length === 0 ? (
        <div className="flex h-60 items-center justify-center text-xs text-slate-400">
          No revenue data recorded yet.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey={labelKey} fontSize={12} stroke="#64748b" />
              <YAxis fontSize={12} stroke="#64748b" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey={dataKey}
                stroke="#0f766e"
                fill="#0f766e"
                fillOpacity={0.18}
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export function VolumeBarChart({
  data,
  dataKey = "appointments",
  labelKey = "month",
  title,
}: {
  data: Array<Record<string, unknown>>;
  dataKey?: string;
  labelKey?: string;
  title: string;
}) {
  return (
    <div className="cs-card p-5">
      <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
      {data.length === 0 ? (
        <div className="flex h-60 items-center justify-center text-xs text-slate-400">
          No volume data recorded yet.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey={labelKey} fontSize={12} stroke="#64748b" />
              <YAxis fontSize={12} stroke="#64748b" />
              <Tooltip />
              <Bar dataKey={dataKey} fill="#0284c7" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
