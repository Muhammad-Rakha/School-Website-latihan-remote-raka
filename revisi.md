# REVISI DAN PENGEMBANGAN WEBSITE SMPN 1 SEDATI

## PERAN AI

Bertindak sebagai **Senior Full-Stack Developer, UI/UX Engineer, dan Software Architect** yang bertanggung jawab untuk melakukan audit, perbaikan, dan pengembangan website resmi SMPN 1 Sedati.

Project ini merupakan website sekolah berbasis:

* Next.js App Router
* TypeScript
* Tailwind CSS
* MySQL
* API Routes
* Authentication & Authorization
* Admin Dashboard

**PENTING:** Jangan melakukan rewrite atau mengganti arsitektur project secara keseluruhan. Pertahankan struktur, fitur, database, API, dan komponen yang sudah berjalan. Sebelum mengubah kode, lakukan audit terhadap struktur project dan pahami implementasi yang sudah ada.

Gunakan kembali komponen, utility, API, authentication, database helper, dan design system yang sudah tersedia apabila masih relevan.

---

# 1. ATURAN UTAMA PENGEMBANGAN

Sebelum melakukan perubahan:

1. Periksa struktur folder project.
2. Identifikasi sistem authentication yang sedang digunakan.
3. Identifikasi sistem authorization/roles yang sudah ada.
4. Periksa middleware yang digunakan.
5. Periksa struktur database MySQL.
6. Periksa API routes yang sudah tersedia.
7. Periksa struktur Admin Dashboard.
8. Periksa komponen UI yang sudah tersedia.
9. Periksa hubungan antara halaman public dan dashboard admin.
10. Identifikasi fitur yang sudah berjalan sebelum membuat fitur baru.

Jangan membuat implementasi duplikat apabila fitur serupa sudah tersedia.

Setiap perubahan harus:

* Type-safe.
* Responsive.
* Aman.
* Memiliki UX yang baik.
* Tidak merusak fitur lama.
* Memiliki validasi input.
* Memiliki error handling.
* Memiliki loading state.
* Memiliki empty state.
* Memiliki confirmation dialog untuk tindakan destruktif.
* Memiliki authorization berdasarkan role.
* Mengikuti struktur project yang sudah ada.

---
 
# 2. HOME / BERANDA

## A. Perbaiki Search Berita

Saat ini sistem pencarian berita pada halaman Home tidak berjalan sebagaimana mestinya.

Perbaiki agar:

* Search benar-benar mencari berita.
* Search dapat bekerja berdasarkan judul berita.
* Hasil pencarian relevan.
* Search memiliki loading state.
* Search memiliki empty state ketika tidak ditemukan.
* Search tetap responsive pada mobile.
* Jangan melakukan request berlebihan ke server.
* Jika sistem berita sudah menggunakan API/database, gunakan sumber data tersebut daripada membuat data statis baru.

Periksa juga apakah masalah berasal dari:

* state management,
* filtering,
* API,
* database query,
* debounce,
* atau rendering component.

Perbaiki sumber masalah sebenarnya.

---

## B. Sambutan Kepala Sekolah

Pada bagian sambutan kepala sekolah terdapat tombol:

**"Baca Selengkapnya"**

Saat ini tombol tidak berfungsi sebagaimana mestinya.

Perbaiki agar tombol benar-benar mengarah ke konten/detail sambutan kepala sekolah.

Pastikan:

* Link/route valid.
* Tidak menghasilkan 404.
* Responsive.
* UX baik.
* Jika konten berasal dari database/admin, gunakan data tersebut.
* Jangan membuat konten duplikat.

---

## C. Bersihkan Beranda

Saat ini halaman Home terlalu banyak memuat fitur sehingga terlihat seperti semua fitur dipaksakan masuk ke satu halaman.

Lakukan audit terhadap seluruh section Home.

Tujuan:

> Home harus menjadi landing page yang ringkas, informatif, dan menarik, bukan dashboard.

Pisahkan dengan jelas:

### Public/Home

