# Sunny Tracker

Checklist peluncuran produk digital dan posting multi-channel untuk **by.sunny**. Satu file, tanpa build step: semuanya ada di `index.html`.

## Deploy

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.
- **Netlify:** hubungkan repo ini, kosongkan build command, publish directory `.`

## Data

Semua data tersimpan di `localStorage` browser dengan key `sunny_tracker_v1`, jadi tidak tersinkron antar perangkat. Gunakan **Pengaturan → Ekspor / Impor JSON** untuk mencadangkan atau memindahkannya.
