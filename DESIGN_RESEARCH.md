# Catatan riset desain

Fokus tinjauan adalah bagaimana portofolio orang lain menampilkan banyak pekerjaan, membuktikan kontribusi, dan menjaga agar pembaca bisa langsung menuju bagian yang relevan. Kode dibaca untuk memahami struktur navigasi dan data. Ilustrasi, antarmuka dan tulisan Hugo dibuat untuk proyek ini.

| Referensi | Temuan | Adaptasi pada portofolio Hugo |
| --- | --- | --- |
| [Brittany Chiang](https://brittanychiang.com/archive/) · [repo v4](https://github.com/bchiang7/v4) | Komponen featured.js dan halaman archive.js memiliki tanggung jawab berbeda. Arsip memberi jalur singkat ke karya lama lewat tahun dan tautan. | Empat pilihan visual dan arsip dengan pencarian. Daftar awal menghindari pengulangan empat unggulan. Pencarian mencakup tahun, alat, peran dan isi cerita. |
| [Takuya Matsuyama](https://www.craftz.dog/works/inkdrop) · [repo](https://github.com/craftzdog/craftzdog-homepage) | Halaman detail memakai metadata per karya, media, tautan, dan alamat per proyek. Lihat src/features/works/work-detail.tsx. | Setiap proyek punya alamat hash dan tombol salin tautan. Pengunjung bisa membagikan satu studi kasus langsung dari dialog. Tautan eksternal hanya muncul jika ada tujuan relevan. |
| [Paco Coursey](https://paco.me/) · [arsip kode](https://github.com/pacocoursey/paco) | pages/projects.js memadatkan setiap proyek ke judul, deskripsi singkat dan tautan. | Satu persoalan spesifik menjadi pembuka. Penjelasan lebih panjang tetap tersedia di balik klik tanpa membuat indeks terlalu padat. |
| [Isaac Bernat](https://github.com/isaacbernat/homepage) | Berkas studi kasus di src/content memisahkan ringkasan dan penjelasan lengkap. Tanggung jawab dan hasil diberi tempat tersendiri. | Setiap cerita membedakan konteks, tugas Hugo, cara kerja dan hasil. Proyek tim menjelaskan pembagian kontribusi. Prototipe, eksperimen dan penelitian punya batas hasil yang berbeda. |

## Detail yang ditambahkan khusus untuk Hugo

- Potret bergaya cetak, sketsa kacamata, dan stiker status mengambil ciri personal dari foto yang diberikan. Klik foto mengganti tampilan monokrom ke warna asli.
- [Patungin](https://github.com/Gowys/patungin/blob/main/src/lib/finance/itemized.ts) menunjukkan pembagian sisa rupiah. Versi interaktif memakai contoh terbatas dengan bobot sama.
- [Yorindo](https://github.com/kadaxyorindo-ops/frontend-analytic-yorindo/commit/b3a31addb06afb8ef204ac1b06aeb973656b3ce5) memisahkan tiga alasan data survei kosong. Nilai 120 pendaftar dipakai hanya sebagai ilustrasi.
- [Forkaqy](https://github.com/Gowys/Forkaqy) menunjukkan perbedaan antara kunjungan dan klik. Simulasi tidak membuka transaksi.
- [Plot Twist](https://github.com/Gowys/plot-twist/blob/main/backend/app/main.py) memperlihatkan pengaruh irisan risiko serta anggaran pada skor. Contoh menetapkan jarak fasilitas 500 meter dan penggunaan lahan yang sesuai.
- [Publikasi JITTER](https://journal.widyatama.ac.id/index.php/jitter/article/view/2553) dibedakan dari skripsi aksesibilitas dan pengalaman presentasi seminar.

Tanggal dan rincian karya kampus lainnya bersumber dari PDF portofolio beserta dokumen yang telah diperiksa. Nomor halaman yang relevan tersedia di src/data/projects.js.