---
description: Konteks utama, aturan privasi, dan struktur proyek Portofolio 3D Ruang Kontrol Pembangkit untuk sesi edit jarak jauh (Antigravity Remote).
---

# Konteks Proyek Portofolio — Ruang Kontrol Pembangkit

Gunakan panduan ini setiap kali melanjutkan pengembangan atau pengeditan proyek ini secara lokal maupun melalui **Antigravity Remote**:

## 1. Identitas & Narasi Utama
- **Bahasa utama**: Bahasa Indonesia (versi Bahasa Inggris opsional di masa depan).
- **Tema**: "Ruang Kontrol Pembangkit" dengan cerita utama **"Dari operator lapangan menuju reliability & predictive maintenance"**.
- **Pembeda utama CV**: Operator PLTSa 20 MW (8 ruang distribusi, Zero Accident), pengalaman bengkel rewinding motor hingga 200 HP, serta diagnostik Megger & kamera termovisi.

## 2. Alur Peta 3D & Karakter
- **Karakter**: Selalu gunakan **karakter orang 3D** (operator/engineer memakai helm safety & rompi high-vis), **bukan mobil/kendaraan**.
- **Alur peta melingkar 8 zona** (`src/data/portfolioData.ts` & `src/three/PlantWorldCanvas.tsx`):
  1. `1 Rumah` (Hero + 4 KPI berhitung naik)
  2. `2 Universitas` (Proyek 3D: Tugas Akhir Sepeda Hybrid Surya, Cutaway Motor 200 HP, Simulasi Termovisi Panel)
  3. `3 Bengkel` (Skill, Alat Ukur Megger/Termovisi, Sertifikat SKTTK & BNSP)
  4. `4 Pembangkit SLD` (Diagram Satu Garis interaktif: `GIS → 10 kV → Trafo → 380 V → MCC/VFD`)
  5. `5 Studi Kasus` (Format 5 langkah reliability: `Gejala → Pengecekan → Temuan → Tindakan → Pelajaran` untuk Motor Grabber Trip & Trafo 380 V Overheat)
  6. `6 China 2026` (Pulau terpisah di seberang laut + pesawat 3D + gerbang Paifang + Timeline Karier)
  7. `7 Arah Karier` (Bagian "Sedang Saya Pelajari")
  8. `8 Balik Rumah` (Kontak — kembali ke halaman rumah)

## 3. Aturan Privasi & Keamanan (WAJIB DIJAGA)
- **Kontak publik**: HANYA tampilkan **Email** dan **LinkedIn**. **JANGAN** pernah menambahkan nomor HP/WhatsApp.
- **Kerahasiaan pembangkit**: Semua diagram SLD dan studi kasus harus tetap **generik** tanpa data operasional sensitif, dokumen internal, atau foto asli ruang pembangkit.
- **Foto profil**: Gunakan foto santai-profesional (hindari foto formal berlatar merah).

## 4. Lokasi File Penting
- Data teks, profil, email, LinkedIn, foto, SLD, studi kasus, timeline, dan skill terpusat di `src/data/portfolioData.ts`.
- Dunia 3D & kamera di `src/three/PlantWorldCanvas.tsx` (jaga agar kamera tidak berputar otomatis dan input tombol jalan selalu reset saat mouse/pointer dilepas).
- Model 3D prosedural di `src/three/proceduralModels.ts` dan viewer 360° proyek di `src/three/ProjectModelViewer.tsx`.

## 5. Verifikasi Sebelum Commit / Push
- Jalankan `npm run build` (`tsc -b && vite build`) untuk memastikan tidak ada error TypeScript maupun bundling.
