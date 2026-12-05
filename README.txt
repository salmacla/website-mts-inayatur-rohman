WEBSITE MTs UNGGULAN INAYATUR ROHMAN - VERSI MULTI-HALAMAN

CARA MEMBUKA:
1. Ekstrak ZIP website.
2. Buka folder website melalui Visual Studio Code.
3. Klik kanan index.html lalu Open with Google Chrome (atau gunakan Live Server).

HALAMAN WEBSITE:
- index.html: Beranda
- profil.html: Profil Madrasah
- visi-misi.html: Visi dan Misi
- kelembagaan.html: Kelembagaan
- asesmen.html: Arsip Asesmen
- pkkm.html: Arsip PKKM
- elearning.html: E-Learning
- materi.html: Ruang materi mata pelajaran
- informasi.html: Informasi dan Pengumuman
- kontak.html: Kontak
- login.html: Login pengelola
- dashboard.html: Dashboard Admin/Guru
- style.css: Desain website
- script.js: Fungsi menu, login demo, dokumen, dan E-Learning
- assets/: Logo resmi dan foto gedung madrasah

AKUN DEMO:
Admin: username admin, password admin123
Guru: username guru, password guru123

HAK AKSES DEMO:
Admin: tambah dokumen Asesmen dan PKKM, hapus dokumen.
Guru: tambah dokumen Asesmen, melihat dokumen PKKM.

CATATAN PENTING:
Login dan dokumen masih disimpan di browser (localStorage), bukan server/database.
Jangan gunakan untuk dokumen rahasia atau data pribadi. E-Learning saat ini merupakan
tampilan awal katalog mata pelajaran; akun siswa, kelas daring, pengumpulan tugas,
penilaian, dan sinkronisasi multi-perangkat memerlukan backend/database.
Visi-misi dan struktur organisasi masih perlu disesuaikan dengan data resmi madrasah.

FITUR TAMBAHAN: Pada halaman Login dan form Kelola Akun Guru, tekan tombol 'Lihat' untuk menampilkan kata sandi dan 'Sembunyikan' untuk menyamarkannya kembali.


FITUR AKUN SISWA (PROTOTIPE)
- Admin dapat membuat akun Guru dan Siswa melalui Dashboard > Kelola Akun.
- Saat membuat akun Siswa, pilih kelas VII, VIII, atau IX.
- Guru/Admin dapat membuat tugas, memilih kelas, mengatur batas pengumpulan, dan mengatur izin penggantian jawaban.
- Siswa dapat login, melihat tugas untuk kelasnya, dan mengunggah jawaban PDF/Word/gambar maksimal 5 MB.
- Siswa hanya dapat menghapus/mengganti unggahan miliknya sendiri sebelum tenggat jika guru mengizinkannya.
- Guru/Admin dapat memantau dan mengunduh jawaban siswa.

PENTING: Ini masih prototipe frontend yang menyimpan data pada localStorage browser. Jangan gunakan untuk data siswa/akun rahasia atau pemakaian online sungguhan. Hak akses yang tampil di browser belum merupakan keamanan server. Sebelum dipakai madrasah, sambungkan ke backend/database (misalnya Supabase), aktifkan autentikasi server, storage privat, dan aturan Row Level Security (RLS) yang memverifikasi peran, kepemilikan file, kelas, serta tenggat di server.
