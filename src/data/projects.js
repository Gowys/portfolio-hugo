// Semua isi modal dan indeks ada di sini. Gunakan nama file dari public/projects/<id>/.
import { publicAsset } from '../utils/publicAsset'

const repo = (name, label='GitHub', path='') => ({label,url:'https://github.com/Gowys/'+name+path})
const gallery = (id, items) => items.map(([file,alt])=>({src:publicAsset('projects/'+id+'/'+file), alt}))
const mock = (id, names) => gallery(id,names.map((name,i)=>[(i+1)+'.svg','Ilustrasi · '+name]))
const yorindo = 'https://github.com/kadaxyorindo-ops/frontend-analytic-yorindo'
const featured = [
  {
    id:'patungin', title:'Patungin', year:2026, category:'Web', context:'Proyek mandiri', role:'Front-End Developer',
    intro:'Kalau Rp100.000 dibagi bertiga, siapa yang bayar satu rupiah lebih banyak?',
    color:'#ffcf44', tools:['Next.js','TypeScript','React'],
    images:gallery('patungin',[['1.jpg','Beranda Patungin'],['2.jpg','Peserta dan metode pembagian'],['3.jpg','Rincian per orang dan saran transfer']]),
    star:{
      situation:'Di satu meja, ada yang pesan minum saja, ada yang berbagi makanan, dan ada yang bayar duluan. Membagi total struk rata ke semua orang jelas kurang pas. Membulatkan bagian masing-masing secara terpisah pun bisa bikin uangnya kurang.',
      task:'Saya ingin tiap orang bisa memeriksa bagiannya sendiri. Kalau semua bagian dijumlahkan, angkanya harus kembali ke total struk, sampai rupiah terakhir.',
      action:'Saya memisahkan siapa yang menikmati pesanan dari siapa yang sudah membayar. Setiap menu dibagi ke orang yang ditandai. Pajak, servis, dan diskon dibagi menurut proporsi subtotal mereka. Untuk pecahan rupiah, saya membulatkannya ke bawah dulu, lalu membagikan sisanya mulai dari pecahan terbesar. Kalau pecahannya sama, urutan peserta jadi penentu.',
      result:'Untuk Rp100.000 yang dibagi rata, hasilnya Rp33.334, Rp33.333, dan Rp33.333. Setelah pembayaran dicatat, orang yang membayar lebih bisa melihat siapa yang perlu menggantinya. Kalau total pembayaran manual belum cocok dengan struk, saran transfer ditahan dulu.',
    },
    note:'Data patungan yang disimpan tetap di browser. Ringkasan untuk teman bisa disalin ke grup.',
    links:[{label:'Coba Patungin',url:'https://patungin-olive.vercel.app'},repo('patungin','Logika pembagian','/blob/main/src/lib/finance/itemized.ts'),repo('patungin','Panduan','/blob/main/docs/panduan-pengguna.md')],
  },
  {
    id:'yorindo',title:'Yorindo EMS',year:2026,category:'Web',context:'KADA – NIPA',role:'Front-End Engineer Trainee',
    intro:'Ada 120 pendaftar, tapi grafik survei kosong. Masalah di grafik atau memang belum ada jawaban?',
    color:'#aebffc',tools:['React','REST API','Postman'],
    images:mock('yorindo',['Dashboard acara','Formulir registrasi dinamis','Analitik survei']),
    star:{
      situation:'Di Yorindo Event Management System, setiap acara punya formulir sendiri. Panitia bisa menambahkan pertanyaan. Seseorang yang sudah mendaftar belum tentu mengisi pertanyaan tambahan, jadi jumlah pendaftar dan jumlah jawaban tidak selalu sama.',
      task:'Sebagai peserta pelatihan, saya ikut mengembangkan halaman registrasi dan dashboard bersama tim. Saya perlu memahami data yang diterima dari backend sebelum memutuskan apa yang muncul di layar.',
      action:'Saya memeriksa respons API dengan Postman dan menghubungkannya ke komponen React. Formulir mengikuti kolom tetap dan pertanyaan khusus acara. Untuk analitik, jawaban pilihan bisa dihitung per opsi, sedangkan jawaban bebas lebih berguna dibaca sebagai daftar. Pada implementasi tim, data yang kosong juga diperiksa sebelum grafik dirender.',
      result:'Halaman registrasi bisa mengikuti konfigurasi acara. Dashboard membedakan jumlah registrasi dari respons survei dan memberi penjelasan saat belum ada jawaban. Perubahan yang saya kerjakan bisa ditelusuri di riwayat dashboard dan analitik tim.',
    },
    note:'Angka 120 dan seluruh tampilan di galeri adalah ilustrasi. Proyek ini dikerjakan dalam pelatihan KADA – NIPA.',
    links:[{label:'Kontribusi analitik',url:yorindo+'/commit/b3a31addb06afb8ef204ac1b06aeb973656b3ce5'},{label:'Dashboard',url:yorindo+'/commit/ea9a85789d6b0aba18322012209dc2276a801b07'},{label:'Repo tim',url:yorindo}],
  },
  {
    id:'forkaqy',title:'Forkaqy Sneakers',year:2025,category:'Web',context:'Proyek UMKM · ITENAS',role:'System Analyst & Web Developer',
    intro:'Pengunjung mau lihat sepatu. Admin mau ganti katalog tanpa harus menyentuh kode.',
    color:'#c5d8b9',tools:['Laravel','PHP','MySQL','BPMN','ERD'],
    images:gallery('forkaqy',[['02-beranda.jpg','Beranda dan promosi'],['04-katalog.jpg','Katalog pengunjung'],['06-detail.jpg','Detail dan tujuan pembelian'],['07-katalog.jpg','Pengelolaan katalog di CMS']]),
    star:{
      situation:'Forkaqy sudah punya jalur pembelian di marketplace. Di website, pengunjung perlu mengenal mereknya, melihat produk, lalu menemukan tempat membeli. Di sisi lain, harga, gambar, dan tautan produk harus bisa diganti oleh admin.',
      task:'Dalam tim kuliah, saya ikut menganalisis kebutuhan UMKM dan mengerjakan dua sisi sistem, yaitu etalase publik dan CMS. Tantangannya menjaga agar apa yang diisi admin tetap masuk akal di halaman pengunjung.',
      action:'Saya memetakan alur dengan BPMN dan hubungan produk dengan kategori lewat ERD. Di CMS, harga harus valid dan kategori harus tersedia. Tautan tiap marketplace bersifat opsional karena satu produk belum tentu dijual di semua kanal. Saya juga mendokumentasikan alur pengunjung dan tugas admin dengan tangkapan layar.',
      result:'Admin dapat mengelola produk, banner, dan FAQ. Pengunjung bisa meneruskan pembelian ke marketplace dari detail produk. Di dashboard, kunjungan halaman dan klik tautan dicatat terpisah. Klik itu memberi petunjuk soal minat, tetapi belum membuktikan transaksi.',
    },
    note:'Gambar berasal dari dokumentasi demo Forkaqy. Harga, data akun, dan statistik demo hanya untuk contoh.',
    links:[repo('Forkaqy','Panduan bergambar','#readme'),repo('Forkaqy','Validasi produk','/blob/main/app/Http/Controllers/Admin/ProductController.php')],
  },
  {
    id:'plot-twist',title:'Plot Twist',year:2026,category:'Data',context:'Prototipe mandiri',role:'Web Developer',
    intro:'Dua petak sama luas bisa punya skor berbeda. Apa yang sebenarnya dihitung peta ini?',
    color:'#b5d4d8',tools:['TypeScript','Python','FastAPI'],
    images:gallery('plot-twist',[['01-explorer.png','Peta petak demo'],['02-pilih-petak.png','Memilih petak'],['05-hasil-analisis.png','Hasil analisis spasial']]),
    star:{
      situation:'Luas saja belum menjawab apakah satu petak cocok dengan rencana pemakaian. Sebagian area bisa beririsan dengan zona risiko atau jauh dari fasilitas yang dibutuhkan.',
      task:'Saya membuat prototipe untuk membandingkan petak dengan data sintetis. Saya ingin orang bisa menelusuri alasan di balik skor dan melihat apa yang berubah saat anggaran diganti.',
      action:'API menghitung luas poligon di permukaan bumi, jarak dari titik tengah ke fasilitas terdekat, serta luas irisan dengan zona risiko. Saya menggabungkan akses 40%, paparan risiko 30%, kecocokan penggunaan 20%, dan anggaran 10%. Jarak yang dipakai adalah garis langsung, sehingga tidak memperkirakan waktu perjalanan.',
      result:'Pengguna bisa memilih petak dan meninjau rincian skor. Contohnya, jika hanya anggaran yang berubah dari cukup ke kurang, skor turun 10 poin. Tes API juga memeriksa agar ID petak yang tidak dikenal tidak mendapat skor.',
    },
    note:'Seluruh data lokasi, harga, dan zona risiko bersifat simulasi.',
    links:[repo('plot-twist'),repo('plot-twist','Cara menghitung skor','/blob/main/docs/SCORING_METHODOLOGY.md')],
  },
]

