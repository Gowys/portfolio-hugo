# Hugo Abigael · Portofolio

Portofolio satu halaman dengan React, Vite, Tailwind CSS, Framer Motion, Lucide React, dan React Icons. Font Anton, DM Sans, dan Caveat disajikan lokal lewat Fontsource. Website berjalan tanpa API key atau backend.

## Menjalankan situs

Gunakan Node.js 22.12+ pada lini 22 atau Node.js 24. Jalankan perintah ini di folder yang memuat package.json.

```sh
npm ci
npm run dev
```

Buka URL yang dicetak Vite. Pada PowerShell yang memblokir npm.ps1, gunakan `npm.cmd`. Untuk folder yang sudah memiliki dependensi, langsung jalankan `npm.cmd run dev`.

Untuk memeriksa versi produksi, jalankan `npm run build` lalu `npm run preview`. Folder keluaran adalah `dist/`.

## Struktur

- `src/App.jsx` memuat teks utama, pengalaman, pendidikan dan kontak.
- `src/data/projects.js` berisi empat karya pilihan dan indeks 26 karya termasuk keempatnya. Arsip awal memberi tempat bagi tujuh karya lain. Tombol perluasan menampilkan seluruh indeks. Filter dan pencarian mencakup seluruh daftar.
- `src/components/Projects.jsx` menangani galeri, pencarian, dan tautan langsung ke studi kasus seperti `/#karya/yorindo`. Pengguna keyboard dapat membuka judul, memakai tombol arah untuk galeri, dan menutup dengan Esc.
- `src/components/Examples.jsx` memuat empat simulasi dengan data contoh lokal. Interaksinya tidak mengirim data ke layanan lain.
- `src/components/Portrait.jsx` menampilkan foto asli, stiker, dan efek warna saat foto ditekan.
- `src/styles.css` dan `src/responsive.css` berisi tata letak, animasi, dan mode pengurangan gerakan. Pada mode ini, deretan gambar dapat digeser secara manual.

## GitHub Pages

Repository ini memakai GitHub Actions untuk menerbitkan situs ke `https://gowys.github.io/portfolio-hugo/`. Nilai `base` di `vite.config.js` harus tetap `/portfolio-hugo/` karena nama repositorinya `portfolio-hugo`.

1. Di GitHub, buka repository `Gowys/portfolio-hugo` â†’ **Settings** â†’ **Pages**.
2. Pada **Build and deployment**, pilih **GitHub Actions** sebagai sumber.
3. Push perubahan ke branch `main`. Workflow `.github/workflows/deploy.yml` akan memasang dependensi, membangun `dist/`, lalu menerbitkannya.
4. Pantau tab **Actions** sampai workflow berhasil. Jika muncul `Get Pages site: Not Found` pada langkah **Setup Pages**, pastikan sumber Pages pada langkah 2 sudah disimpan, lalu jalankan ulang workflow.

Untuk push perubahan dari terminal VS Code:

```sh
git add .
git commit -m "Fix asset paths for GitHub Pages"
git push
```

## Vercel

1. Unggah isi ZIP sumber ke repo khusus untuk portofolio. Pastikan package.json dan folder src serta public ada di root. Jangan sertakan folder lain di komputer, node_modules, .test-output, atau dist.
2. Di Vercel, pilih Add New → Project dan impor repo tersebut.
3. Pilih preset Vite, perintah build `npm run build`, dan output `dist`. Pastikan versi Node.js sesuai. Tautan langsung memakai hash sehingga tidak perlu rewrite.
4. Lihat preview sebelum menerbitkan. Uji foto, CV, tombol email, serta contoh tautan langsung `/#karya/patungin`.

Baca [panduan aset](ASSET_GUIDE.md), [catatan publikasi](CONTENT_REVIEW.md), dan [riset desain](DESIGN_RESEARCH.md).
