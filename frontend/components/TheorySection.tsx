"use client";

import { BookOpen, Calculator, CheckCircle2, Code2 } from "lucide-react";
import type { BenchmarkResponse } from "@/types/benchmark";

interface TheorySectionProps {
  benchmarkData: BenchmarkResponse | null;
}

export default function TheorySection({ benchmarkData }: TheorySectionProps) {
  const latestPoint =
    benchmarkData && benchmarkData.results.length > 0
      ? benchmarkData.results[benchmarkData.results.length - 1]
      : null;

  return (
    <div className="space-y-6">
      {/* 1. Pseudocode */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-sky-600" />
            <h2 className="text-base font-semibold text-slate-900">
              1. Pseudocode Algoritma Merge Sort
            </h2>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
            Format: procedure … kamus … algoritma … endprocedure
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Merge */}
          <div className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">A. Prosedur Merge</span>
              <span className="rounded-full bg-slate-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                Θ(n)
              </span>
            </div>
            <pre className="flex-1 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
{`procedure Merge(input/output Arr: array of real, input left, mid, right: integer)
kamus
    nLeft, nRight, i, j, k: integer
    L, R: array of real
algoritma
    nLeft = mid - left + 1
    nRight = right - mid
    L = array[0…nLeft-1]
    R = array[0…nRight-1]

    for i = 0 to nLeft - 1 do
        L[i] = Arr[left + i]
    endfor
    for j = 0 to nRight - 1 do
        R[j] = Arr[mid + 1 + j]
    endfor

    i = 0; j = 0; k = left
    while i < nLeft and j < nRight do
        if L[i] <= R[j] then
            Arr[k] = L[i]; i = i + 1
        else
            Arr[k] = R[j]; j = j + 1
        endif
        k = k + 1
    endwhile

    while i < nLeft do
        Arr[k] = L[i]; i = i + 1; k = k + 1
    endwhile
    while j < nRight do
        Arr[k] = R[j]; j = j + 1; k = k + 1
    endwhile
endprocedure`}
            </pre>
          </div>

          {/* Rekursif */}
          <div className="flex flex-col rounded-lg border border-orange-200 bg-orange-50/40 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-orange-900">
                B. Rekursif (Top-Down)
              </span>
              <span className="rounded-full bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-orange-800">
                Θ(n log n)
              </span>
            </div>
            <pre className="flex-1 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
{`procedure MergeSortRecursive(input/output Arr: array of real, input left, right: integer)
kamus
    mid: integer
algoritma
    if left < right then
        mid = floor((left + right) / 2)
        MergeSortRecursive(Arr, left, mid)
        MergeSortRecursive(Arr, mid + 1, right)
        Merge(Arr, left, mid, right)
    endif
endprocedure

// Pemanggilan awal:
MergeSortRecursive(Arr, 0, n - 1)`}
            </pre>
          </div>

          {/* Iteratif */}
          <div className="flex flex-col rounded-lg border border-sky-200 bg-sky-50/40 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-sky-900">
                C. Iteratif (Bottom-Up)
              </span>
              <span className="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
                Θ(n log n)
              </span>
            </div>
            <pre className="flex-1 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
{`procedure MergeSortIterative(input/output Arr: array of real, input n: integer)
kamus
    subSize, left, mid, right: integer
algoritma
    subSize = 1
    while subSize < n do
        left = 0
        while left < n - subSize do
            mid = left + subSize - 1
            right = min(left + 2 * subSize - 1, n - 1)
            Merge(Arr, left, mid, right)
            left = left + 2 * subSize
        endwhile
        subSize = 2 * subSize
    endwhile
endprocedure

// Pemanggilan awal:
MergeSortIterative(Arr, n)`}
            </pre>
          </div>
        </div>
      </section>

      {/* 2. Perhitungan Matematis */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Calculator className="h-4 w-4 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            2. Perhitungan Matematis Kompleksitas Waktu &amp; Ruang
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Kolom Rekursif */}
          <div className="space-y-3 rounded-xl border border-orange-200 bg-orange-50/30 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-orange-900">
                Merge Sort Rekursif (Top-Down)
              </h3>
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-orange-800">
                T(n) = 2T(n/2) + n
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">
                Dasar Biaya Prosedur Merge (Iteratif Sigma)
              </p>
              <p>
                Total elemen yang digabungkan adalah <em>n</em> = <em>n</em>
                <sub>Left</sub> + <em>n</em>
                <sub>Right</sub>. Dua loop <code className="font-mono">for</code> menyalin{" "}
                <em>n</em> elemen ke <code className="font-mono">L</code> &amp;{" "}
                <code className="font-mono">R</code>, dan tiga loop{" "}
                <code className="font-mono">while</code> menuliskan kembali <em>n</em> elemen ke{" "}
                <code className="font-mono">Arr</code>:
              </p>
              <p className="mt-1.5 rounded bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] text-slate-800">
                T_merge(n) = ∑(i=0..nLeft-1) 1 + ∑(j=0..nRight-1) 1 + ∑(p=1..n) 1 = 2n = Θ(n)
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Tanpa menghitung faktor konstanta c, biaya Merge direpresentasikan sebagai{" "}
                <strong>n</strong>.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">
                Metode 1: Substitusi Rekursi (n = 2<sup>k</sup>, T(1) = 1)
              </p>
              <div className="space-y-1 font-mono text-[11px] text-slate-800">
                <p>T(n) = 2T(n/2) + n</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 2[2T(n/4) + n/2] + n = 2²T(n/2²) + 2n</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 2ᵏT(n/2ᵏ) + k·n</p>
                <p className="text-slate-500">
                  Berhenti saat n/2ᵏ = 1 ⇔ 2ᵏ = n ⇔ k = log₂(n):
                </p>
                <p className="font-semibold text-orange-800">
                  T(n) = n·T(1) + n log₂(n) = n log₂(n) + n ∈ Θ(n log n)
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">
                Metode 2: Peubah Variabel (n = 2<sup>k</sup>, S(k) = T(2<sup>k</sup>)/2
                <sup>k</sup>)
              </p>
              <div className="space-y-1 font-mono text-[11px] text-slate-800">
                <p>T(2ᵏ) = 2T(2ᵏ⁻¹) + 2ᵏ &nbsp;(bagi kedua ruas dengan 2ᵏ)</p>
                <p>S(k) = S(k - 1) + 1, dengan S(0) = T(1)/1 = 1</p>
                <p>S(k) = S(0) + k = 1 + k</p>
                <p className="font-semibold text-orange-800">
                  T(n) = n(1 + log₂(n)) = n + n log₂(n) ∈ Θ(n log n)
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">Metode 3: Teorema Master</p>
              <p>
                Dari <code className="font-mono">T(n) = aT(n/b) + f(n)</code> diperoleh{" "}
                <code className="font-mono">a = 2, b = 2, f(n) = n</code>. Nilai pembanding{" "}
                <code className="font-mono">n^(log₂ 2) = n</code>. Karena{" "}
                <code className="font-mono">f(n) = Θ(n)</code>, berlaku{" "}
                <strong>Kasus 2 Teorema Master</strong>:{" "}
                <span className="font-mono font-semibold text-orange-800">
                  T(n) = Θ(n log n)
                </span>
                .
              </p>
            </div>
          </div>

          {/* Kolom Iteratif */}
          <div className="space-y-3 rounded-xl border border-sky-200 bg-sky-50/30 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-sky-900">
                Merge Sort Iteratif (Bottom-Up)
              </h3>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-800">
                Notasi Sigma
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">
                Input Size &amp; Operasi Dasar
              </p>
              <ul className="list-disc space-y-1 pl-4">
                <li>
                  <strong>Input size:</strong> <em>n</em> (panjang array{" "}
                  <code className="font-mono">Arr[0…n-1]</code>).
                </li>
                <li>
                  <strong>Operasi dasar:</strong> pembandingan dan penyalinan elemen di dalam
                  prosedur <code className="font-mono">Merge</code> pada loop terdalam.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1.5 font-semibold text-slate-900">
                Penyusunan &amp; Penyelesaian Notasi Sigma (n = 2<sup>p</sup>)
              </p>
              <p className="mb-2">
                Loop luar (<code className="font-mono">while subSize &lt; n</code>) menggandakan{" "}
                <code className="font-mono">subSize = 1, 2, 4, …, 2ᵏ</code> sebanyak{" "}
                <code className="font-mono">log₂(n)</code> tahap. Pada tahap ke-<em>k</em>, loop
                dalam menggabungkan <code className="font-mono">n / 2^(k+1)</code> pasangan
                sub-array berukuran <code className="font-mono">2^(k+1)</code>:
              </p>
              <div className="space-y-1 rounded bg-slate-50 p-2.5 font-mono text-[11px] text-slate-800">
                <p>T(n) = ∑(k=0..log₂(n)-1) ∑(j=1..n/2^(k+1)) 2^(k+1)</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= ∑(k=0..log₂(n)-1) [ (n / 2^(k+1)) · 2^(k+1) ]</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= ∑(k=0..log₂(n)-1) n</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= n · ∑(k=0..log₂(n)-1) 1</p>
                <p className="font-semibold text-sky-800">
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= n log₂(n) ∈ Θ(n log n)
                </p>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Untuk <em>n</em> sembarang (bukan perpangkatan 2), batas atas tahap menjadi{" "}
                ⌈log₂(n)⌉ sehingga tetap Θ(n log n).
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
              <p className="mb-1 font-semibold text-slate-900">
                Kompleksitas Ruang (Auxiliary Space)
              </p>
              <ul className="list-disc space-y-1 pl-4">
                <li>
                  <strong>Rekursif:</strong> <code className="font-mono">O(n)</code> array bantu
                  (<code className="font-mono">L, R</code>) +{" "}
                  <code className="font-mono font-semibold text-orange-700">O(log n)</code>{" "}
                  <em>call stack</em> rekursi.
                </li>
                <li>
                  <strong>Iteratif:</strong> <code className="font-mono">O(n)</code> array bantu
                  (<code className="font-mono">L, R</code>) +{" "}
                  <code className="font-mono font-semibold text-sky-700">O(1)</code>{" "}
                  <em>stack space</em> (tanpa rekursi, bebas <em>stack overflow</em>).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kesimpulan & Ringkasan */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-semibold text-slate-900">
              3. Analisis Perbandingan &amp; Kesimpulan
            </h2>
          </div>

          <ul className="list-disc space-y-2.5 pl-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <li>
              <strong>Kesamaan Kompleksitas Asimtotik:</strong> Baik Merge Sort Rekursif
              (Top-Down) maupun Iteratif (Bottom-Up) memiliki kompleksitas waktu{" "}
              <strong>Θ(n log n)</strong> yang seragam tanpa bergantung pada kondisi urutan data
              awal, serta bersifat <em>stable sort</em> sehingga menjaga urutan siswa bernilai
              sama.
            </li>
            <li>
              <strong>Perbedaan Penggunaan Stack:</strong> Versi Iteratif unggul pada efisiensi
              ruang pemanggilan fungsi karena hanya membutuhkan <strong>O(1)</strong>{" "}
              <em>stack space</em>, sedangkan versi Rekursif membutuhkan{" "}
              <strong>O(log n)</strong> frame pada <em>call stack</em> (contohnya untuk{" "}
              <em>n</em> = 10.000 dibutuhkan sekitar 14 tingkat rekursi).
            </li>
            <li>
              <strong>Validasi Empiris:</strong> Grafik <em>running time</em> dari pengujian pada
              tab <strong>Eksperimen &amp; Grafik</strong> mengikuti kurva teoritis{" "}
              <code className="font-mono">c · n log₂(n)</code>.
              {latestPoint &&
                latestPoint.iterative_ms !== null &&
                latestPoint.recursive_ms !== null && (
                  <span className="ml-1 font-medium text-slate-900">
                    Pada pengujian terbaru (n = {latestPoint.n.toLocaleString("id-ID")}), Iteratif
                    mencatat{" "}
                    <span className="font-mono text-sky-700">
                      {latestPoint.iterative_ms.toFixed(4)} ms
                    </span>{" "}
                    dan Rekursif mencatat{" "}
                    <span className="font-mono text-orange-700">
                      {latestPoint.recursive_ms.toFixed(4)} ms
                    </span>
                    .
                  </span>
                )}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-slate-600" />
            <h2 className="text-base font-semibold text-slate-900">Ringkasan Teoritis</h2>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr className="border-b border-slate-200">
                  <th className="px-3 py-2.5 font-semibold">Aspek</th>
                  <th className="px-3 py-2.5 font-semibold text-sky-700">Iteratif</th>
                  <th className="px-3 py-2.5 font-semibold text-orange-700">Rekursif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-3 py-2 font-medium text-slate-800">Time Complexity</td>
                  <td className="px-3 py-2 font-mono font-semibold text-sky-700">Θ(n log n)</td>
                  <td className="px-3 py-2 font-mono font-semibold text-orange-700">
                    Θ(n log n)
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-slate-800">Auxiliary Array</td>
                  <td className="px-3 py-2 font-mono text-slate-700">O(n)</td>
                  <td className="px-3 py-2 font-mono text-slate-700">O(n)</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-slate-800">Call Stack</td>
                  <td className="px-3 py-2 font-mono font-semibold text-sky-700">O(1)</td>
                  <td className="px-3 py-2 font-mono font-semibold text-orange-700">O(log n)</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-slate-800">Stabilitas</td>
                  <td className="px-3 py-2 text-slate-700">Stabil</td>
                  <td className="px-3 py-2 text-slate-700">Stabil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