const studies = [
  {
    id:'garmentiyus',title:'Garmentiyus',year:2024,category:'Web',context:'Proyek UMKM · ITENAS',role:'UI Designer & Web Developer',
    intro:'Satu desain kaus, lima ukuran. Bagaimana admin tahu persis berapa yang perlu dijahit?',
    color:'#f6c3ad',tools:['Laravel','PHP','MySQL','HTML','CSS','JavaScript'],
    images:gallery('garmentiyus',[['behance-cover.png','Sampul proyek Garmentiyus di Behance']]),
    star:{
      situation:'Pesanan konveksi Mang Iyus berbeda dari belanja satu baju siap pakai. Pelanggan bisa membawa desain sendiri dan memesan beberapa ukuran sekaligus. Angka total saja tidak cukup untuk bagian produksi.',
      task:'Dalam proyek Sistem Informasi Berbasis Web, saya ikut menyusun desain Figma, mengerjakan front-end, login dan registrasi, serta manajemen produk admin.',
      action:'Saya menghubungkan rancangan katalog dengan alur pemesanan. Pada versi aplikasi di repo, jumlah tiap ukuran harus berupa bilangan bulat yang tidak negatif. Sistem menjumlahkan seluruh ukuran, menolak pesanan kosong, lalu mengalikan jumlah itu dengan harga produk. File desain bisa dilampirkan ke pesanan.',
      result:'Misalnya, dua kaus M dan tiga L tetap tercatat sebagai dua ukuran berbeda meski harga dihitung untuk lima kaus. Admin bisa memeriksa rinciannya saat memproses pesanan. Bukti pembayaran ditangani terpisah dari file desain.',
    },links:[{label:'Behance',url:'https://www.behance.net/gallery/238025229/Garmentiyus-Simple-Tailor-Service-Website'},repo('garmentiyus'),repo('garmentiyus','Alur pesanan','/blob/main/app/Http/Controllers/ShopController.php')],
  },
  {
    id:'etd',title:'Website ETD ITENAS',year:2025,category:'Desain',context:'Skripsi',role:'Peneliti & Front-End Developer',
    intro:'Di repositori kampus, menemukan judul dan memastikan isinya relevan adalah dua tugas berbeda.',
    color:'#d5cef6',tools:['Vue.js','UCD','WCAG 2.1','Evaluasi Heuristik'],
    images:gallery('etd',[['etd-home.png','Halaman utama ETD ITENAS'],['etd-collection.png','Halaman koleksi ETD ITENAS']]),
    star:{
      situation:'Mahasiswa yang tahu judul lengkap bisa langsung mencari. Pengguna yang baru punya topik perlu membandingkan beberapa hasil sebelum membuka dokumen. Keduanya bergantung pada informasi yang bisa dibaca dan navigasi yang mudah diikuti.',
      task:'Skripsi saya membahas implementasi front-end website ETD ITENAS dengan perhatian pada kebutuhan pengguna dan aksesibilitas.',
      action:'Saya menggunakan User-Centered Design untuk memahami kebutuhan pengguna dan Vue.js untuk menerjemahkan rancangan ke antarmuka. WCAG 2.1 menjadi acuan aksesibilitas. Evaluasi heuristik dipakai untuk menilai kegunaan, misalnya apakah status setelah pengguna melakukan pencarian cukup jelas.',
      result:'Hasil skripsi berupa implementasi antarmuka dan evaluasi heuristik. Keduanya memberi dasar untuk membahas perbaikan. Evaluasi heuristik sendiri belum cukup untuk menyatakan seluruh kriteria WCAG terpenuhi.',
    },links:[{label:'Lihat ETD ITENAS',url:'https://etd-itenas.netlify.app/'}],
  },
  {
    id:'rcs',title:'Rail Cargo Tracking System',year:2024,category:'Desain',context:'Magang PT KAI',role:'UI/UX Designer Intern',
    intro:'Saat mengecek kiriman, informasi apa yang harus bisa ditemukan dalam sekali lihat?',
    color:'#ffd8a8',tools:['Figma','UI/UX','Wireframe','Prototype'],
    images:gallery('rcs',[
      ['01-beranda-pelanggan.png','Beranda pelanggan RailTrack'],
      ['02-hasil-lacak-resi.png','Hasil pelacakan resi RailTrack'],
      ['03-rute-kereta.png','Rute kereta RailTrack'],
    ]),
    star:{
      situation:'Pelacakan kargo melibatkan perjalanan antarestasiun. Orang yang ingin mengecek satu kiriman perlu menemukan statusnya, sementara admin yang mengelola data membutuhkan rincian yang lebih lengkap.',
      task:'Saat magang di PT KAI, saya membantu memperjelas tata letak dan urutan interaksi pada aplikasi web internal. Fokus saya ada pada antarmuka dan prototipe.',
      action:'Saya membuat wireframe dan merangkai layar di Figma menjadi alur yang bisa diklik. Dengan begitu, saat berdiskusi dengan pengembang kami bisa meninjau perpindahan dari pencarian ke rincian kiriman, lalu menyesuaikan komponen dengan kebutuhan dan batas implementasi.',
      result:'Tim memiliki prototipe interaktif untuk meninjau alur pelacakan. Bagian yang paling membantu saya saat diskusi adalah bisa menunjukkan di langkah mana pengguna perlu melihat ringkasan dan kapan detail dibutuhkan.',
    },links:[{label:'Panduan RailTrack',url:'https://github.com/Gowys/RailTracking/tree/main/docs/user-guide/images'}],note:'Screenshot berasal dari panduan pengguna RailTrack. Data contoh di layar bukan data operasional KAI.',
  },
]

