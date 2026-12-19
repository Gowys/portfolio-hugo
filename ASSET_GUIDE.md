# Panduan aset dan konten

## Profil

Foto asli berada di `public/hugo.jpeg`. Situs menampilkan versi monokrom dengan CSS. Tekan foto untuk melihat warna aslinya. Ganti dengan foto persegi jika diperlukan. CV ringkas satu halaman ada di `public/Hugo-Abigael-CV.pdf`. Timpa file ini dengan PDF yang telah disetujui untuk umum jika ingin menggantinya.

## Proyek

Edit `src/data/projects.js`. Empat item di featured punya galeri berjalan. Pilih tiga screenshot lanskap atau lebih per karya pilihan dan simpan ke dalam `public/projects/<id>/`. Gunakan gambar sekitar 1280 × 800. Di layar kecil dan modal, foto mengikuti ukuran wadah.

Contoh penggantian untuk Yorindo setelah mendapat izin atas screenshot.

```js
images: gallery('yorindo', [
  ['dashboard.webp', 'Dashboard panitia'],
  ['form.webp', 'Formulir peserta'],
  ['survei.webp', 'Analitik survei'],
]),
links: [{label: 'Repositori tim', url: 'https://github.com/kadaxyorindo-ops/frontend-analytic-yorindo'}],
```

Helper mock() hanya untuk ilustrasi bernomor. Ganti menjadi gallery() ketika ada gambar asli dan perbarui catatan yang menyertainya. Jaga id tetap sama agar tautan yang pernah dibagikan tetap berlaku.

Studi panjang ada di featured dan studies. Item lain memakai record() dengan empat paragraf sesuai urutan konteks, peran, cara kerja dan hasil. Item tanpa tahun terkonfirmasi menggunakan null. Daftar references menambahkan keterangan dokumen dan halaman. Tautan sumber eksternal membuka tab baru. Proyek yang tidak memiliki sumber publik menampilkan tombol email. Tambahkan logo alat di `src/components/Tools.jsx`.

Gambar asli Patungin berasal dari demo publik, sedangkan Forkaqy, Garmentiyus, serta Plot Twist dari direktori docs/screenshots pada repositori Gowys. Gambar proyek lainnya adalah ilustrasi. Semua file di public akan disalin ke hasil build.