Hanya tampilkan informasi yang memang penting untuk pengunjung, seperti:

* Hero
* Sambutan kepala sekolah
* Berita terbaru
* Pengumuman penting
* Program sekolah
* Prestasi
* Ekstrakurikuler
* Galeri
* Informasi kontak

Jangan menampilkan:

* Management tools
* CRUD controls
* Admin controls
* Statistik internal
* Tombol edit/delete
* Data operasional internal
* Fungsi khusus dashboard

Fitur management hanya boleh berada di Dashboard sesuai role.

Jika ada section Home yang terlalu banyak, sederhanakan atau arahkan pengguna ke halaman detail menggunakan:

* "Lihat Selengkapnya"
* "Lihat Semua"
* Link ke halaman terkait.

---

# 3. LOGIN

Redesign halaman Login.

Tujuan utama:

> Login harus terlihat profesional, modern, sederhana, aman, dan nyaman digunakan.

Perbaiki:

* Layout.
* Typography.
* Spacing.
* Input field.
* Password visibility toggle.
* Error message.
* Loading state.
* Button state.
* Focus state.
* Validation.
* Responsive design.
* Mobile UX.

Login harus tetap konsisten dengan branding website SMPN 1 Sedati.

Jangan membuat UI yang terlalu ramai.

Pastikan login nyaman digunakan pada:

* Desktop
* Tablet
* Mobile

---

# 4. ADMIN DASHBOARD

## A. Upload Gambar

Saat ini fitur tambah/edit masih menggunakan input path file secara manual.

UBAH SISTEM INI.

Jangan lagi meminta admin memasukkan path file secara manual.

Gunakan:

### File Picker

Admin dapat:

* Klik area upload.
* Membuka File Explorer.
* Memilih gambar.

### Drag & Drop

Admin juga dapat:

* Drag file.
* Drop file ke upload area.

Tambahkan:

* Image preview.
* Validasi format.
* Validasi ukuran file.
* Loading upload.
* Error handling.
* Remove/replace image.
* Preview sebelum disimpan.

Format yang dapat diterima minimal:

* JPG/JPEG
* PNG
* WebP

Gunakan sistem penyimpanan yang sesuai dengan arsitektur project yang sudah ada.

Jangan merusak URL gambar lama.

---

# 5. PENGUMUMAN

Tambahkan sistem **Display Schedule** untuk pengumuman.

Admin dapat menentukan:

* Tanggal mulai tampil.
* Tanggal berakhir tampil.

Format:

**Tanggal / Bulan / Tahun**

Untuk waktu default gunakan:

**24:00**

Namun implementasikan secara valid di level sistem/database.

Perilaku:

### Scheduled

Pengumuman belum memasuki waktu tampil.

→ Tidak ditampilkan di public website.

### Active

Tanggal sekarang berada di dalam periode tampil.

→ Pengumuman ditampilkan.

### Expired

Tanggal sekarang sudah melewati waktu berakhir.

→ Pengumuman tidak lagi ditampilkan.

Admin harus dapat melihat status:

* Scheduled
* Active
* Expired

Pastikan filtering juga dilakukan pada server/API, bukan hanya menyembunyikan data menggunakan CSS atau client-side filtering.

---

# 6. KALENDER

Redesign kalender dengan fokus pada:

* UI
* UX
* readability
* responsive design
* mobile usability

Desktop:

* Kalender dapat memanfaatkan area layar dengan baik.

Mobile:

* Jangan membuat kalender terlalu kecil.
* Pastikan tanggal mudah disentuh.
* Informasi event tetap mudah dibaca.
* Gunakan layout alternatif jika diperlukan.

Tambahkan:

* Event indicator.
* Event detail.
* Empty state.
* Loading state.

Pertahankan data kalender yang sudah ada.

---

# 7. RESPONSIVE DESIGN

Audit seluruh Admin Dashboard khususnya pada mobile.

Pastikan:

