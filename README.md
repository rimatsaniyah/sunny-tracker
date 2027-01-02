# 🌼 Sunny Tracker

**Plan · Create · Shine**

Sunny Tracker membantu kreator produk digital mencatat peluncuran produk dan jadwal posting di banyak channel. Dibuat untuk **by.sunny**, kreator di Lynk.id.

**[Buka Sunny Tracker →](https://rimatsaniyah.github.io/sunny-tracker/)**

![Dashboard Sunny Tracker di laptop](docs/screenshots/dashboard.webp)

Aplikasinya berjalan langsung di browser: tanpa akun, tanpa server, dan tanpa instalasi.

## Daftar isi

- [Fitur](#fitur)
- [Tampilan di HP](#tampilan-di-hp)
- [Cara pakai](#cara-pakai)
- [Data dan cadangan](#data-dan-cadangan)
- [Menjalankan dan menerbitkan](#menjalankan-dan-menerbitkan)
- [Mengubah aplikasi](#mengubah-aplikasi)

## Fitur

### Dashboard

Ringkasan harian seperti pada gambar di atas:

- **Rencana Hari Ini** menampilkan tugas yang terlambat, tugas hari ini, lalu yang akan datang.
- **Status produk** menghitung ada berapa produk di setiap tahap. Ketuk satu tahap untuk melihat daftarnya.
- **Kebun Sunny** tumbuh bersama pekerjaanmu, lihat [di bawah](#kebun-sunny).
- **Minggu Ini** menunjukkan hari mana saja yang sudah ada kontennya.
- **Progres keseluruhan** menghitung semua langkah dari format yang aktif.
- **Produk Terbaru** membuka produk yang terakhir kamu ubah.

### Produk

![Halaman produk dengan pencarian dan progres tiap format](docs/screenshots/produk.webp)

Semua judul produk ada di satu tempat, lengkap dengan progres Web App, Notion, PDF, dan Spreadsheet, pencarian, serta link Lynk.id dan GitHub.

Setiap produk punya **status** yang menunjukkan sudah sampai proses apa:

| Status | Artinya |
| --- | --- |
| Web | Versi web sedang dikerjakan |
| Antri Netlify | Web sudah jadi, menunggu giliran naik ke Netlify |
| Notion | Versi Notion sedang dikerjakan |
| PDF | Versi PDF sedang dikerjakan |
| NY Post | Produknya siap, tinggal diposting |
| All Done | Semua beres |

Status bisa diganti dari daftar produk atau dari halaman produknya, dan daftarnya bisa disaring menurut status. Status tidak mengubah centang di checklist.

### Ide Produk

![Halaman Ide Produk dengan kartu ide](docs/screenshots/ide-produk.webp)

- Simpan judul dan catatan singkat begitu idenya muncul.
- Sedang buntu? Tekan **Kocok Inspirasi** untuk mendapat ide acak.
- Sematkan ide favorit dengan tombol bintang.
- Tekan **Jadikan Produk** kalau sudah siap. Judul dan catatannya ikut terbawa.

### Kebun Sunny

![Papan status produk dan Kebun Sunny](docs/screenshots/kebun-sunny.webp)

Supaya tidak bosan, setiap langkah yang selesai menumbuhkan satu bunga. Setelah 24 bunga, kebun baru terbuka. Setiap hari juga ada satu misi kecil; selesaikan untuk mengundang seekor kupu-kupu.

### Checklist peluncuran

![Checklist Web App untuk satu produk](docs/screenshots/checklist-produk.webp)

Setiap produk punya 4 format (Web App, Notion, PDF, dan Spreadsheet), dan setiap format punya 7 langkah:

| No. | Langkah |
| --- | --- |
| 1 | Siap / terbit |
| 2 | Post Lynk.id |
| 3 | Post Demo YouTube |
| 4 | Post Threads |
| 5 | Post Reels |
| 6 | Post Feed Instagram |
| 7 | Post LinkedIn |

- Setiap langkah punya tempat untuk **link**, **tanggal post**, dan **keterangan**.
- Saat langkah dicentang, tanggal hari ini terisi otomatis kalau tanggalnya masih kosong.
- Format yang tidak dipakai bisa dilewati, sehingga tidak memengaruhi progres.
- Aktifkan **Hanya yang belum selesai** untuk menyembunyikan langkah yang sudah beres.

### Content Plan bulanan

![Kalender Content Plan bulanan](docs/screenshots/content-plan.webp)

- **Terhubung dengan checklist.** Langkah yang punya tanggal otomatis muncul di kalender. Kalau dipindah atau dicentang di sini, checklist ikut berubah, dan sebaliknya.
- **Konten bebas.** Tambahkan ide di luar checklist, lalu tautkan ke produk kalau perlu. Ide tanpa tanggal tersimpan di **Belum dijadwalkan**.
- **Mudah dipindah.** Seret ke tanggal lain di laptop, atau tekan tombol tanggal di HP.
- **Ulangi dan duplikat.** Konten bebas bisa diulang tiap minggu sampai akhir bulan.
- **Mudah dibaca.** Ada warna untuk tiap format, tampilan Kalender atau Daftar, filter produk, dan tema bulanan.

### Preview Instagram

![Preview feed Instagram dengan grid 3 kolom](docs/screenshots/preview-feed.webp)

Lihat tampilan profilmu sebelum konten diunggah. Isinya diambil dari semua konten Feed dan Reels yang punya tanggal di checklist dan Content Plan.

- **Feed IG** menampilkan grid 3 kolom dengan rasio 3:4, berisi postingan dan Reels.
- **Reels** menampilkan grid 3 kolom dengan rasio 9:16, khusus Reels.
- Ketuk kotak untuk memasang gambar sampul atau mengganti tanggalnya. Tanpa gambar, sampul dibuat otomatis dari judul.
- Di laptop, seret satu kotak ke kotak lain untuk menukar tanggalnya.
- Pilih **Sudah tayang** untuk menyembunyikan konten yang masih berupa rencana.

![Preview Reels dengan grid 3 kolom](docs/screenshots/preview-reels.webp)

Preview ini hanya simulasi. Aplikasi tidak terhubung ke akun Instagram dan tidak mengunggah apa pun.

### Katalog produk

![Katalog produk dalam kartu yang seragam](docs/screenshots/katalog.webp)

Semua produk tampil dalam kartu yang seragam: foto, deskripsi singkat, format yang sudah terbit, harga, dan tombol ke Lynk.id. Produk yang belum terbit diberi label **Segera**. Lengkapi isinya lewat tombol edit.

### Arsip Link

![Arsip Link dengan filter format dan channel](docs/screenshots/arsip-link.webp)

Semua link dan tanggal dari checklist dan Content Plan terkumpul di sini. Saring menurut format atau channel, lalu salin link dengan sekali tekan.

### Isi otomatis

- **Data asli by.sunny.** Saat pertama dibuka, langkah yang sudah terbit langsung dicentang dan link-nya terisi. Isian yang kamu ketik sendiri tidak ditimpa. Kalau ada yang belum lengkap, tekan **Isi data asliku** di halaman Produk.
- **YouTube.** GitHub Actions mengecek channel tiap jam dan menyimpan daftar videonya di `data/uploads.json`. Saat tracker dibuka, video baru mengisi langkah **Post Demo YouTube** di produk yang cocok, paling sering sekali per jam. Tulis nama produk yang sama persis di judul atau deskripsi video supaya cocok.
- **Instagram, Threads, LinkedIn, dan Lynk.id** masih diisi manual.

GitHub mematikan jadwal otomatis kalau repo tidak ada aktivitas selama 60 hari. Nyalakan lagi dari tab **Actions → Sync YouTube**.

### Pengaturan

![Pengaturan profil, karakter, bahasa, dan tema](docs/screenshots/pengaturan.webp)

- 6 karakter hijabi chibi: Kreator, Planner, Penulis, Bunga, Santai, dan Ceria. Kamu juga bisa memakai foto sendiri.
- Bahasa Indonesia atau Inggris.
- Tema terang atau gelap.
- Nama panggilan, bio, dan link Lynk.id, LinkedIn, Instagram, serta GitHub.
- Ekspor dan impor data, reset data demo, dan putar ulang mini-tour.

### Mode gelap

![Dashboard dalam mode gelap](docs/screenshots/mode-gelap.webp)

## Tampilan di HP

Di layar HP, semua fitur dibuka lewat **Flying Button** di kiri bawah.

| Dashboard | Flying Button | Content Plan |
| :---: | :---: | :---: |
| <img src="docs/screenshots/hp-dashboard.webp" width="250" alt="Dashboard di HP"> | <img src="docs/screenshots/hp-flying-button.webp" width="250" alt="Menu Flying Button yang terbuka"> | <img src="docs/screenshots/hp-content-plan.webp" width="250" alt="Kalender Content Plan di HP"> |

| Checklist | Tambah konten | Mini-tour |
| :---: | :---: | :---: |
| <img src="docs/screenshots/hp-checklist.webp" width="250" alt="Checklist produk di HP"> | <img src="docs/screenshots/hp-tambah-konten.webp" width="250" alt="Form untuk menambah konten"> | <img src="docs/screenshots/hp-mini-tour.webp" width="250" alt="Langkah pertama mini-tour"> |

| Feed IG | Reels | Katalog |
| :---: | :---: | :---: |
| <img src="docs/screenshots/hp-feed.webp" width="250" alt="Preview feed Instagram di HP"> | <img src="docs/screenshots/hp-reels.webp" width="250" alt="Preview Reels di HP"> | <img src="docs/screenshots/hp-katalog.webp" width="250" alt="Katalog produk di HP"> |

| Status dan kebun | Daftar produk | Ide Produk |
| :---: | :---: | :---: |
| <img src="docs/screenshots/hp-kebun.webp" width="250" alt="Status produk dan Kebun Sunny di HP"> | <img src="docs/screenshots/hp-produk.webp" width="250" alt="Daftar produk dengan filter status di HP"> | <img src="docs/screenshots/hp-ide.webp" width="250" alt="Ide Produk di HP"> |

## Cara pakai

1. Buka aplikasinya dan ikuti mini-tour singkat. Aplikasi sudah berisi produk contoh yang boleh kamu hapus.
2. Tekan **Tambah Produk**, tulis judulnya, lalu pilih format yang akan diluncurkan.
3. Isi tanggal post di checklist. Langkah itu otomatis muncul di **Content Plan**.
4. Tambahkan ide lain lewat **Tambah Konten** di Content Plan.
5. Cek susunan feed dan Reels di **Preview**, lalu pasang gambar sampulnya.
6. Setelah posting, centang langkahnya dan tempel link-nya.
7. Cari lagi link lama kapan saja di **Arsip Link**.

Salah hapus atau salah pindah? Tekan **Urungkan** di pemberitahuan yang muncul.

## Data dan cadangan

- Semua data tersimpan di browser yang kamu pakai (`localStorage`, key `sunny_tracker_v1`). Aplikasi ini tidak mengirim datamu ke server mana pun; fitur isi otomatis hanya mengunduh daftar video publik dari GitHub.
- Gambar yang kamu pilih diperkecil dan disimpan di browser juga. Ruangnya terbatas (biasanya sekitar 5 MB), dan aplikasi akan memberi tahu kalau sudah penuh.
- Data **tidak tersinkron** antara HP dan laptop.
- Membersihkan data browser akan menghapus isi aplikasi. Ekspor cadangan secara berkala lewat **Pengaturan → Ekspor JSON**.
- Untuk pindah perangkat, ekspor JSON di perangkat lama, lalu impor di perangkat baru. Impor akan **mengganti** semua data yang ada di perangkat itu.

## Menjalankan dan menerbitkan

**Di komputer sendiri:** unduh repo ini, lalu buka `index.html` di browser. Cara ini cocok untuk mencoba-coba. Untuk pemakaian sehari-hari, gunakan versi online, karena sebagian browser tidak selalu menyimpan data dari file yang dibuka langsung.

**GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.

**Netlify:** hubungkan repo ini, kosongkan build command, dan isi publish directory dengan `.`

## Mengubah aplikasi

Aplikasi dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa build step.

```text
sunny-tracker/
├── index.html          # seluruh aplikasi
├── README.md
├── data/uploads.json   # daftar video YouTube, diperbarui otomatis
├── scripts/            # pembaca feed YouTube
├── .github/workflows/  # jadwal pengecekan tiap jam
└── docs/screenshots/   # gambar untuk README
```

Bagian yang paling sering perlu diubah di `index.html`:

| Yang ingin diubah | Cari |
| --- | --- |
| Warna terang dan gelap | `:root` dan `[data-theme=dark]` |
| Teks Indonesia dan Inggris | `const DICT` |
| Link sosial bawaan | `const DEFAULT_LINKS` |
| Produk dan konten contoh | `demoProducts` dan `demoContents` |
| Data asli by.sunny | `const MINE`, lalu naikkan `MINE_V` |
| Gambar karakter | `function girl` |
| Daftar status | `const STAGES` dan teks `st_…` di `DICT` |
| Misi harian dan bahan inspirasi | `missions`, `spA`, `spB`, dan `spC` di `DICT` |

Font Fraunces dan Plus Jakarta Sans dimuat dari Google Fonts. Tanpa internet, aplikasi memakai font bawaan perangkat.

---

Dibuat oleh **by.sunny** · [LinkedIn](https://www.linkedin.com/in/rimatsaniyah/) · [Instagram](https://www.instagram.com/by.tsaniyah/) · [GitHub](https://github.com/rimatsaniyah)
