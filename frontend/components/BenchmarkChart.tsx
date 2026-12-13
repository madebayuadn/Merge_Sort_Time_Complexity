"use client";

import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AlgoMode, BenchmarkPoint } from "@/types/benchmark";

interface BenchmarkChartProps {
  results: BenchmarkPoint[];
  mode: AlgoMode;
}

export default function BenchmarkChart({ results, mode }: BenchmarkChartProps) {
  const [showTheoryCurve, setShowTheoryCurve] = useState(true);

  const chartData = useMemo(() => {
    if (results.length === 0) return [];

    // Hitung skala konstanta c dari titik terbesar agar kurva teoritis c * n * log2(n) sejajar secara visual
    const last = results[results.length - 1];
    const refMs =
      last.iterative_ms !== null && last.recursive_ms !== null
        ? (last.iterative_ms + last.recursive_ms) / 2
        : (last.iterative_ms ?? last.recursive_ms ?? 0);

    const nLogNLast = last.n > 1 ? last.n * Math.log2(last.n) : 1;
    const scale = nLogNLast > 0 ? refMs / nLogNLast : 0;

    return results.map((point) => {
      const theoryVal =
        point.n > 1 ? Number((scale * point.n * Math.log2(point.n)).toFixed(4)) : 0;
      return {
        ...point,
        theory_ms: theoryVal,
      };
    });
  }, [results]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Grafik Perbandingan Running Time
          </h2>
          <p className="text-xs text-slate-500">
            Ukuran input (n) vs waktu eksekusi median (ms)
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
          <input
            type="checkbox"
            checked={showTheoryCurve}
            onChange={(e) => setShowTheoryCurve(e.target.checked)}
            className="h-3.5 w-3.5 accent-slate-700"
          />
          Kurva Teoritis c·n log₂(n)
        </label>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">
          Jalankan analisis untuk melihat grafik perbandingan.
        </div>
      ) : (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 4, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="n"
                tick={{ fontSize: 12, fill: "#475569" }}
                tickLine={false}
                axisLine={{ stroke: "#CBD5E1" }}
                label={{
                  value: "Ukuran Input (n)",
                  position: "insideBottom",
                  offset: -4,
                  fontSize: 12,
                  fill: "#64748B",
                }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#475569" }}
                tickLine={false}
                axisLine={{ stroke: "#CBD5E1" }}
                width={62}
                label={{
                  value: "Waktu (ms)",
                  angle: -90,
                  position: "insideLeft",
                  fontSize: 12,
                  fill: "#64748B",
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E2E8F0",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(value, name) => {
                  const num = typeof value === "number" ? value.toFixed(4) : value;
                  return [`${num} ms`, name];
                }}
                labelFormatter={(label) => `Input n = ${Number(label).toLocaleString("id-ID")}`}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />

              {(mode === "both" || mode === "iterative") && (
                <Line
                  type="monotone"
                  dataKey="iterative_ms"
                  name="Iteratif (Bottom-Up)"
                  stroke="#0284C7"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#0284C7" }}
                  activeDot={{ r: 6 }}
                />
              )}

              {(mode === "both" || mode === "recursive") && (
                <Line
                  type="monotone"
                  dataKey="recursive_ms"
                  name="Rekursif (Top-Down)"
                  stroke="#EA580C"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#EA580C" }}
                  activeDot={{ r: 6 }}
                />
              )}

              {showTheoryCurve && (
                <Line
                  type="monotone"
                  dataKey="theory_ms"
                  name="Kurva Teoritis Θ(n log n)"
                  stroke="#64748B"
                  strokeWidth={1.75}
                  strokeDasharray="6 4"
                  dot={false}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
