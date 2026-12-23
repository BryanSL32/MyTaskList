# MyTaskList
Aplikasi pengelola daftar tugas harian (*To-Do List*) sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini mendukung manajemen state terstruktur, validasi form, filter status tugas, pemilihan prioritas, penghapusan dengan dialog konfirmasi, serta tampilan daftar dinamis menggunakan `FlatList`.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama
- **Tambah Tugas & Validasi Form (`TaskForm.js`):** Menambahkan tugas baru dengan pilihan tingkat prioritas (`Sedang`, dll.), dilengkapi validasi input kosong (`Alert`) serta syarat minimal 3 karakter. Pesan error otomatis hilang saat pengguna mulai mengetik kembali.
- **Filter Status Tugas (`FilterBar.js`):** Menyaring daftar tugas berdasarkan kategori `Semua`, `Aktif`, dan `Selesai` lengkap dengan jumlah item di masing-masing tab.
- **Item Tugas Interaktif (`TaskItem.js`):** Mendukung fitur tandai selesai (*toggle mark as done*) dan hapus tugas dengan dialog konfirmasi (`Alert.alert` tombol *Batal* & *Hapus*).
- **Header & Progress Counter:** Menampilkan jumlah tugas yang sudah selesai dibandingkan total keseluruhan tugas secara *real-time*.
- **Empty State Dinamis (`FlatList`):** Menampilkan ikon (`Ionicons`) dan pesan informatif ketika belum ada tugas atau tidak ada tugas pada filter yang dipilih.
- **Manajemen Keyboard & Safe Area:** Menggunakan `KeyboardAvoidingView` (`behavior` disesuaikan per OS) dan `SafeAreaView` agar form input tidak tertutup keyboard atau *StatusBar*.
- **Tema Terpusat (`theme.js`):** Seluruh konfigurasi warna disimpan di dalam `src/constants/theme.js` agar konsisten dan mudah dikelola.

## Teknologi yang Digunakan
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (`@expo/vector-icons` / `Ionicons`)
- JavaScript

## Struktur Folder
```text
MyTaskList/
├── .expo/
├── assets/
├── node_modules/
├── src/
│   ├── components/
│   │   ├── FilterBar.js
│   │   ├── TaskForm.js
│   │   └── TaskItem.js
│   └── constants/
│       └── theme.js
├── .gitignore
├── AGENTS.md
├── App.js
├── app.json
├── index.js
├── LICENSE
├── package-lock.json
├── package.json
└── README.md
```

## Cara Menjalankan Proyek
1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/](https://github.com/BryanSL32/)<nama-repo-mytasklist>.git
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd <nama-repo-mytasklist>
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Challenges & Solutions
- **Tantangan 1: Form input tertutup keyboard saat mengetik tugas baru**
  - **Solusi:** Membungkus tampilan utama dengan `KeyboardAvoidingView` menggunakan pengaturan `behavior={Platform.OS === 'ios' ? 'padding' : 'height'}` agar kolom input tetap terlihat di atas keyboard.

- **Tantangan 2: Mencegah pengguna menambahkan tugas kosong atau terlalu pendek**
  - **Solusi:** Menerapkan validasi `.trim()` dan pengecekan panjang minimal 3 karakter pada `handleAddTask`, menampilkan pesan error sekaligus `Alert`, serta membersihkan error secara otomatis lewat `handleTextChange`.

- **Tantangan 3: Menjaga struktur kode tetap rapi dan konsisten**
  - **Solusi:** Memisahkan komponen UI ke dalam `src/components/` (`FilterBar.js`, `TaskForm.js`, `TaskItem.js`) dan memusatkan konfigurasi warna di `src/constants/theme.js`.

## Screenshot dari Handphone
<img width="280" alt="tp14 3 2 (1)" src="https://github.com/user-attachments/assets/dadf1581-9143-4fa7-bf1d-88072c790149" />
<img width="280" alt="tp14 3 1 (1)" src="https://github.com/user-attachments/assets/9890c895-8367-4d8a-84c6-595b18b70a91" />