// Catatan arsip memiliki struktur STAR yang sama dengan studi kasus pilihan.
const record = (id, title, year, category, role, tools, intro, story, links=[], images=[], context='Proyek kuliah') => {
  const [situation,task,action,result]=story
  return {id,title,year,category,role,context,tools,images,intro,star:{situation,task,action,result},links,color:'#efebdf'}
}
const archive = [
  record('career','Gowys Career Agent',2026,'Web','Pengembang aplikasi',['Vue.js','FastAPI','Python'],
    'Kapan skor kecocokan kerja yang tinggi justru menyesatkan?',[
      'Sebuah lowongan bisa punya judul yang cocok dan deskripsi yang akrab, tetapi tetap gagal memenuhi syarat wajib. Ada persoalan kedua saat menyiapkan CV. Sebagian informasi profil hanya untuk catatan pribadi.',
      'Saya ingin memisahkan alasan sebuah pekerjaan terlihat menarik dari keputusan apakah syarat dasarnya terpenuhi. Saya juga perlu mengatur fakta mana yang boleh masuk ke CV.',
      'Saya membuat aturan kecocokan berbobot dan memeriksa syarat wajib secara terpisah. Dalam tes, profil tanpa SQL tetap bisa punya skor positif, tetapi rekomendasinya ditolak jika SQL wajib dan rentang gaji di bawah batas. Pembuat CV menyaring fakta berdasarkan verifikasi, izin penggunaan, dan tingkat kerahasiaan.',
      'Pengguna dapat melihat alasan skor dan syarat yang belum terpenuhi. CV hanya mengambil bagian profil yang lolos pemeriksaan. Drafnya tetap bisa ditinjau sebelum dipakai melamar.',
    ],[repo('gowys-career-agent'),repo('gowys-career-agent','Tes pencocokan','/blob/main/backend/tests/test_matching.py')],[],'Proyek mandiri'),
  record('parkir','Penerimaan parkir elektronik ITENAS',2025,'Riset','Penulis bersama',['TAM','SEM-PLS'],
    'Kalau mesin parkir terasa mudah dipakai, apakah orang akan terus menggunakannya?',[
      'Penggunaan terminal parkir elektronik di kampus bergantung pada cara pengguna menilai manfaat dan kemudahan sistem.',
      'Sebagai anggota tim peneliti, saya ikut mengkaji faktor yang berhubungan dengan penerimaan terminal tersebut menggunakan Technology Acceptance Model.',
      'Tim mengumpulkan jawaban dari 95 responden aktif. Analisis SEM-PLS menghubungkan persepsi kemudahan, manfaat, sikap, niat, dan penggunaan aktual. Pemisahan ini penting karena niat menggunakan belum tentu sama dengan perilaku.',
      'Penelitian menemukan kaitan antara persepsi kemudahan dengan manfaat dan sikap pengguna. Artikel tim terbit pada 16 April 2025 di JITTER volume 11 nomor 2. Saya juga pernah mempresentasikan penelitian ini di seminar FTI ITENAS.',
    ],[{label:'Baca artikel jurnal',url:'https://journal.widyatama.ac.id/index.php/jitter/article/view/2553'}],[],'Publikasi ilmiah'),
  record('fitlife','FitLife',2024,'Mobile','UI Designer & Mobile Developer',['Flutter','Dart','Jira','Bitbucket'],
    'Apa yang sebenarnya diukur ketika laporan menyebut 85% fungsi berhasil?',[
      'Aplikasi latihan di rumah perlu membantu pengguna memilih gerakan, mengikuti durasi, dan melihat progres. Masuk ke akun saja belum membuktikan seluruh rangkaian itu berfungsi.',
      'Saya ikut merancang dan membangun alur latihan di Flutter, termasuk kalkulator BMI, pengingat, dan panduan gerakan.',
      'Tim memecah fitur menjadi user story dan sprint di Jira. Saat pengujian, hasil yang diharapkan dibandingkan dengan perilaku aktual untuk tiap fungsi. Contohnya, halaman riwayat bisa terbuka, tetapi datanya belum diperbarui secara real-time.',
      'Laporan tim mencatat keberhasilan fungsi 85%. Angka ini mengukur hasil pengujian fitur. Foto profil, nama pengguna, dan pembaruan riwayat masih punya keterbatasan.',
    ],[{label:'Behance',url:'https://www.behance.net/gallery/238013997/FitLife-Simple-Home-Workout-App'}],gallery('mobile',[['fitlife-behance.png','Sampul proyek FitLife di Behance']])),
  record('zootix','Zootix',2024,'Mobile','UI Designer & Mobile Developer',['Flutter','Dart','Firebase'],
    'Membeli tiket kebun binatang dan menemukannya lagi setelah aplikasi ditutup.',[
      'Sebelum berkunjung, pengunjung perlu memeriksa jadwal dan harga. Setelah membeli, yang mereka cari justru tiket yang pernah dipesan.',
      'Saya ikut mendesain antarmuka, menyusun struktur data Firebase, dan mengerjakan logika aplikasi dalam tim praktikum.',
      'Kami memetakan hubungan pengguna dan transaksi dalam ERD. Autentikasi menjadi titik awal untuk mengaitkan pembelian dengan akun. Data tiket bisa dibaca dan diperbarui dari aplikasi, lalu diakses lagi dari riwayat.',
      'Prototipe Flutter mencakup autentikasi, pengelolaan data, dan riwayat pembelian tiket. Proyek ini membantu saya menghubungkan keputusan di layar dengan data yang harus tersedia saat pengguna kembali.',
    ],[{label:'Behance',url:'https://www.behance.net/gallery/238045511/Zootix-Zoo-Ticket-Booking-App'}],[]),
  record('swaradana','Swaradana Music Store',2024,'Web','Web Developer',['PHP','MySQL','Scribe'],
    'Dari isi keranjang sampai perubahan status pesanan dalam 83 langkah panduan.',[
      'Toko alat musik fiktif ini memiliki dua sisi. Pelanggan membeli barang dan admin mengatur produk serta status pesanan.',
      'Saya ikut mengembangkan sisi pelanggan dan server, serta mendokumentasikan alur penggunaan bersama tim.',
      'Saat checkout, pesanan dibuat dengan status belum dibayar. Pembayaran simulasi adalah langkah tersendiri. Di panduan kami, pembelian dipisahkan dari pekerjaan admin seperti menambah produk, mengubah gambar, dan memperbarui status pesanan.',
      'Tim menghasilkan aplikasi PHP dan panduan Scribe 47 halaman. Satu contoh hasil yang bisa dicek pembaca adalah pesan konfirmasi setelah admin mengubah status pesanan.',
    ],[repo('Swaradana')]),
  record('presensi','Pengujian presensi ITENAS',2024,'Analisis','Software QA · simulasi',['Jira','Agile','Test cases'],
    'Memilih satu tanggal semestinya menyaring tabel ke tanggal itu saja.',[
      'Di halaman jadwal, hasil pencarian yang keliru bisa terlihat seperti tabel normal. Masalahnya baru jelas setelah tanggal pada setiap baris dibandingkan dengan kueri.',
      'Dalam simulasi pengujian Agile, saya ikut menyusun user story dan melaporkan perilaku yang meleset dari harapan.',
      'Tim membuat epic, menyusun sprint, dan mendokumentasikan hasil di Jira. Contoh kasus pencarian membandingkan tanggal yang diketik dengan baris yang masih muncul. Kami juga mencatat menu yang menutupi konten di layar kecil dan tampilan mode gelap yang tidak konsisten.',
      'Laporan memisahkan masalah tata letak, tema, dan fungsi pencarian sehingga masing-masing bisa diuji ulang. Perbaikan sistem produksi berada di luar lingkup tugas.',
    ]),
  record('erp','Flash Coffee · ERP',2024,'Analisis','Analis proses & prototipe',['Odoo','ERP','Process mapping'],
    'Kapan bahan baku perlu dipesan ulang tanpa menambah stok yang berisiko kedaluwarsa?',[
      'Studi kasus ini membahas dua risiko yang berlawanan. Stok terlalu banyak berpotensi terbuang, sementara stok terlalu sedikit mengganggu penjualan.',
      'Saya ikut memetakan proses persediaan dan menyusun prototipe Odoo dalam tim kuliah.',
      'Kami menelusuri hubungan pembelian, penerimaan stok, pemakaian bahan, dan penjualan. Di proposal, proses itu dipetakan ke modul Inventory, Purchase, Manufacturing, dan Sales, beserta modul pendukung seperti CRM dan Accounting.',
      'Hasilnya proposal 38 halaman, prototipe modul, serta tahapan implementasi dan estimasi biaya. Dampak terhadap stok di gerai belum diukur.',
    ]),
  record('pokemon','Pokémon Sun & Moon',2024,'Data','Dashboard Designer',['Looker Studio','Data visualization'],
    'Tipe yang paling banyak anggotanya belum tentu punya serangan rata-rata tertinggi.',[
      'Dataset generasi tujuh memuat tipe dan atribut per Pokémon. Statistik jumlah dan kekuatan perlu dibaca dengan cara berbeda.',
      'Saya ikut membersihkan data dan menyusun dashboard agar pembaca bisa membandingkan distribusi tipe dan statistiknya.',
      'Kami memakai treemap untuk jumlah per tipe, lalu grafik kolom untuk membandingkan rata-rata Attack dan Defense. Scorecard merangkum ukuran lain. Indeks Pokédex dan ID baris dibedakan agar jumlah entri tidak disamakan begitu saja dengan jumlah spesies.',
      'Dashboard Looker Studio menghubungkan gambaran umum dengan detail atribut. Pembaca bisa membandingkan komposisi dan rata-rata tanpa menghitung ulang dari tabel mentah.',
    ]),
  record('padi','Estimasi produksi padi',2024,'Data','Data Analyst',['Python','Regresi linear','RMSE'],
    'Apakah luas panen memberi prediksi yang lebih baik daripada sekadar memakai nilai rata-rata?',[
      'Grafik luas panen dan produksi menunjukkan hubungan yang menarik. Untuk melihat kegunaannya sebagai prediktor, model perlu diuji pada data yang tidak dipakai saat pelatihan.',
      'Saya mengerjakan alur dari pemeriksaan data sampai evaluasi regresi linear.',
      'Saya meninjau korelasi dan pencilan dengan matriks korelasi, scatter plot, dan boxplot. Setelah membagi data latih dan uji, saya melatih model dengan luas panen sebagai prediktor dan menghitung RMSE untuk membandingkan prediksi dengan baseline rata-rata.',
      'Laporan menyertakan visualisasi prediksi dan pembanding galat. Dengan baseline, angka RMSE punya konteks. Model satu variabel ini belum memasukkan cuaca atau kondisi tanah.',
    ]),
  record('cobit','Tata kelola TI · COBIT 2019',2024,'Analisis','Analis & penulis laporan',['COBIT 2019','Kuesioner'],
    'Menelusuri hubungan antara risiko TI dan layanan keamanan di studi kasus BCA.',[
      'Tim perlu memilih fokus penilaian dari banyak proses yang tersedia di kerangka COBIT.',
      'Saya ikut menganalisis dan menyusun laporan akademik tentang manajemen risiko dan layanan keamanan.',
      'Kami membahas sebelas faktor desain, memilih APO12 dan DSS05, lalu mengolah kuesioner menjadi penilaian per proses. Rekomendasi dihubungkan kembali ke proses yang dinilai supaya pembaca bisa melacak alasan di balik usulan.',
      'Laporan akhir memuat tabel penilaian dan rekomendasi. Temuannya terbatas pada studi kuliah dan tidak mewakili audit resmi atau kondisi bank saat ini.',
    ]),
  record('modul','Modul interaktif IPA & IPS',2024,'Riset','Anggota riset & dokumentasi',['MDLC','Multimedia'],
    'Dari rancangan materi sekolah dasar sampai dokumentasi kegiatan di lapangan.',[
      'Materi IPA dan IPS perlu disusun agar anak dapat mengikuti alur belajar melalui media interaktif.',
      'Saya ikut dalam riset serta publikasi dan dokumentasi saat tim melakukan kegiatan pengabdian masyarakat.',
      'Tim memakai Multimedia Development Life Cycle untuk mengembangkan modul. Saat pelaksanaan, saya membantu merekam kegiatan dan menyusun bahan publikasi, sehingga cara modul digunakan dapat dijelaskan kembali kepada orang yang tidak hadir.',
      'Modul digunakan dalam program pengabdian masyarakat. Dokumentasi mencatat pelaksanaannya. Kami tidak menyimpulkan kenaikan nilai belajar dari dokumentasi kegiatan saja.',
    ],[],[],'Pengabdian masyarakat'),
  record('telkom','Perencanaan pelacakan kendaraan',2023,'Analisis','Kontributor perencanaan',['WBS','Jalur kritis','Kriteria penerimaan'],
    'Bagaimana menerjemahkan permintaan “tracking lebih akurat” menjadi pekerjaan yang bisa diperiksa?',[
      'Studi kasus Telkom membahas peningkatan aplikasi pelacakan kendaraan. Permintaan awal mencakup posisi GPS, antarmuka, dan integrasi sistem.',
      'Sesuai catatan revisi kelompok, bagian saya mencakup ruang lingkup, kriteria penerimaan, hasil yang diserahkan, WBS, jadwal, dan jalur kritis.',
      'Saya ikut memecah kebutuhan ke paket kerja lalu mengurutkan ketergantungannya. Contohnya, integrasi dan uji fungsional perlu ditempatkan setelah komponen yang akan diuji tersedia. Diagram jaringan membantu memeriksa pekerjaan yang menahan tahapan berikutnya.',
      'Dokumen tim memuat enam fase dalam rencana 180 hari. Durasi dan biaya di dalamnya adalah estimasi simulasi perkuliahan.',
    ]),
  record('pan','Proses produksi tekstil',2023,'Analisis','Analis proses bisnis',['Swimlane','5 Whys','Fishbone'],
    'Menelusuri kenapa cacat produk bisa lolos dari pemeriksaan kualitas.',[
      'Dalam studi kasus Pan Brothers, tim membahas penurunan kualitas produk. Gejala di ujung produksi belum memberi tahu di tahap mana masalah bermula.',
      'Saya ikut memetakan aktivitas dan menyusun analisis penyebab yang mungkin.',
      'Kami memisahkan alur pekerjaan dan penanggung jawab memakai swimlane. Dari sana kami menelusuri kontrol kualitas dengan 5 Whys, lalu mengelompokkan dugaan penyebab dalam fishbone, termasuk pelatihan pekerja dan konsistensi pemeriksaan.',
      'Tim mengusulkan pelatihan dan evaluasi rutin pada proses pemeriksaan. Usulan ini belum diuji di perusahaan.',
    ]),
  record('laundry','Aplikasi laundry desktop',2023,'Aplikasi','Java Developer',['Java','OOP','JTable'],
    'Apa saja yang perlu dilakukan petugas sebelum mencetak struk laundry?',[
      'Data pelanggan, transaksi, dan layanan disimpan di bagian berbeda. Petugas perlu memilih pelanggan yang tepat sebelum mencatat transaksi.',
      'Saya mengerjakan antarmuka transaksi dan pencatatan aktivitas pada proyek Java kelompok.',
      'Saya menggunakan JTable untuk menampilkan hasil pencarian. Pengguna dapat memilih data, mengisi transaksi, menyimpan perubahan dan melihat struk. Tim menghubungkan alur itu dengan login dan pengelolaan layanan, lalu melakukan pengujian sebelum pengumpulan.',
      'Aplikasi desktop mendemonstrasikan alur dari pencarian pelanggan sampai struk, dengan fungsi pengelolaan data yang terpisah untuk admin.',
    ]),
  record('db','Basis data laundry & pelatihan',2023,'Data','Perancang basis data',['SQL','ERD','MySQL'],
    'Kenapa satu transaksi laundry perlu lebih dari satu baris data?',[
      'Satu pelanggan bisa membuat beberapa pesanan. Setiap pesanan bisa memuat beberapa layanan, tetapi informasi pelanggan tidak perlu ditulis berulang kali.',
      'Saya memodelkan hubungan pelanggan, pegawai, pesanan, dan detail pesanan. Studi kedua membahas kelas, instruktur, dan peserta pelatihan Hudson Engineering.',
      'Saya menyusun ERD Chen dan Crow’s Foot, kemudian memetakan relasinya menjadi tabel. Pemisahan pesanan dan detailnya memudahkan perhitungan total tanpa menduplikasi data transaksi utama.',
      'Model relasional dapat dipakai untuk menelusuri riwayat pelanggan dan membandingkan beban pegawai. Di studi pelatihan, latihan JOIN menghubungkan data kelas dengan peserta dan instruktur.',
    ]),
  record('tiket','Redesign Tiket.com',2022,'Desain','UI Designer & UX Researcher',['Figma','Wireframe','Usability testing'],
    'Informasi mana yang perlu muncul sebelum orang menekan tombol bayar?',[
      'Dalam tugas Interaksi Manusia dan Komputer, kami mengkaji alur pemesanan tiket di ponsel dari pencarian hingga e-ticket.',
      'Saya ikut merancang ulang navigasi dan hierarki tombol, lalu mengumpulkan masukan lewat prototipe.',
      'Tim membandingkan kompetitor, mengelompokkan temuan, menyusun persona, dan mengeksplorasi sketsa Crazy 8. Saya membuat 32 wireframe dan menguji prototipe dengan empat teman sekelas untuk melihat bagian pemesanan yang masih membingungkan.',
      'Kami memperbaiki alur dan membandingkan layar awal dengan rancangan baru, termasuk detail pemesanan dan pembayaran. Empat partisipan ini memberi masukan awal untuk iterasi.',
    ]),
  record('pujasera','Pujasera layar sentuh',2022,'Analisis','System Analyst',['Use case','Diagram aktivitas','UI/UX'],
    'Kenapa ada pemutar musik di layar pesan makanan?',[
      'Studi Pujasera berangkat dari layar yang terlalu ramai. Fitur musik dan video tampil bersama pilihan makanan, padahal pembeli sedang menentukan pesanan.',
      'Saya ikut merumuskan kebutuhan pembeli dan admin serta memetakan langkah yang relevan bagi masing-masing pihak.',
      'Kami memisahkan aktivitas mengelola menu dari aktivitas membeli. Di sisi pembeli, rancangan berfokus pada memilih menu, mengubah atau membatalkan pesanan, meninjau struk, dan memilih tunai atau QRIS.',
      'Presentasi tim menghubungkan kebutuhan fungsional dan diagram dengan rancangan layar pesanan dan pembayaran. Prototipe ini menunjukkan bagian apa yang bisa dihilangkan dari layar utama.',
    ]),
]


