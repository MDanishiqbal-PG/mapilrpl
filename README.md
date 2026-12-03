# Time Quest

Gamified time management web app — tugas Modul 1–3 (Next.js, TypeScript, Tailwind CSS).

Focus. Finish. Level Up.

## Fitur

- Dashboard awal: level, XP, progress bar, daily streak.
- `QuestCard` reusable dengan variasi visual Easy/Medium/Hard.
- Form tambah quest tanpa reload, validasi judul kosong, dan preview reward XP.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    └── QuestCard.tsx
```
