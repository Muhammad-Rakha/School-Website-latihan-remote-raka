# Checklist Uji Coba — Panel Admin & Database MySQL

Karena akses jaringan di sandbox saya mati sepanjang sesi ini, semua kode di
bawah ini ditulis dan ditinjau manual, tapi **belum pernah benar-benar
dijalankan**. Ikuti langkah berikut untuk memverifikasi di komputer Anda —
urutannya sengaja dari yang paling mendasar dulu, supaya begitu ada masalah,
penyebabnya cepat ketahuan.

## 1. Instalasi & build dasar

```bash
npm install
npx tsc --noEmit
```

Jika `tsc` melempar error, itu tempat pertama untuk diperbaiki sebelum
lanjut — kirimkan pesan errornya ke saya kalau ada.

## 2. Siapkan MySQL

```bash
cp .env.example .env.local
# edit .env.local, isi kredensial MySQL Anda
```

Pastikan server MySQL menyala dan `DB_NAME` di `.env.local` sudah ada
(atau biarkan aplikasi yang membuat tabel otomatis saat pertama diakses).

## 3. Jalankan dev server

```bash
npm run dev
```

Buka `http://localhost:3000` — cek:
- [ ] Halaman utama tampil normal (Hero, About, dst.)
- [ ] Modal poster otomatis muncul (kunjungan pertama)
- [ ] Berita, Prestasi, Ekstrakurikuler, Galeri tampil terisi data contoh
- [ ] Navbar: semua item dropdown (Tentang, Profil, Akademik, Kesiswaan)
      mengarah ke halaman yang benar-benar ada, bukan link mati

## 4. Cek database benar-benar terisi

Setelah homepage dimuat sekali, cek di MySQL:

```sql
SHOW TABLES;
SELECT COUNT(*) FROM news;
SELECT COUNT(*) FROM posters;
```

Harus muncul 6 tabel, masing-masing terisi dari data contoh.

## 5. Uji panel admin

- [ ] Buka `http://localhost:3000/admin` → harus redirect ke `/admin/login`
      (belum login)
- [ ] **Pastikan tidak ada tombol/link menuju `/admin` di halaman publik
      manapun** (navbar, footer, homepage) — ini permintaan Anda sebelumnya
- [ ] Login dengan `admin` / `sedati123` → harus masuk ke dashboard
- [ ] Dashboard menampilkan jumlah data yang benar untuk keenam kategori
- [ ] Untuk **Berita**: tambah satu artikel baru → cek muncul di
      `/admin/news`, lalu cek juga muncul di homepage dan `/news`
- [ ] Edit artikel yang baru dibuat → cek perubahan tersimpan
- [ ] Hapus artikel tersebut → cek hilang dari admin maupun situs publik
- [ ] Ulangi pola tambah/edit/hapus singkat untuk **Poster**,
      **Pengumuman**, **Prestasi**, **Ekstrakurikuler**, **Galeri**
- [ ] Klik "Keluar" (logout) → harus kembali ke halaman login, dan
      mengakses `/admin` lagi harus redirect ke login

## 6. Uji poster 3D dengan data admin

- [ ] Tambah poster baru lewat admin, lalu buka modal poster di homepage
      (tombol "Poster" di navbar) → poster baru harus ikut muncul di
      carousel 3D
- [ ] Hapus semua poster lewat admin (uji kasus ekstrem) → modal seharusnya
      tidak crash; navigasi/autoplay berhenti dengan aman (ini sudah
      diperbaiki secara manual, tapi tolong dikonfirmasi)

## 7. Build produksi

```bash
npm run build
npm run start
```

Pastikan build sukses tanpa error, lalu ulangi beberapa cek di atas pada
build produksi.

---

Kalau ada langkah yang gagal, kirimkan pesan errornya (dari terminal atau
console browser) — akan lebih cepat diperbaiki dengan info itu dibanding
saya menebak-nebak tanpa bisa menjalankan kode sendiri.