// Konsep awal tetap diberi konteks agar tidak terbaca sebagai aplikasi yang sudah rilis.
const concepts = [
  record('beubeursih','Beubeursih',null,'Desain','Desainer UI/UX',['UI/UX','Prototype'],
    'Memilih laundry terdekat sambil mempertimbangkan harga dan layanan jemput.',[
      'Lokasi laundry paling dekat belum tentu cocok kalau pengguna sedang tidak bisa keluar rumah. Ada keputusan lain setelah melihat jarak, yaitu apakah pesanan bisa dijemput.',
      'Saya mengeksplorasi konsep aplikasi seluler untuk mencari laundry, melihat harga, dan memesan antar jemput.',
      'Alur konsepnya dimulai dari pencarian layanan di sekitar pengguna, dilanjutkan dengan memeriksa harga dan membuat pesanan. Penjemputan menjadi bagian dari proses pemesanan sehingga pengguna dapat merencanakan bagaimana pakaiannya sampai ke laundry.',
      'Hasilnya berupa prototipe. Kalau diteruskan, hal pertama yang ingin saya cek adalah apakah orang bisa membedakan harga cuci dan ongkos jemput sebelum memesan.',
    ],[{label:'Behance',url:'https://www.behance.net/gallery/238061137/Beubeursih-Online-Laundry-Service-App'}],[],'Konsep aplikasi'),
  record('egaopop','EgaoPop',null,'Desain','Desainer UI/UX',['UI/UX','Web design'],
    'Mencari keseimbangan antara karakter merek dan keterbacaan katalog merchandise anime.',[
      'Barang koleksi biasanya sudah penuh warna dan detail. Kalau semua elemen halaman sama ramainya, calon pembeli harus bekerja ekstra untuk membandingkan produk.',
      'Saya mengeksplorasi konsep website untuk merek kecil yang menjual merchandise anime.',
      'Fokus desainnya ada pada cara memperkenalkan merek dan memberi ruang bagi produk. Salah satu pertanyaan yang menurut saya penting adalah apakah pengunjung masih bisa memindai nama dan jenis barang ketika gambar produknya sangat beragam.',
      'Keluaran proyek ini berupa konsep visual website. Pengujian yang ingin saya lakukan berikutnya adalah meminta pengunjung mencari satu jenis merchandise dan mengamati bagian yang mereka lihat lebih dulu.',
    ],[{label:'Behance',url:'https://www.behance.net/gallery/238129619/Egao-Pop-Cute-Anime-Merchandise-Website'}],[],'Konsep website'),
]

