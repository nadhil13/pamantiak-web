# Pamatiak Web 🚀

Platform registrasi dan admin panel eksklusif untuk ajang silaturahmi akbar **PAMATIAK API VOL.1** lintas angkatan (Swastamita).

## 💡 Tentang Project Ini

Website ini dibangun khusus untuk menangani ribuan pendaftar dengan sistem yang sangat lancar dan desain antarmuka yang modern, premium, dan tentunya responsif di segala perangkat.

Fitur utamanya meliputi:
- **Landing Page Interaktif:** Menggunakan animasi GSAP & Framer Motion untuk pengalaman visual yang *smooth* banget.
- **Formulir Pendaftaran Real-Time:** Pendaftar bisa isi data diri, pilih angkatan, dan unggah foto bukti screenshot yang langsung tersimpan rapi ke server (Cloudinary).
- **Admin Panel Premium (Bento UI):** Admin bisa memantau semua data pendaftar secara *real-time*, lengkap dengan fitur *search*, status pendaftar, dan integrasi direct link ke WhatsApp.
- **Keamanan Khusus:** Dilengkapi sistem *PIN Protection* untuk membatasi akses ke halaman admin.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animasi:** Framer Motion & GSAP
- **Database:** Firebase Firestore
- **Image Storage:** Cloudinary
- **Form & Validasi:** React Hook Form + Zod

## 🚀 Cara Menjalankan di Lokal

Kalo mau nge-run web ini di komputer sendiri, gampang banget:

1. Pastikan udah install **Node.js**.
2. Buka terminal di folder project, lalu install semua *dependencies* dengan perintah:
   ```bash
   npm install
   ```
3. Buat file `.env.local` di folder paling luar (root) dan masukkan API Keys (silakan minta ke developer kalo belum punya).
4. Jalanin server lokal:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di browser.

## 📦 Deploy ke Vercel

Web ini udah sangat siap dan dioptimasi penuh buat di-hosting ke Vercel. 
Tinggal hubungkan aja repo GitHub ini ke *dashboard* Vercel, masukin *Environment Variables* di Vercel, dan klik Deploy!
