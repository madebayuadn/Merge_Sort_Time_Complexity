# Analisis Kompleksitas Merge Sort: Iteratif vs Rekursif

Tugas Besar Mata Kuliah **Analisis Kompleksitas Algoritma** (Semester Ganjil 2026/2027) — membandingkan efisiensi **Merge Sort Iteratif (Bottom-Up)** dan **Merge Sort Rekursif (Top-Down)** pada studi kasus Pendidikan menggunakan dataset publik **Students Performance in Exams** (Kaggle).

## Identitas Kelompok
- **Anggota 1:** Made Bayu Adnyana (103012500080)
- **Anggota 2:** Deni Kurniawan (103012500196)
- **Anggota 3:** Aufa Hanif Muzzaki (103012400108)
- **Kelas:** IF-49-07

---

## Ringkasan Kasus & Kompleksitas

Aplikasi mengurutkan data performa siswa berdasarkan **Nilai Akhir** (`(Math + Reading + Writing) / 3`) atau masing-masing skor mata pelajaran secara **stabil** (*stable sort*).

| Aspek | Merge Sort Iteratif (Bottom-Up) | Merge Sort Rekursif (Top-Down) |
| :--- | :---: | :---: |
| **Time Complexity** | $\Theta(n \log n)$ | $\Theta(n \log n)$ |
| **Auxiliary Array Space** | $O(n)$ | $O(n)$ |
| **Call Stack Space** | $O(1)$ | $O(\log n)$ |
| **Stabilitas** | Stabil | Stabil |

---

## Fitur Utama

1. **Dashboard Eksperimen & Grafik (Next.js + Recharts)**
   - Ringkasan statistik dataset asli (`1.000` baris siswa dari `StudentsPerformance.csv`).
   - Pilihan mode algoritma: **Iteratif (Bottom-Up)**, **Rekursif (Top-Down)**, atau **Bandingkan Keduanya**.
   - Pengaturan ukuran input ($n$) fleksibel: mode **Multi-$n$** (preset *Data Asli 1..1000* & *Skala PDF 1..10000* atau daftar kustom) dan mode **Single $n$**.
   - Grafik garis interaktif perbandingan *running time* (ms) lengkap dengan toggle kurva teoritis $c \cdot n \log_2(n)$.
   - Tabel perbandingan *running time* (pengukuran median `time.perf_counter_ns()`) + fitur **Export CSV**.
   - Tabel peringkat hasil pengurutan data siswa dengan paginasi.
2. **Tab Pseudocode, Matematis & Kesimpulan**
   - Pseudocode lengkap (`Merge`, `MergeSortRecursive`, `MergeSortIterative`) dalam format `procedure … kamus … algoritma … endprocedure`.
   - Penurunan matematis lengkap: Sigma untuk `Merge` & Iteratif, serta Substitusi Rekursi, Peubah Variabel, dan Teorema Master untuk Rekursif.
3. **Poster Akademik Siap Cetak**
   - Tersedia di `poster/poster.html` (ukuran **A2 Portrait**) dengan grafik vektor SVG dari hasil pengukuran aktual.

---

## Struktur Proyek

```text
Tubes AKA/
├── backend/
│   ├── StudentsPerformance.csv   # Dataset publik Kaggle (1.000 data siswa)
│   ├── merge_sort.py             # Implementasi Merge Sort Rekursif & Iteratif
│   ├── main.py                   # API FastAPI & benchmark perf_counter_ns()
│   └── requirements.txt          # Dependensi Python (fastapi, uvicorn)
├── frontend/
│   ├── app/                      # Next.js App Router (layout.tsx, page.tsx)
│   ├── components/               # BenchmarkChart, ComparisonTable, StudentsTable, TheorySection
│   ├── types/                    # Definisi tipe TypeScript
│   └── package.json              # Dependensi Next.js, Tailwind CSS, Recharts, Lucide
├── poster/
│   └── poster.html               # Poster akademik ukuran A2 siap export PDF
├── start.bat                     # Skrip peluncur Backend + Frontend (Windows)
└── .gitignore
```

---

## Cara Menjalankan di Lokal (Windows)

### Prasyarat
- **Python 3.10+**
- **Node.js 18+**

### 1. Setup Awal (Sekali Saja)
**Backend (Python):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd ..
```

**Frontend (Next.js):**
```powershell
cd frontend
npm install
cd ..
```
*(Jika PowerShell memblokir `npm.ps1`, gunakan `npm.cmd install`).*

### 2. Menjalankan Aplikasi
- **Cara cepat:** klik dua kali **`start.bat`** di folder utama.
- **Atau manual di 2 terminal terpisah:**
  - Terminal 1 (`backend/`): `.\venv\Scripts\uvicorn.exe main:app --reload --port 8000`
  - Terminal 2 (`frontend/`): `npm run dev` (atau `npm.cmd run dev`)

Buka **`http://localhost:3000`** di browser Anda.

---
