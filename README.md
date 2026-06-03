# Flashcard App

## Informasi Mahasiswa

- Nama : Rafa Umar Abdus Syakur
- NIM : 2410501045
- Kelas : B

## Deskripsi Aplikasi

Flashcard App adalah aplikasi mobile berbasis React Native Expo yang digunakan untuk mempelajari 
istilah dan konsep teknologi melalui flashcard interaktif. Aplikasi mengambil data flashcard dari 
repository GitHub, menyimpannya secara lokal menggunakan AsyncStorage, serta mendukung sinkronisasi 
data melalui Background Task. Aplikasi juga mengimplementasikan animasi menggunakan React Native 
Animated API serta gesture interaktif menggunakan React Native Reanimated dan Gesture Handler.

## Fitur Utama

- **GitHub Flashcard Sync**: Mengambil data flashcard dari repository GitHub dan menyimpannya ke penyimpanan lokal menggunakan AsyncStorage
- **Background Task Sync**: Melakukan sinkronisasi data flashcard secara otomatis setiap 15 menit menggunakan Expo Background Task dan Task Manager.
- **Animated Flashcard**: Flashcard muncul dengan animasi fade-in dan slide-up menggunakan React Native Animated API.
- **Bounce Interaction**: Flashcard memberikan efek bounce saat ditekan untuk meningkatkan pengalaman pengguna.
- **Rotate Animation**: Flashcard berputar 360 derajat saat dilakukan long press.
- **Archive & Delete Flashcard**: Swipe ke kanan untuk mengarsipkan flashcard dan swipe ke kiri untuk menghapus flashcard dari daftar aktif.
- **Archived Flashcards**: Menampilkan daftar flashcard yang telah diarsipkan pada halaman terpisah.
- **Reset Archive**: Menghapus seluruh arsip flashcard dan mengembalikannya ke daftar aktif setelah sinkronisasi ulang.
- **Pull to Refresh**: Mendukung refresh manual untuk mengambil data terbaru dari GitHub.

## Screenshots

### Hoem Screen

<p align="center">
   <img alt="home" width="250" src="https://github.com/user-attachments/assets/90f84b9c-387e-43b6-a781-3b13251ab7a2" />
   <img alt="home-delete" width="250" src="https://github.com/user-attachments/assets/11b91dfa-1cb0-4e99-accb-ee22dac1d04b" />
   <img alt="home-archive" width="250" src="https://github.com/user-attachments/assets/389cb004-de07-4880-998e-397acf45566f" />
</p>

### Archive Screen

<p align="center">
   <img alt="archive" width="250" src="https://github.com/user-attachments/assets/bae64a64-2407-4fae-ad98-069e43402965" />
</p>

## Pertanyaan Refleksi

### Kapan sebaiknya menggunakan Animated API vs Reanimated 2? Apa trade-off-nya?

Animated API cocok untuk animasi sederhana karena lebih mudah digunakan, sedangkan Reanimated lebih cocok untuk gesture dan animasi kompleks karena berjalan di UI Thread sehingga lebih responsif. Trade-off nya, Animated API lebih sederhana, sedangkan Reanimated memberikan performa lebih baik dengan konfigurasi yang lebih kompleks.

### Mengapa background task di iOS tidak dapat dijamin tepat waktu? Apa implikasinya untuk desain aplikasi?

iOS tidak dapat menjamin background task berjalan tepat waktu karena sistem telah mengatur eksekusi berdasarkan kondisi perangkat untuk menghemat baterai dan sumber daya. Implikasinya, aplikasi harus tetap mendukung sinkronisasi saat dibuka kembali atau melalui refresh manual.

### Dalam konteks In-App Purchases, mengapa server-side validation lebih aman dari client-side validation?

Client-side validation lebih mudah dimanipulasi karena berjalan di perangkat pengguna, sedangkan server-side validation lebih aman karena proses verifikasi dilakukan di server dan dapat langsung memvalidasi transaksi ke App Store atau Google Play.

### Bagaimana lazy loading image dapat meningkatkan performa aplikasi secara signifikan?

Lazy loading hanya memuat gambar yang sedang dibutuhkan atau terlihat di layar. Cara ini mengurangi penggunaan memori, mempercepat loading aplikasi, dan meningkatkan performa terutama pada daftar dengan banyak gambar.

## Cara Menjalankan
```bash
npm install && npx expo start
```