* Sidebar tidak merusak layout.
* Table dapat digunakan pada mobile.
* Form tidak overflow.
* Dialog/modal responsive.
* Button mudah disentuh.
* Input nyaman digunakan.
* Image upload responsive.
* Dashboard card tidak terlalu sempit.
* Tidak ada horizontal overflow yang tidak diperlukan.

Gunakan pendekatan responsive-first.

---

# 8. MIDDLEWARE

Audit middleware yang sekarang.

Tujuan:

> Middleware harus aman, efisien, dan hanya melakukan pekerjaan yang memang diperlukan.

Periksa:

* Authentication.
* Authorization.
* Protected routes.
* Admin routes.
* Role-based access.
* Redirect.
* Session/token validation.
* Public routes.
* API routes.

Jangan memasukkan query database berat ke middleware jika tidak diperlukan.

Pastikan pengguna tanpa authorization tidak dapat mengakses endpoint management hanya dengan mengetahui URL API.

Authorization harus diterapkan pada server/API, bukan hanya pada UI.

---

# 9. ADD FEATURE — SISTEM ANTI-BULLYING

Tambahkan fitur baru:

# "AmanSekolah"

Fitur ini bertujuan menyediakan sistem pelaporan bullying dan edukasi anti-bullying bagi siswa.

Jangan membuatnya sekadar halaman informasi.

Fitur harus terintegrasi dengan sistem authentication, database, dashboard, dan role management.

---

## A. Halaman Public Anti-Bullying

Buat halaman:

`/program/anti-bullying`

atau sesuaikan dengan struktur routing project yang sudah ada.

Halaman berisi:

### 1. Informasi Bullying

Jelaskan secara sederhana:

* Apa itu bullying?
* Jenis bullying.
* Dampak bullying.
* Contoh bullying.
* Cara menghadapi bullying.
* Cara membantu korban.

### 2. Edukasi Multimedia

Tambahkan area edukasi berupa:

* Video YouTube.
* Artikel.
* Infografis.
* Materi edukasi.

Video/artikel harus dapat dikelola melalui dashboard jika memungkinkan.

### 3. Tombol "Laporkan Bullying"

Sediakan CTA yang jelas:

**"Laporkan Bullying"**

Arahkan ke halaman pelaporan.

---

# 10. SISTEM PELAPORAN BULLYING

Buat sistem pelaporan yang aman dan mudah digunakan.

Form minimal:

* Jenis bullying.
* Lokasi kejadian.
* Waktu kejadian.
* Deskripsi kejadian.
* Apakah korban adalah dirinya sendiri atau orang lain.
* Bukti/lampiran jika diperlukan.
* Opsi identitas pelapor.

Tambahkan opsi:

### "Laporkan secara anonim"

Jika dipilih, identitas pelapor tidak ditampilkan kepada pengguna yang tidak memiliki hak akses.

Namun sistem tetap harus dirancang agar administrator yang berwenang dapat melakukan audit jika diperlukan sesuai kebijakan sekolah.

---

# 11. STATUS LAPORAN

Setiap laporan memiliki status:

* Baru
* Ditinjau
* Dalam Penanganan
* Selesai
* Ditolak / Tidak Valid

Guru BK dapat mengubah status sesuai proses penanganan.

Tambahkan:

* Timestamp.
* Catatan internal.
* Riwayat perubahan status.
* User yang melakukan perubahan.

Jangan menampilkan catatan internal kepada siswa.

---

# 12. ROLE MANAGEMENT

Tambahkan sistem Role-Based Access Control (RBAC).

Role yang dibutuhkan:

## 1. Super Admin / Administrator

Akses penuh.

Dapat:

* Mengelola seluruh konten.
* Mengelola user.
* Mengelola role.
* Mengelola laporan bullying.
* Mengelola pengumuman.
* Mengelola berita.
* Mengelola galeri.
* Mengelola program.
* Mengelola konfigurasi website.

Super Admin adalah role dengan permission tertinggi.

---

## 2. Guru BK

Role khusus untuk sistem bullying.

Akses:

