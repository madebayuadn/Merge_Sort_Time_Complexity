"use client";

import { Download } from "lucide-react";
import type { AlgoMode, BenchmarkPoint } from "@/types/benchmark";

interface ComparisonTableProps {
  results: BenchmarkPoint[];
  mode: AlgoMode;
}

export default function ComparisonTable({ results, mode }: ComparisonTableProps) {
  const handleExportCsv = () => {
    if (results.length === 0) return;
    const headers = [
      "n",
      "sumber_data",
      "iteratif_ms",
      "rekursif_ms",
      "lebih_cepat",
      "selisih_persen",
    ];
    const rows = results.map((r) => [
      r.n,
      r.is_oversampled ? "Oversampled" : "Data Asli",
      r.iterative_ms ?? "",
      r.recursive_ms ?? "",
      r.faster ?? "",
      r.diff_percent ?? "",
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "hasil_benchmark_merge_sort.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Tabel Perbandingan Running Time
          </h2>
          <p className="text-xs text-slate-500">
            Hasil pengukuran median dalam satuan milidetik (ms)
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={results.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      {results.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">
          Belum ada data perbandingan.
        </div>
      ) : (
        <div className="max-h-80 overflow-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-slate-50 text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="px-3 py-2.5 font-semibold">n</th>
                {(mode === "both" || mode === "iterative") && (
                  <th className="px-3 py-2.5 font-semibold text-sky-700">Iteratif (ms)</th>
                )}
                {(mode === "both" || mode === "recursive") && (
                  <th className="px-3 py-2.5 font-semibold text-orange-700">Rekursif (ms)</th>
                )}
                {mode === "both" && (
                  <th className="px-3 py-2.5 font-semibold">Lebih Cepat</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {results.map((row) => (
                <tr key={row.n} className="hover:bg-slate-50/70">
                  <td className="px-3 py-2 font-semibold text-slate-800">
                    {row.n.toLocaleString("id-ID")}
                    {row.is_oversampled && (
                      <span
                        title="Oversampled dari dataset asli"
                        className="ml-1.5 rounded bg-slate-100 px-1 py-0.5 font-sans text-[10px] font-normal text-slate-500"
                      >
                        OS
                      </span>
                    )}
                  </td>
                  {(mode === "both" || mode === "iterative") && (
                    <td className="px-3 py-2 text-sky-700">
                      {row.iterative_ms !== null ? row.iterative_ms.toFixed(4) : "-"}
                    </td>
                  )}
                  {(mode === "both" || mode === "recursive") && (
                    <td className="px-3 py-2 text-orange-700">
                      {row.recursive_ms !== null ? row.recursive_ms.toFixed(4) : "-"}
                    </td>
                  )}
                  {mode === "both" && (
                    <td className="px-3 py-2 font-sans">
                      {row.faster === "Iteratif" ? (
                        <span className="inline-flex items-center rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                          Iteratif (+{row.diff_percent}%)
                        </span>
                      ) : row.faster === "Rekursif" ? (
                        <span className="inline-flex items-center rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-medium text-orange-700">
                          Rekursif (+{row.diff_percent}%)
                        </span>
                      ) : (
                        <span className="text-slate-500">Seimbang</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
