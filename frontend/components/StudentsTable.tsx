"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { SortBy, StudentRecord } from "@/types/benchmark";

interface StudentsTableProps {
  students: StudentRecord[];
  largestN: number;
  sortBy: SortBy;
}

const PAGE_SIZE = 15;

export default function StudentsTable({
  students,
  largestN,
  sortBy,
}: StudentsTableProps) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [students]);

  const totalPages = Math.max(1, Math.ceil(students.length / PAGE_SIZE));
  const startIdx = (page - 1) * PAGE_SIZE;
  const visible = students.slice(startIdx, startIdx + PAGE_SIZE);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Hasil Pengurutan Data Siswa (n = {largestN.toLocaleString("id-ID")})
          </h2>
          <p className="text-xs text-slate-500">
            {largestN > 1000
              ? "Menampilkan 1.000 baris teratas dari hasil pengurutan dataset oversampled"
              : "Data asli StudentsPerformance.csv yang sudah terurut menggunakan Merge Sort"}
          </p>
        </div>

        {students.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span>
              Halaman <strong className="text-slate-900">{page}</strong> dari{" "}
              <strong className="text-slate-900">{totalPages}</strong>
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {students.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">
          Hasil pengurutan siswa akan muncul di sini setelah analisis dijalankan.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="px-3 py-2.5 font-semibold">Peringkat</th>
                <th className="px-3 py-2.5 font-semibold">ID Asli</th>
                <th className="px-3 py-2.5 font-semibold">Gender</th>
                <th className="px-3 py-2.5 font-semibold">Kelompok</th>
                <th className="px-3 py-2.5 font-semibold">Pendidikan Ortu</th>
                <th
                  className={`px-3 py-2.5 font-semibold ${
                    sortBy === "math" ? "bg-sky-50 text-sky-700" : ""
                  }`}
                >
                  Math
                </th>
                <th
                  className={`px-3 py-2.5 font-semibold ${
                    sortBy === "reading" ? "bg-sky-50 text-sky-700" : ""
                  }`}
                >
                  Reading
                </th>
                <th
                  className={`px-3 py-2.5 font-semibold ${
                    sortBy === "writing" ? "bg-sky-50 text-sky-700" : ""
                  }`}
                >
                  Writing
                </th>
                <th
                  className={`px-3 py-2.5 font-semibold ${
                    sortBy === "final_score" ? "bg-sky-50 text-sky-700" : ""
                  }`}
                >
                  Nilai Akhir
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((student, index) => {
                const rank = startIdx + index + 1;
                return (
                  <tr key={`${rank}-${student.id}`} className="hover:bg-slate-50/70">
                    <td className="px-3 py-2 font-mono font-semibold text-slate-800">
                      #{rank}
                    </td>
                    <td className="px-3 py-2 font-mono text-slate-500">{student.id}</td>
                    <td className="px-3 py-2 capitalize text-slate-700">{student.gender}</td>
                    <td className="px-3 py-2 text-slate-700">{student.race_ethnicity}</td>
                    <td className="px-3 py-2 capitalize text-slate-600">
                      {student.parental_education}
                    </td>
                    <td
                      className={`px-3 py-2 font-mono ${
                        sortBy === "math"
                          ? "bg-sky-50/50 font-semibold text-sky-800"
                          : "text-slate-700"
                      }`}
                    >
                      {student.math}
                    </td>
                    <td
                      className={`px-3 py-2 font-mono ${
                        sortBy === "reading"
                          ? "bg-sky-50/50 font-semibold text-sky-800"
                          : "text-slate-700"
                      }`}
                    >
                      {student.reading}
                    </td>
                    <td
                      className={`px-3 py-2 font-mono ${
                        sortBy === "writing"
                          ? "bg-sky-50/50 font-semibold text-sky-800"
                          : "text-slate-700"
                      }`}
                    >
                      {student.writing}
                    </td>
                    <td
                      className={`px-3 py-2 font-mono ${
                        sortBy === "final_score"
                          ? "bg-sky-50/50 font-semibold text-sky-800"
                          : "font-medium text-slate-900"
                      }`}
                    >
                      {student.final_score.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
