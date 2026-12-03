# Laporan Time Quest — Modul 1–3

## Identitas Produk

| Komponen | Hasil |
| --- | --- |
| Product Name | Time Quest |
| Target User | Pelajar SMK yang sulit mengatur waktu tugas |
| Problem | Tugas menumpuk, prioritas tidak jelas, mudah kehilangan fokus |
| Desired Behavior | Menyusun quest, menyelesaikan satu per satu, konsisten setiap hari |
| Gamification Theme | RPG / Adventure |
| Primary Mechanic | Quest |
| Secondary Mechanic | XP / Level / Streak |
| Tagline | Focus. Finish. Level Up. |

## Checklist Tugas

### Modul 1
- [x] Project Next.js berjalan (`npm run build` lolos)
- [x] Nama produk dan tagline
- [x] Level dan XP + progress bar
- [x] Minimal 3 Quest Card (nama, difficulty, reward XP)
- [x] Tombol Complete Quest pada setiap card
- [x] Minimal 2 commit Git
- [x] Tantangan: Daily Streak, progress bar XP, Boss Quest, kategori quest

### Modul 2
- [x] `src/components/QuestCard.tsx` reusable
- [x] Props `title`, `difficulty`, `reward` bertipe TypeScript
- [x] Variasi visual Easy / Medium / Hard
- [x] Tantangan: prop `category`, `estimatedMinutes`, tampilan Boss Quest

### Modul 3
- [x] `"use client"`, `useState`, `type FormEvent`
- [x] Form tambah quest tanpa reload (`event.preventDefault()`)
- [x] Validasi judul kosong
- [x] Daftar quest dari `quests.map()`
- [x] Pesan berhasil + preview reward
- [x] Data awal 3 quest Modul 2 dipertahankan

## Refleksi Modul 1

1. **Fungsi Next.js pada Time Quest** — framework React yang menangani routing, rendering, dan build sehingga fitur gamifikasi bisa dibangun sebagai satu aplikasi web.
2. **Fungsi `page.tsx`** — komponen yang dirender pada route `/`; berisi tampilan halaman utama Time Quest.
3. **Quest Card fisik vs digital** — kartu fisik statis dan manual; kartu digital menampilkan data dinamis, bisa ditambah, dan terhubung ke XP.
4. **Tombol Complete Quest belum berfungsi** — modul ini fokus pada struktur project dan tampilan; logic dipisahkan agar tiap lapisan dipahami bertahap.
5. **XP harus terkait perilaku** — XP adalah umpan balik atas tindakan pengguna, bukan dekorasi, sehingga memotivasi penyelesaian tugas.
6. **Bagian tersulit** — menjaga konsistensi struktur JSX dan styling Tailwind.

### Refleksi Product Team
- Halaman sudah menunjukkan tujuan produk: tugas sebagai quest dengan reward.
- Fitur terpenting berikutnya: menyelesaikan quest dan menghitung XP.
- Perilaku yang dibantu: menyelesaikan tugas satu per satu dan melihat kemajuan.

## Refleksi Modul 2

1. **Component lebih baik daripada menyalin markup** — satu sumber kebenaran, mudah diubah, tampilan konsisten.
2. **Fungsi props** — mengirim data dari parent ke child agar komponen fleksibel dan reusable.
3. **TypeScript membatasi `difficulty`** — mencegah nilai salah/typo dan memberi autocomplete saat menulis kode.
4. **Komponen konsisten membantu gamifikasi** — pengguna cepat mengenali jenis tantangan dan reward.

## Refleksi Modul 3

1. **`type Quest` vs state `quests`** — `type` mendefinisikan bentuk data; `quests` adalah data aktual yang berubah saat quest ditambah.
2. **`addQuest` harus sebelum `return`** — agar fungsi tersedia saat JSX dirender dan dapat dipakai `onSubmit`.
3. **Form di dalam `return`** — form adalah JSX yang harus dirender; logic/state tetap di atasnya di dalam komponen.
4. **XP masih preview** — XP baru diberikan ketika quest diselesaikan; modul ini hanya menambah quest.

## Riwayat Git

```
ec4036b Initial commit from Create Next App
b033c4f build Time Quest: dashboard, reusable QuestCard, add-quest form
```