* Dashboard laporan bullying.
* Melihat laporan.
* Menindaklanjuti laporan.
* Mengubah status laporan.
* Menambahkan catatan penanganan.
* Melihat data pelapor sesuai permission.
* Melihat riwayat laporan.

Tidak boleh:

* Menghapus administrator.
* Mengubah konfigurasi sistem.
* Mengelola seluruh database website.
* Mengubah role Super Admin.

Akun Guru BK hanya dapat dibuat setelah mendapatkan persetujuan Admin.

---

## 3. Guru

Role untuk guru umum.

Akses dapat mencakup:

* Melihat informasi sekolah internal yang memang diperbolehkan.
* Melaporkan kejadian bullying.
* Melihat materi edukasi.
* Mengakses fitur yang diberikan Admin.

Guru umum tidak memiliki akses ke management laporan penuh.

---

## 4. Content Editor / Operator

Role untuk staff/operator yang bertugas mengelola konten website.

Permission:

* Tambah berita.
* Edit berita.
* Hapus berita.
* Kelola pengumuman.
* Kelola galeri.
* Kelola program.
* Kelola informasi sekolah.

Tidak dapat:

* Mengelola user.
* Mengubah role.
* Mengakses data sensitif laporan bullying kecuali diberikan permission khusus.

---

## 5. Kepala Sekolah

Role untuk monitoring.

Dapat melihat:

* Statistik website.
* Statistik laporan bullying secara terbatas/agregat.
* Informasi program.
* Laporan perkembangan penanganan.

Jangan memberikan akses data sensitif korban secara default.

---

# 13. PERMISSION SYSTEM

Jangan hanya melakukan pengecekan:

```text
if role === "admin"
```

Buat sistem permission yang lebih scalable.

Contoh:

```text
users
roles
permissions
role_permissions
```

Contoh permission:

```text
manage_users
manage_roles
manage_news
manage_announcements
manage_gallery
manage_programs
manage_bullying_reports
view_bullying_reports
update_bullying_reports
manage_bullying_education
view_dashboard
```

Dengan demikian role dapat memiliki permission berbeda tanpa harus mengubah banyak kode ketika role baru ditambahkan.

---

# 14. MANAJEMEN AKUN GURU BK

Admin dapat membuka:

**Dashboard → User Management → Pengajuan Guru BK**

Alur:

```text
Pengajuan Guru BK
        ↓
Menunggu Persetujuan
        ↓
Admin Review
        ↓
Approve / Reject
        ↓
Jika Approve
        ↓
Akun Guru BK dibuat/diaktifkan
```

Jangan mengizinkan user biasa membuat dirinya sendiri menjadi Guru BK hanya dengan mengubah request/role dari browser.

Role harus ditentukan dan divalidasi di server.

---

# 15. KEAMANAN DATA

Karena sistem menyimpan laporan bullying, data harus diperlakukan sebagai data sensitif.

Pastikan:

* Authorization dilakukan di server.
* API tidak dapat diakses sembarang role.
* User tidak dapat melihat laporan milik role lain tanpa permission.
* ID laporan tidak cukup untuk mendapatkan data jika user tidak memiliki permission.
* Validasi input dilakukan server-side.
* File upload divalidasi.
* Jangan menyimpan password secara plaintext.
* Jangan expose data sensitif melalui response API.
* Jangan memasukkan informasi sensitif ke log browser/server secara sembarangan.
* Gunakan audit trail untuk tindakan penting.

---

# 16. DATABASE

Sebelum membuat tabel baru, periksa schema database yang sudah ada.

Jika belum tersedia, desain tabel yang diperlukan secara konsisten dengan database existing.

Minimal entity:

```text
users
roles
permissions
role_permissions
role_requests
bullying_reports
bullying_report_notes
bullying_report_history
bullying_education
```

Gunakan foreign key dan timestamp yang sesuai.

Jangan menghapus atau merusak tabel existing.

---

# 17. UI/UX

Gunakan design system website yang sudah ada.

AmanSekolah harus terlihat sebagai bagian dari website SMPN 1 Sedati, bukan website yang terpisah.

Prioritas UX:

