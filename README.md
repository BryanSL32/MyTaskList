# MyTaskList App

Aplikasi manajemen tugas (To-Do List) mobile berbasis React Native & Expo yang mengintegrasikan konsep fundamental komponen, layout Flexbox, state management (`useState`), validasi form dengan `KeyboardAvoidingView`, serta rendering list dinamis menggunakan `FlatList`.

## Identitas Mahasiswa
- **Nama:** Bryan Stevenson Leonardo
- **NIM:** 253303620006
- **Kelas:** SI

## Fitur yang Diimplementasikan
1. **Tambah & Hapus Tugas (CRUD):** Menambah tugas baru dengan pilihan prioritas serta konfirmasi penghapusan tugas.
2. **Validasi Input & Keyboard Handling:** Mencegah pengiriman tugas kosong atau kurang dari 3 karakter dengan banner peringatan dan `Alert`, didukung `KeyboardAvoidingView`.
3. **Mark as Done & Progress Counter:** Menandai tugas selesai/aktif disertai penghitung otomatis *"X selesai dari Y total"*.
4. **Prioritas Tugas:** Label warna berbeda untuk tingkat prioritas **Tinggi**, **Sedang**, dan **Rendah**.
5. **Filter Tampilan:** Menyaring daftar tugas berdasarkan status **Semua**, **Aktif**, dan **Selesai**.
6. **Empty State Dinamis:** Tampilan informatif saat daftar tugas masih kosong.

## Cara Menjalankan Proyek
1. Clone repository ini atau ekstrak folder proyek.
2. Jalankan `npm install` di terminal.
3. Jalankan `npx expo start`.
4. Scan QR Code menggunakan aplikasi **Expo Go** di perangkat Android/iOS.

