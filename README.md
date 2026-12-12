# Portofolio 3D — Ruang Kontrol Pembangkit

Portofolio web interaktif 3D bertema **"Ruang Kontrol Pembangkit"** (*Full 3D Exploration* terinspirasi dari [bruno-simon.com](https://bruno-simon.com/)) dengan cerita utama:

> **"Dari operator lapangan menuju reliability & predictive maintenance"**

## Fitur Utama

1. **Dunia 3D Pembangkit PLTSa Interaktif + Karakter Operator 3D (WASD / Panah)**
   - Jelajahi 8 zona pembangkit menggunakan kamera 3D otomatis atau jalankan langsung karakter operator/engineer 3D (dengan helm safety, rompi high-vis, dan kamera termovisi genggam) menggunakan tombol `W/A/S/D` atau tombol panah.
   - Mode **Termovisi 3D (`T`)** untuk mensimulasikan inspeksi kamera inframerah (FLIR-style) pada peralatan kritikal.
2. **Hero & 4 KPI Berhitung Naik**
   - `20 MW` Kapasitas PLTSa, `8 Ruang` Distribusi, `Zero Accident`, dan `s.d. 200 HP` Rewinding Motor.
3. **Diagram Satu Garis (SLD) PLTSa Interaktif**
   - Alur `GIS → 10 kV → Trafo → 380 V → MCC/VFD`. Klik node di diagram atau klik langsung ruang 3D-nya untuk melihat tugas operasional, parameter pantauan, dan alat ukur.
4. **Studi Kasus Berformat Reliability**
   - Format terstruktur: **Gejala → Pengecekan → Temuan → Tindakan → Pelajaran**.
   - Kasus **Motor Grabber Trip** dan **Overheat Trafo 380 V (Beban Naik + AC Bermasalah)**.
5. **Perjalanan Karier (Timeline Scroll Tersinkronisasi 3D)**
   - `PLTS 2023 → Bengkel Motor 200 HP → PLTSa 20 MW → Pelatihan China 2026`.
6. **Laboratorium Proyek 3D (Dapat Diputar 360°)**
   - Tugas Akhir **Sepeda Hybrid Tenaga Surya** (dengan simulasi aliran daya surya), **Cutaway Motor Induksi 200 HP**, dan **Simulasi Termovisi Panel 380 V**.
7. **Bagian "Sedang Saya Pelajari"**
   - Menunjukkan arah karier menuju Reliability & Predictive Maintenance.
8. **Skill, Alat Ukur & Sertifikat**
   - Kartu terfilter untuk `SKTTK`, `BNSP`, `Pelatihan China 2026`, `Megger`, `Termovisi`, dan kompetensi kelistrikan.
9. **Kontak Publik Aman**
   - Hanya menampilkan tombol **LinkedIn** dan **Email** (tanpa nomor HP).

## Cara Mengubah Data Pribadi Anda

Buka satu file saja: **`src/data/portfolioData.ts`**

- Ubah `PROFILE.name`, `PROFILE.monumentName`, `PROFILE.email`, `PROFILE.linkedinUrl`, dan `PROFILE.linkedinHandle`.
- Untuk foto profil (gunakan foto santai-profesional, hindari foto formal latar merah): simpan gambar di `public/profile.jpg`, lalu ubah `PROFILE.photoUrl` menjadi `'/profile.jpg'`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi (Siap Deploy ke Vercel / Netlify / GitHub Pages)

```bash
npm run build
```

## Cara Mengedit Remote dari Mana Saja dengan Antigravity

Proyek ini sudah disiapkan dengan Git, `.gitignore`, dan aturan konteks otomatis (`.agents/rules/portfolio-context.md`) agar bisa langsung dilanjutkan lewat **Antigravity Remote**:

1. Buat repository baru (kosong) di GitHub, misalnya `web-portofolio-pltsa`.
2. Hubungkan folder ini ke GitHub dan push sekali dari PC ini:
   ```bash
   git remote add origin https://github.com/<USERNAME>/<NAMA-REPO>.git
   git push -u origin main
   ```
3. Buka **Antigravity Remote** (`https://antigravity.google.com` atau lewat Antigravity App), hubungkan akun GitHub, lalu pilih repository tersebut.
4. Setiap kali kamu membuka sesi remote dari laptop/HP/perangkat lain, Antigravity otomatis membaca `.agents/rules/portfolio-context.md`, bisa langsung mengedit kode, menjalankan `npm run build`, dan melakukan commit/push ke GitHub tanpa PC ini harus menyala.

