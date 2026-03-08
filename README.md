# 🤲 API Ayat Ruqyah

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Status: Active](https://img.shields.io/badge/Status-Active-emerald.svg)]()

API sederhana berbasis Node.js untuk menyajikan data ayat-ayat Ruqyah Syari'iyyah sesuai dengan rujukan kitab **Thariquka ilash shihhah an-nafsiyyah wal 'Udhwiyyah** karya **Abdullah bin Abdul Aziz al-'Iedan**. Proyek ini dibuat untuk memudahkan pengembang dalam mengakses konten ayat perlindungan dan penyembuhan yang otentik.

---

## 🚀 Endpoint API

Semua respons diberikan dalam format **JSON**.

### 1. Welcome Message
Memberikan informasi dasar tentang API.
- **URL:** `/`
- **Method:** `GET`

### 2. Daftar Ayat Ruqyah
Mendapatkan daftar lengkap bacaan ayat ruqyah yang telah disatukan per kelompok ayat.
- **URL:** `/ruqyah`
- **Method:** `GET`

---

## 📋 Struktur Data JSON
Setiap item dalam array berisi:
- `id`: ID unik untuk urutan bacaan.
- `surah`: Nama surat dan rentang ayat (contoh: "QS. Al-Fatihah: 1-7").
- `arab`: Teks lengkap dalam huruf Hijaiyah dengan pemisah antar ayat.
- `arti`: Terjemahan lengkap dalam Bahasa Indonesia.
- `referensi`: Sumber rujukan kitab asli.

---

## 📂 Lisensi & Penggunaan

Proyek ini bersifat **Open Source** dan bebas digunakan oleh siapa saja (**FREE**). 

> [!IMPORTANT]
> **Amal Jariyah:** Silakan gunakan API ini untuk membangun aplikasi yang bermanfaat bagi umat. Tidak perlu izin khusus, namun mencantumkan atribusi sangat dihargai sebagai bentuk dukungan terhadap pengembangan konten digital islami.

### 👨‍💻 Author
**Lerian** - Website: [kodelabo.com](https://kodelabo.com/)
- GitHub: [@kanglerian](https://github.com/kanglerian)

---

### 📝 Kutipan
> *"Dan Kami turunkan dari Al-Qur'an suatu yang menjadi penawar (obat) dan rahmat bagi orang-orang yang beriman..."*
> **(QS. Al-Isra': 82)**

---