export const projects = [...featured, ...studies, ...archive, ...concepts]
  .sort((a,b)=>(b.year || 0)-(a.year || 0))
export const highlights = featured


export const references = {
  fitlife:'Laporan tim FitLife · tabel pengujian, hlm. 25–28',
  garmentiyus:'Laporan ISB-310 · pembagian tugas tim, hlm. 7',
  forkaqy:'Panduan pengguna Forkaqy v1.0 · Agustus 2025, hlm. 3–15',
  swaradana:'Panduan pengguna Swaradana · langkah 1–83, hlm. 1–47',
  presensi:'Simulasi Jira untuk Presensi ITENAS · slide 8–15',
  erp:'Proposal pengembangan ERP · perancangan dan prototipe, hlm. 12–37',
  pokemon:'Visualisasi Pokémon Sun & Moon · implementasi dashboard, hlm. 8–13',
  padi:'Laporan Data Mining · pengujian dan RMSE, hlm. 19–26',
  cobit:'Laporan ISB-304 · hasil analisis, hlm. 72–74',
  telkom:'Project Management Plan · log revisi, hlm. 2–3, dan jadwal, hlm. 9–14',
  pan:'Laporan Manajemen Proses Bisnis · analisis penyebab dan usulan, hlm. 10–13',
  laundry:'Presentasi Software Laundry · tugas admin dan pelanggan, slide 5–7',
  db:'Infografis basis data laundry · diagram Chen dan Crow’s Foot',
  tiket:'Presentasi HCI · analisis dan prototipe pemesanan, slide 4–25',
  pujasera:'Presentasi analisis dan desain Pujasera · kebutuhan dan desain, slide 2–19',
}