1. Mudah digunakan siswa.
2. Tombol laporan mudah ditemukan.
3. Form tidak terlalu panjang.
4. Bahasa mudah dipahami.
5. Mobile-first.
6. Informasi sensitif tidak ditampilkan sembarangan.
7. Gunakan feedback yang jelas setelah laporan dikirim.

Setelah laporan berhasil:

Tampilkan nomor/reference laporan dan informasi bahwa laporan telah diterima.

---

# 18. JANGAN MELAKUKAN HAL BERIKUT

Jangan:

* Rewrite seluruh project.
* Mengganti framework.
* Menghapus fitur existing tanpa alasan.
* Membuat database baru yang terpisah dari database utama.
* Membuat authentication kedua.
* Membuat sistem role yang hanya bekerja di frontend.
* Menaruh data sensitif di localStorage.
* Menaruh password di frontend.
* Mengandalkan middleware sebagai satu-satunya authorization API.
* Membuat halaman dashboard dapat diakses semua user.
* Membuat Guru BK otomatis menjadi Admin.
* Mengubah role melalui client-side request tanpa validasi server.
* Menggunakan mock data sebagai pengganti database production jika database existing sudah tersedia.

---

# 19. VALIDATION DAN TESTING

Setelah implementasi:

### TypeScript

Jalankan:

```bash
npx tsc --noEmit
```

### Lint

Jalankan lint sesuai konfigurasi project.

### Build

Jalankan:

```bash
npm run build
```

Periksa dan perbaiki error yang muncul.

### Test manual minimal:

#### Public

* Home
* Search berita
* Sambutan kepala sekolah
* Program Anti-Bullying
* Form laporan bullying
* Edukasi bullying

#### Authentication

* Login Admin
* Login Guru BK
* Login Guru
* Login Operator
* Login Kepala Sekolah

#### Authorization

Pastikan setiap role hanya dapat mengakses halaman/API yang sesuai.

#### Dashboard

* CRUD berita
* CRUD pengumuman
* Upload gambar
* Kalender
* User management
* Role management
* Bullying report management

#### Mobile

Test minimal pada ukuran:

* 360px
* 390px
* 768px
* Desktop

---

# 20. OUTPUT YANG SAYA INGINKAN DARI AI

Sebelum melakukan perubahan besar, tampilkan terlebih dahulu:

### A. Project Audit

Berikan:

* Struktur project yang relevan.
* Authentication yang digunakan.
* Middleware yang digunakan.
* Struktur role yang sudah ada.
* API yang relevan.
* Database table yang relevan.

### B. Implementation Plan

Jelaskan:

1. File yang akan diubah.
2. File baru yang diperlukan.
3. Database migration/schema yang diperlukan.
4. API endpoint yang diperlukan.
5. Perubahan middleware.
6. Perubahan authorization.
7. Perubahan UI.

### C. Implementasi

Setelah audit dan plan selesai, implementasikan perubahan secara bertahap.

Untuk setiap perubahan, pastikan tidak merusak fitur existing.

### D. Final Report

Setelah selesai, berikan:

* File yang diubah.
* File baru.
* Database changes.
* API changes.
* Role dan permission baru.
* Fitur yang berhasil dibuat.
* Bug yang diperbaiki.
* Hasil TypeScript check.
* Hasil lint.
* Hasil production build.
* Hal yang masih membutuhkan perhatian.

# PRIORITAS

Urutan pengerjaan:

1. Audit existing project.
2. Perbaiki Home.
3. Perbaiki Login.
4. Perbaiki Dashboard upload.
5. Perbaiki Announcement scheduling.
6. Perbaiki Calendar UI/UX.
7. Perbaiki Middleware & authorization.
8. Implementasi RBAC.
9. Implementasi Guru BK management.
10. Implementasi sistem Anti-Bullying.
11. Implementasi edukasi Anti-Bullying.
12. Testing keseluruhan.
13. Production build.

**Jangan mengorbankan keamanan dan stabilitas fitur existing demi menambahkan fitur baru.**
