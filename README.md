# Employee Management

Aplikasi web untuk mengelola data karyawan. Dibuat dengan **Angular 22** dan **Angular Material**, dan tampilannya responsif di desktop, tablet, maupun HP.

---

## Akun Login

| Username | Password |
|---|---|
| `admin` | `admin123` |

Akun ini ditulis langsung di kode (`src/app/core/services/auth.service.ts`). Aplikasi ini tidak memakai backend.

---

## Fitur

### 1. Login
- Ada input username, password, dan tombol login.
- Username dan password wajib diisi.
- Jika akun salah, muncul pesan error.
- Tombol mata untuk menampilkan atau menyembunyikan password.
- Halaman karyawan dikunci dengan route guard. Pengguna yang belum login diarahkan ke halaman login.
- Status login disimpan di `sessionStorage`, dan ada tombol Logout di toolbar.

### 2. Employee List
- Menampilkan 100 data dummy karyawan.
- **Paging** dengan pilihan jumlah data per halaman: 5, 10, 25, 50, 100.
- **Sorting** dengan klik judul kolom.
- **Searching** dengan 2 parameter, yaitu nama dan email, memakai aturan **AND**. Data tampil hanya jika keduanya cocok.
- Tombol **Add Employee** untuk membuka halaman tambah karyawan.
- Kolom **Action** berisi:
  - **Detail**: membuka halaman detail karyawan.
  - **Edit**: menampilkan notifikasi **kuning**, lalu membuka form edit.
  - **Delete**: menampilkan notifikasi **merah** (dummy).
- Judul tabel dan kolom Action tetap terlihat (sticky) saat tabel digeser.

### 3. Add / Edit Employee
- Semua field wajib diisi. Tombol Save tidak aktif selama ada field yang kosong.
- `birthDate` memakai date picker dan tidak boleh melebihi hari ini.
- `email` divalidasi formatnya.
- `basicSalary` harus berupa angka.
- `group` berupa dropdown dengan kotak pencarian di atasnya.
- Username tidak boleh sama dengan data yang sudah ada.
- Tombol **Save** untuk menyimpan, dan **Cancel** untuk kembali ke Employee List.
- Form yang sama dipakai untuk edit. Saat edit, username dikunci.

### 4. Employee Detail
- Menampilkan semua data seorang karyawan.
- `basicSalary` ditampilkan dengan format Rupiah, contoh `Rp. 5.000.000,00`.
- `birthDate` ditampilkan dengan format tanggal, contoh `27 Januari 1990`.
- Tombol **OK** kembali ke Employee List. Pencarian, sorting, dan halaman sebelumnya tidak hilang.

---

## Environment

| Kebutuhan | Versi |
|---|---|
| Node.js | `^22.22.0` atau `^24.15.0` |
| npm | 10 atau lebih baru |
| Angular CLI | 22.3 |
| Angular | 22.3 |
| Angular Material | 22.3 |
| TypeScript | 6.0 |

Cek versi yang terpasang:

```bash
node -v
npm -v
```

Angular 22 tidak mendukung Node 23. Jika memakai `nvm`, jalankan `nvm use 22`.

---

## Cara Menjalankan

### 1. Clone repository

```bash
git clone https://github.com/HeriantoSaragi/employee-management.git
cd employee-management
```

### 2. Install dependency

```bash
npm install
```

### 3. Jalankan aplikasi

```bash
npm start
```

Buka [http://localhost:4200](http://localhost:4200) di browser, lalu login dengan akun di atas.

### 4. Build untuk production (opsional)

```bash
npm run build
```

Hasil build ada di folder `dist/employee-management`.

---

## Alur Penggunaan

1. Buka aplikasi, lalu login dengan `admin` / `admin123`.
2. Halaman **Employee List** tampil dengan 100 data.
3. Ketik nama dan/atau email di kolom pencarian untuk menyaring data.
4. Klik judul kolom untuk mengurutkan data.
5. Klik **Add Employee** untuk menambah karyawan baru.
6. Klik ikon mata untuk melihat detail, lalu klik **OK** untuk kembali.
7. Klik ikon pensil untuk mengubah data, atau ikon tempat sampah untuk mencoba hapus.
8. Klik **Logout** di kanan atas untuk keluar.

---

## Halaman dan Route

| Route | Halaman | Perlu login |
|---|---|---|
| `/login` | Login | Tidak |
| `/employees` | Employee List | Ya |
| `/employees/add` | Add Employee | Ya |
| `/employees/edit/:username` | Edit Employee | Ya |
| `/employees/:username` | Employee Detail | Ya |

---

## Struktur Folder

```
src/app/
├── app.ts, app.html, app.scss     # Layout utama (toolbar + router outlet)
├── app.config.ts                  # Provider aplikasi
├── app.routes.ts                  # Daftar route
├── core/
│   ├── data/
│   │   ├── employee.data.ts       # Generator 100 data dummy
│   │   └── master.data.ts         # Daftar group dan status
│   ├── guards/
│   │   └── auth.guard.ts          # Mengunci halaman sebelum login
│   ├── models/
│   │   └── employee.model.ts      # Interface Employee
│   └── services/
│       ├── auth.service.ts        # Login dan logout
│       ├── employee.service.ts    # Ambil, tambah, dan ubah data
│       ├── list-state.service.ts  # Menyimpan pencarian, sort, dan halaman
│       └── notifier.service.ts    # Notifikasi berwarna
├── features/
│   ├── login/                     # Halaman Login
│   ├── employee-list/             # Halaman Employee List
│   ├── employee-add/              # Halaman Add dan Edit Employee
│   └── employee-detail/           # Halaman Employee Detail
└── shared/
    └── rupiah.pipe.ts             # Format angka ke Rupiah
```

---

## Model Data

```ts
interface Employee {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: Date;
  basicSalary: number;
  status: string;
  group: string;
  description: string;
}
```

---

## Catatan

- Data disimpan di memori. Data baru atau hasil edit akan hilang saat halaman di-refresh.
- Pada soal, tipe `description` tertulis `datetime`. Di aplikasi ini `description` memakai teks, karena isinya berupa keterangan.
- Tombol Delete hanya menampilkan notifikasi dan tidak menghapus data, sesuai permintaan soal (dummy button).
