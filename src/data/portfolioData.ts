// ============================================================================
// KONFIGURASI DATA PORTOFOLIO TERPUSAT
// Edit file ini saja untuk mengganti Nama, Headline, Foto, Email, LinkedIn,
// Studi Kasus, Timeline, dan Proyek Anda.
// ============================================================================

export type ZoneId =
  | 'hero'
  | 'sld'
  | 'cases'
  | 'timeline'
  | 'projects'
  | 'learning'
  | 'skills'
  | 'contact';

export interface ZoneMeta {
  id: ZoneId;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  /** Posisi target di dunia 3D (x, z) untuk kamera & rover */
  worldPos: [number, number];
  /** Offset posisi kamera terhadap worldPos (dx, dy, dz) */
  cameraOffset: [number, number, number];
  accent: string;
}

export interface HeroMetric {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  displayText?: string;
  label: string;
  sublabel: string;
  accent: 'amber' | 'cyan' | 'emerald' | 'orange';
}

export interface SldNode {
  id: 'gis' | 'mv10kv' | 'trafo' | 'lv380v' | 'mccvfd';
  code: string;
  name: string;
  voltage: string;
  status: string;
  roomTag: string;
  summary: string;
  duties: string[];
  monitoredParams: { label: string; value: string; normal: boolean }[];
  instruments: string[];
  safetyNote: string;
  /** Posisi relatif bay 3D di zona SLD */
  bayIndex: number;
}

export interface CaseStudy {
  id: 'grabber-trip' | 'trafo-overheat';
  badge: string;
  title: string;
  equipment: string;
  severity: 'HIGH' | 'CRITICAL';
  tags: string[];
  summary: string;
  steps: {
    gejala: string;
    pengecekan: string;
    temuan: string;
    tindakan: string;
    pelajaran: string;
  };
  metricsImpact: { label: string; value: string }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  phase: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  badgeColor: string;
}

export interface Project3DItem {
  id: 'solar-bike' | 'motor-200hp' | 'thermal-panel';
  category: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  specs: { label: string; value: string }[];
  interactiveHint: string;
  highlights: string[];
}

export interface LearningTopic {
  id: string;
  title: string;
  category: string;
  progress: number;
  status: string;
  description: string;
  tools: string[];
}

export interface SkillCard {
  id: string;
  group: 'sertifikat' | 'alat-ukur' | 'kompetensi';
  code: string;
  title: string;
  issuerOrSpec: string;
  description: string;
  tags: string[];
  verified?: boolean;
}

// ----------------------------------------------------------------------------
// 1. PROFIL PRIBADI (SILAKAN GANTI SESUAI DATA ASLI ANDA)
// Catatan: Untuk publik, tampilkan Email & LinkedIn saja — TANPA nomor HP.
// Untuk foto profil, gunakan foto santai-profesional (bukan latar merah formal).
// Simpan foto di folder /public/profile.jpg lalu ubah photoUrl menjadi '/profile.jpg'.
// ----------------------------------------------------------------------------
export const PROFILE = {
  /** Ganti dengan nama lengkap Anda */
  name: 'Raka Pratama',
  /** Nama singkat untuk monumen 3D di dunia pembangkit */
  monumentName: 'RAKA PRATAMA',
  /** Status di top bar Ruang Kontrol */
  plantStatus: 'ONLINE • ZERO ACCIDENT • READY FOR RELIABILITY ROLE',
  roleTitle: 'Electrical Operator PLTSa → Reliability & Predictive Maintenance',
  headline: 'Dari Operator Lapangan Menuju Reliability & Predictive Maintenance',
  tagline:
    'Menggabungkan pengalaman operasional gardu & distribusi PLTSa, keahlian hands-on rewinding motor hingga 200 HP, serta diagnostik kelistrikan berbasis Megger dan termovisi inframerah.',
  location: 'Indonesia • Terbuka untuk Relokasi & Peluang Nasional',
  /**
   * Isi dengan path foto santai-profesional Anda, misal '/profile.jpg'.
   * Jika kosong (null), otomatis menampilkan avatar ilustrasi engineer modern.
   */
  photoUrl: null as string | null,
  /** Ganti dengan email profesional Anda */
  email: 'nama.anda@email.com',
  /** Ganti dengan URL profil LinkedIn Anda */
  linkedinUrl: 'https://www.linkedin.com/in/username-anda',
  linkedinHandle: 'linkedin.com/in/username-anda',
  /** Catatan kerahasiaan pembangkit */
  confidentialityNote:
    'Seluruh diagram satu garis dan studi kasus pada portofolio ini disusun secara generik dan teranonimisasi tanpa menyertakan data operasional, dokumen internal, atau foto sensitif pembangkit.',
};

// ----------------------------------------------------------------------------
// 2. ZONA EKSPLORASI DUNIA 3D (ALUR PETA PERJALANAN HIDUP & KARIER)
// Rumah -> Universitas -> Bengkel -> Pembangkit (SLD & Kasus) -> China (Terpisah Laut) -> Balik ke Rumah
// ----------------------------------------------------------------------------
export const ZONES: ZoneMeta[] = [
  {
    id: 'hero',
    code: '01 • START',
    shortLabel: 'Rumah',
    title: 'Rumah Saya (Titik Awal)',
    subtitle: 'Profil & 4 KPI Utama',
    worldPos: [-22, 20],
    cameraOffset: [12, 12, 16],
    accent: '#f59e0b',
  },
  {
    id: 'projects',
    code: '02 • KAMPUS',
    shortLabel: 'Universitas',
    title: 'Universitas & Proyek 3D',
    subtitle: 'Tugas Akhir Sepeda Hybrid Surya & Lab',
    worldPos: [-24, -4],
    cameraOffset: [13, 12, 15],
    accent: '#a855f7',
  },
  {
    id: 'skills',
    code: '03 • WORKSHOP',
    shortLabel: 'Bengkel',
    title: 'Bengkel Motor & Alat Ukur',
    subtitle: 'Rewinding s.d. 200 HP, Megger, Termovisi, SKTTK & BNSP',
    worldPos: [-8, -22],
    cameraOffset: [12, 12, 16],
    accent: '#eab308',
  },
  {
    id: 'sld',
    code: '04 • PLTSa',
    shortLabel: 'Pembangkit SLD',
    title: 'Pembangkit PLTSa — Diagram Satu Garis',
    subtitle: 'GIS → 10 kV → Trafo → 380 V → MCC/VFD',
    worldPos: [10, -14],
    cameraOffset: [0, 14, 21],
    accent: '#38bdf8',
  },
  {
    id: 'cases',
    code: '05 • PLTSa',
    shortLabel: 'Studi Kasus',
    title: 'Pembangkit PLTSa — Studi Kasus Reliability',
    subtitle: 'Motor Grabber Trip & Trafo 380 V Overheat',
    worldPos: [12, 5],
    cameraOffset: [13, 12, 16],
    accent: '#f97316',
  },
  {
    id: 'timeline',
    code: '06 • CHINA',
    shortLabel: 'China 2026',
    title: 'Pelatihan China 2026 & Perjalanan',
    subtitle: 'Pulau Pelatihan PLTSa di Seberang Laut',
    worldPos: [40, -12],
    cameraOffset: [13, 13, 17],
    accent: '#ef4444',
  },
  {
    id: 'learning',
    code: '07 • PULANG',
    shortLabel: 'Arah Karier',
    title: 'Perjalanan Pulang — Sedang Saya Pelajari',
    subtitle: 'Menuju Reliability & Predictive Maintenance',
    worldPos: [4, 22],
    cameraOffset: [12, 12, 16],
    accent: '#22d3ee',
  },
  {
    id: 'contact',
    code: '08 • RUMAH',
    shortLabel: 'Balik Rumah',
    title: 'Kembali ke Rumah — Kontak',
    subtitle: 'LinkedIn & Email Profesional',
    worldPos: [-15, 22],
    cameraOffset: [14, 13, 17],
    accent: '#34d399',
  },
];

// ----------------------------------------------------------------------------
// 3. HERO METRICS (4 ANGKA BERHITUNG NAIK)
// ----------------------------------------------------------------------------
export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'mw',
    value: 20,
    suffix: ' MW',
    label: 'Kapasitas PLTSa',
    sublabel: 'Operasi sistem pembangkit Waste-to-Energy',
    accent: 'amber',
  },
  {
    id: 'rooms',
    value: 8,
    suffix: ' Ruang',
    label: 'Ruang Distribusi',
    sublabel: 'Inspeksi & operasi gardu GIS hingga MCC/VFD',
    accent: 'cyan',
  },
  {
    id: 'zero-accident',
    value: 0,
    suffix: '',
    displayText: 'Zero Accident',
    label: 'Catatan K3 Lapangan',
    sublabel: 'Disiplin LOTO, izin kerja & keselamatan tegangan',
    accent: 'emerald',
  },
  {
    id: 'motor-hp',
    value: 200,
    suffix: ' HP',
    prefix: 's.d. ',
    label: 'Rewinding Motor',
    sublabel: 'Overhaul, gulung ulang & uji isolasi motor industri',
    accent: 'orange',
  },
];

// ----------------------------------------------------------------------------
// 4. DIAGRAM SATU GARIS PLTSa (SLD INTERAKTIF — GENERIK & AMAN)
// Alur: GIS -> 10 kV -> Trafo -> 380 V -> MCC/VFD
// ----------------------------------------------------------------------------
export const SLD_NODES: SldNode[] = [
  {
    id: 'gis',
    code: 'BAY-01',
    name: 'Ruang GIS (Gas Insulated Switchgear)',
    voltage: 'Tegangan Tinggi / Ekspor Grid',
    status: 'ENERGIZED • NORMAL',
    roomTag: 'GIS Room',
    summary:
      'Titik antarmuka penyaluran daya pembangkit menuju jaringan transmisi dengan sistem isolasi gas terkompresi yang kompak dan andal.',
    duties: [
      'Patroli rutin indikator tekanan gas SF6 (zona hijau/alarm) serta pencatatan log harian secara disiplin.',
      'Verifikasi status pemutus tenaga (CB), disconnector switch, dan earthing switch sebelum/sesudah manuver.',
      'Pemeriksaan kondisi lingkungan ruang (suhu, kelembapan, sistem ventilasi, serta alarm panel kontrol lokal).',
      'Koordinasi dengan ruang kontrol pusat saat persiapan sinkronisasi maupun isolasi pemeliharaan (LOTO).',
    ],
    monitoredParams: [
      { label: 'Status Tekanan Gas', value: 'Zona Normal', normal: true },
      { label: 'Indikasi CB / DS', value: 'CLOSED / REMOTE', normal: true },
      { label: 'Suhu Ruang GIS', value: 'Terkontrol', normal: true },
    ],
    instruments: ['Panel Lokal HMI/Mimic', 'Thermohygrometer Ruang', 'Kamera Termovisi (Terminasi)'],
    safetyNote: 'Akses terbatas personil berwenang; kepatuhan ketat terhadap clearance & prosedur LOTO.',
    bayIndex: 0,
  },
  {
    id: 'mv10kv',
    code: 'BAY-02',
    name: 'Ruang Switchgear 10 kV',
    voltage: '10 kV • Medium Voltage Bus',
    status: 'ENERGIZED • NORMAL',
    roomTag: '10 kV Switchgear',
    summary:
      'Distribusi tegangan menengah 10 kV yang menyuplai trafo pemakaian sendiri (auxiliary) serta beban motor/feeder berdaya besar.',
    duties: [
      'Monitoring relay proteksi (overcurrent, earth fault, differential) dan pencatatan arus/tegangan tiap kubikel.',
      'Inspeksi visual & pendengaran dini (deteksi indikasi partial discharge, bau ozon, atau getaran abnormal).',
      'Pelaksanaan manuver racking-in / racking-out VCB sesuai SOP dan Work Permit saat perawatan berkala.',
      'Pengecekan pemanas anti-kondensasi (space heater) kubikel agar isolasi tetap kering dan andal.',
    ],
    monitoredParams: [
      { label: 'Tegangan Bus MV', value: '10 kV Nominal', normal: true },
      { label: 'Relay Proteksi', value: 'Healthy / Ready', normal: true },
      { label: 'Heater Kubikel', value: 'Aktif (Anti-Lembap)', normal: true },
    ],
    instruments: ['Kamera Termovisi (Viewing Window)', 'Insulation Tester (Megger saat shutdown)', 'Voltage Detector MV'],
    safetyNote: 'Wajib APD kelistrikan tegangan menengah & verifikasi zero-voltage sebelum pekerjaan perawatan.',
    bayIndex: 1,
  },
  {
    id: 'trafo',
    code: 'BAY-03',
    name: 'Ruang Trafo Distribusi (10 kV / 380 V)',
    voltage: '10 kV → 380 V Step-Down',
    status: 'MONITORED • THERMAL WATCH',
    roomTag: 'Transformer Bay',
    summary:
      'Menurunkan tegangan 10 kV menjadi 380 V untuk suplai sistem auxiliary pembangkit. Titik kritis pemantauan suhu & sistem pendingin.',
    duties: [
      'Pemantauan tren suhu winding dan suhu ruang trafo secara berkala menggunakan sensor lokal dan kamera termovisi.',
      'Inspeksi sistem pendingin (kipas pendingin trafo dan kinerja AC/ventilasi ruang trafo) terutama saat beban puncak.',
      'Pengecekan terminasi bushing HV/LV, warna silica gel / kondisi insulasi (sesuai tipe trafo), dan kebersihan sirip pendingin.',
      'Pengujian tahanan isolasi (Megger) pada jadwal pemeliharaan preventif untuk memantau degradasi isolasi belitan.',
    ],
    monitoredParams: [
      { label: 'Rasio Tegangan', value: '10 kV / 380 V', normal: true },
      { label: 'Pendingin Ruang (AC)', value: 'Dipantau Berkala', normal: true },
      { label: 'Inspeksi Termovisi', value: 'Rutin Mingguan', normal: true },
    ],
    instruments: ['Kamera Termovisi Inframerah', 'Insulation Tester (Megger)', 'Digital Clamp Meter'],
    safetyNote: 'Kenaikan suhu ruang + beban tinggi dapat mempercepat penuaan isolasi — cek AC & hotspot terminasi secara proaktif.',
    bayIndex: 2,
  },
  {
    id: 'lv380v',
    code: 'BAY-04',
    name: 'Ruang Panel Distribusi 380 V (LV MDB)',
    voltage: '380 V • 3-Fasa 50 Hz',
    status: 'ENERGIZED • BALANCED',
    roomTag: '380 V LV Room',
    summary:
      'Panel distribusi tegangan rendah utama (ACB & busbar 380 V) yang membagi daya menuju berbagai panel beban & MCC pembangkit.',
    duties: [
      'Monitoring keseimbangan arus antar fasa (R-S-T), faktor daya (cos φ), dan status Air Circuit Breaker (ACB).',
      'Scan termovisi rutin pada sambungan busbar, lug kabel, dan kontak breaker untuk mendeteksi loose connection sejak dini.',
      'Pengecekan fungsi transfer switch / bus coupler untuk memastikan kontinuitas pasokan listrik beban kritikal.',
      'Verifikasi indikator kapasitor bank serta kerapian/kebersihan kompartemen panel bebas debu konduktif.',
    ],
    monitoredParams: [
      { label: 'Tegangan Fasa-Fasa', value: '380 V Nominal', normal: true },
      { label: 'Keseimbangan Fasa', value: 'Seimbang (R-S-T)', normal: true },
      { label: 'Hotspot Busbar', value: 'Tidak Ditemukan', normal: true },
    ],
    instruments: ['Kamera Termovisi', 'True-RMS Clamp Meter', 'Power Quality / Multimeter'],
    safetyNote: 'Deteksi dini hotspot pada terminasi 380 V mencegah trip mendadak dan kerusakan busbar.',
    bayIndex: 3,
  },
  {
    id: 'mccvfd',
    code: 'BAY-05',
    name: 'Ruang MCC & VFD (Motor Control Center)',
    voltage: '380 V • Motor & Drive Control',
    status: 'ACTIVE • VARIABLE SPEED',
    roomTag: 'MCC & VFD Room',
    summary:
      'Pusat kendali motor-motor proses (pompa, fan, conveyor, crane grabber) menggunakan starter DOL/Star-Delta serta Variable Frequency Drive.',
    duties: [
      'Monitoring arus motor, frekuensi output VFD, kode fault/alarm, serta respons kontrol lokal maupun DCS/SCADA.',
      'Troubleshooting cepat saat motor trip: pemeriksaan thermal overload relay, kontaktor, kabel daya, hingga uji Megger motor.',
      'Pembersihan filter udara panel VFD & pengecekan suhu heatsink agar drive tidak mengalami derating atau overtemperature.',
      'Kolaborasi antara operasi dan pemeliharaan untuk tren arus motor guna mendeteksi indikasi beban mekanis berlebih.',
    ],
    monitoredParams: [
      { label: 'Status Drive VFD', value: 'RUN • No Fault', normal: true },
      { label: 'Suhu Ruang MCC', value: 'Sejuk & Kering', normal: true },
      { label: 'Kesehatan Isolasi Motor', value: 'Terverifikasi Megger', normal: true },
    ],
    instruments: ['Insulation Tester (Megger)', 'Kamera Termovisi', 'Clamp Meter & Multimeter'],
    safetyNote: 'Selalu tunggu waktu discharge kapasitor DC-bus VFD dan verifikasi tegangan nol sebelum inspeksi internal.',
    bayIndex: 4,
  },
];

// ----------------------------------------------------------------------------
// 5. STUDI KASUS RELIABILITY (FORMAT: GEJALA -> PENGECEKAN -> TEMUAN -> TINDAKAN -> PELAJARAN)
// Disusun generik tanpa data sensitif pembangkit.
// ----------------------------------------------------------------------------
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'grabber-trip',
    badge: 'RELIABILITY CASE #01',
    title: 'Motor Grabber Trip Berulang saat Siklus Beban Puncak',
    equipment: 'Motor Penggerak Crane Grabber (Sistem Feeding)',
    severity: 'HIGH',
    tags: ['Troubleshooting', 'Uji Megger', 'Proteksi Motor', 'RCA'],
    summary:
      'Penanganan gangguan trip berulang pada motor penggerak grabber yang memengaruhi kontinuitas suplai bahan bakar, diselesaikan lewat pendekatan diagnostik sistematis.',
    steps: {
      gejala:
        'Motor penggerak grabber mengalami trip proteksi beberapa kali saat siklus angkat beban penuh, disertai kenaikan arus sesaat dan jeda operasi pada lini pengumpanan.',
      pengecekan:
        'Melakukan isolasi aman (LOTO), memeriksa log alarm pada panel kendali/MCC, mengukur arus kerja antar fasa dengan clamp meter, melakukan pemindaian suhu pada terminasi & bodi motor dengan termovisi, serta pengujian tahanan isolasi belitan menggunakan Megger.',
      temuan:
        'Ditemukan ketidakseimbangan beban/tahanan pada jalur sambungan daya dan indikasi degradasi kondisi konektor serta akumulasi beban mekanis siklik yang membuat margin proteksi terlampaui saat puncak kerja.',
      tindakan:
        'Melakukan pengencangan ulang dan peremajaan terminasi kabel, pembersihan area pendinginan motor, verifikasi ulang nilai tahanan isolasi (lulus batas standar), serta koordinasi penyesuaian pemeriksaan mekanis rem/gearbox sebelum pengujian beban bertahap.',
      pelajaran:
        'Trip berulang bukan sekadar "reset lalu jalan". Kombinasi uji Megger, cek keseimbangan arus, dan inspeksi fisik sambungan mampu menemukan akar masalah sebelum berujung pada kerusakan belitan motor (burnout).',
    },
    metricsImpact: [
      { label: 'Pendekatan', value: 'Root Cause & Verifikasi Isolasi' },
      { label: 'Alat Kunci', value: 'Megger, Clamp Meter, Termovisi' },
      { label: 'Hasil', value: 'Operasi Stabil & Cegah Rewinding Darurat' },
    ],
  },
  {
    id: 'trafo-overheat',
    badge: 'RELIABILITY CASE #02 • PREDICTIVE THINKING',
    title: 'Overheat Trafo Distribusi 380 V (Beban Naik + AC Bermasalah)',
    equipment: 'Trafo Step-Down 10 kV / 380 V & Sistem Pendingin Ruang',
    severity: 'CRITICAL',
    tags: ['Predictive Maintenance', 'Termovisi', 'Thermal Management', 'Asset Health'],
    summary:
      'Deteksi dini kenaikan temperatur abnormal pada ruang trafo distribusi akibat kombinasi peningkatan beban listrik dan penurunan performa pendingin ruangan (AC).',
    steps: {
      gejala:
        'Saat patroli rutin, suhu ruang trafo terasa lebih panas dari kondisi normal dan tren pembacaan temperatur belitan meningkat mendekati ambang peringatan meski belum mencapai batas trip.',
      pengecekan:
        'Melakukan inspeksi termovisi menyeluruh pada bodi trafo, bushing, dan terminasi busbar; mengecek profil arus beban pada panel 380 V; serta memeriksa aliran udara dan kinerja unit AC ruang trafo.',
      temuan:
        'Beban trafo meningkat seiring penambahan operasi peralatan bantu, dan pada saat yang sama sistem pendingin ruang (AC) mengalami gangguan performa sehingga panas buangan trafo terperangkap dan suhu ambient melonjak.',
      tindakan:
        'Melakukan eskalasi dini sebelum alarm trip tercapai: membantu koordinasi penyeimbangan/pengaturan beban sementara, percepatan perbaikan unit AC ruang trafo, pembersihan jalur sirkulasi udara, dan pemantauan suhu intensif hingga kembali ke rentang normal.',
      pelajaran:
        'Keandalan peralatan listrik sangat dipengaruhi kondisi lingkungan kerjanya. Membaca tren suhu dan menggabungkannya dengan patroli termovisi adalah inti Predictive Maintenance — mencegah kegagalan isolasi sebelum breakdown terjadi.',
    },
    metricsImpact: [
      { label: 'Pola Pikir', value: 'Deteksi Dini Sebelum Trip' },
      { label: 'Alat Kunci', value: 'Kamera Termovisi & Log Tren Suhu' },
      { label: 'Hasil', value: 'Umur Isolasi Trafo Terjaga, Zero Downtime' },
    ],
  },
];

// ----------------------------------------------------------------------------
// 6. PERJALANAN KARIER (TIMELINE SCROLL)
// PLTS 2023 -> Bengkel Motor -> PLTSa -> Pelatihan China 2026
// ----------------------------------------------------------------------------
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'plts-2023',
    year: '2023',
    phase: 'FASE 01 • ENERGI SURYA',
    title: 'Pengalaman Awal di PLTS (Pembangkit Listrik Tenaga Surya)',
    organization: 'Operasi & Pemeliharaan PLTS',
    location: 'Lapangan Pembangkit Surya',
    summary:
      'Membangun fondasi kuat pada sistem kelistrikan energi terbarukan, pengukuran parameter DC/AC, inverter, dan kedisiplinan inspeksi pembangkit.',
    highlights: [
      'Pemahaman alur konversi energi dari array PV, combiner box, inverter hingga distribusi AC.',
      'Kebiasaan pencatatan log kinerja harian dan deteksi penurunan output secara sistematis.',
      'Menjadi pijakan awal ketertarikan pada efisiensi dan keandalan sistem kelistrikan.',
    ],
    badgeColor: '#38bdf8',
  },
  {
    id: 'bengkel-motor',
    year: '2023–2024',
    phase: 'FASE 02 • HANDS-ON MESIN LISTRIK',
    title: 'Bengkel Rewinding & Overhaul Motor Listrik hingga 200 HP',
    organization: 'Workshop Motor Industri',
    location: 'Workshop Kelistrikan & Mekanik',
    summary:
      'Menyelami anatomi motor listrik secara langsung — bukan hanya melihat dari luar, tetapi membongkar, menggulung ulang (rewinding), dan menguji hingga motor berdaya besar 200 HP.',
    highlights: [
      'Rewinding stator, pemasangan isolasi slot, varnishing, hingga perakitan kembali motor hingga 200 HP.',
      'Pengujian tahanan isolasi (Megger), kontinuitas belitan, dan uji jalan tanpa beban.',
      'Memahami langsung penyebab fisik kerusakan motor: panas berlebih, kegagalan isolasi, dan ketidakseimbangan fasa.',
    ],
    badgeColor: '#f59e0b',
  },
  {
    id: 'pltsa-operator',
    year: '2024–Sekarang',
    phase: 'FASE 03 • OPERASI PEMBANGKIT SKALA 20 MW',
    title: 'Operator Kelistrikan PLTSa (Waste-to-Energy)',
    organization: 'Pembangkit Listrik Tenaga Sampah (20 MW)',
    location: '8 Ruang Distribusi Kelistrikan',
    summary:
      'Mengoperasikan dan menjaga keandalan 8 ruang distribusi dari GIS, 10 kV, Trafo, 380 V hingga MCC/VFD dengan komitmen penuh pada keselamatan kerja (Zero Accident).',
    highlights: [
      'Patroli rutin 8 ruang distribusi kelistrikan beserta pengujian diagnostik Megger dan termovisi.',
      'Menangani troubleshooting lapangan seperti motor grabber trip dan eskalasi dini overheat trafo 380 V.',
      'Menjaga catatan Zero Accident melalui kepatuhan prosedur LOTO, izin kerja, dan komunikasi ruang kontrol.',
    ],
    badgeColor: '#10b981',
  },
  {
    id: 'china-2026',
    year: '2026',
    phase: 'FASE 04 • EKSPOSUR INTERNASIONAL',
    title: 'Pelatihan Teknis Pembangkit PLTSa di China',
    organization: 'Program Pelatihan Teknis Waste-to-Energy',
    location: 'China',
    summary:
      'Memperluas wawasan teknologi pembangkit Waste-to-Energy modern, praktik standar operasi internasional, serta sistem pemeliharaan terencana menuju Reliability Engineering.',
    highlights: [
      'Pendalaman arsitektur sistem kelistrikan & kontrol pembangkit modern skala utilitas.',
      'Benchmarking praktik pemeliharaan preventif & prediktif untuk meningkatkan availability pembangkit.',
      'Memperkuat arah karier dari operator lapangan menjadi spesialis Reliability & Predictive Maintenance.',
    ],
    badgeColor: '#a855f7',
  },
];

// ----------------------------------------------------------------------------
// 7. PROYEK 3D INTERAKTIF (MODEL DAPAT DIPUTAR 360°)
// ----------------------------------------------------------------------------
export const PROJECTS_3D: Project3DItem[] = [
  {
    id: 'solar-bike',
    category: 'TUGAS AKHIR • MODEL 3D INTERAKTIF',
    title: 'Sepeda Hybrid Tenaga Surya (Solar-Hybrid Bicycle)',
    subtitle: 'Integrasi Panel Surya, Baterai & Motor BLDC Hub',
    year: 'Tugas Akhir',
    description:
      'Rancang bangun sepeda listrik hybrid yang memanfaatkan panel surya sebagai sumber pengisian daya tambahan menuju baterai dan motor hub BLDC untuk mobilitas ramah lingkungan.',
    specs: [
      { label: 'Sumber Energi', value: 'Panel Surya + Baterai Li-Ion' },
      { label: 'Penggerak', value: 'BLDC Hub Motor + Controller' },
      { label: 'Mode Operasi', value: 'Pedal Assist & Solar Charging' },
      { label: 'Fokus Rekayasa', value: 'Efisiensi Pengisian & Integrasi Mekanik' },
    ],
    interactiveHint: 'Seret untuk memutar 360° • Klik tombol "Aliran Surya ON" untuk mengatur animasi roda & daya',
    highlights: [
      'Panel surya terpasang miring ergonomis di atas rak belakang dengan rangka penopang ringan.',
      'Simulasi aliran energi real-time: Panel Surya → Solar Charge Controller → Baterai → Motor Hub.',
      'Menunjukkan kemampuan merancang sistem elektro-mekanik dari konsep hingga prototipe nyata.',
    ],
  },
  {
    id: 'motor-200hp',
    category: 'PROYEK PRIBADI • INSPEKSI ANATOMI MOTOR',
    title: 'Visualisasi 3D Motor Induksi 3-Fasa (hingga 200 HP)',
    subtitle: 'Mode Cutaway Stator, Belitan Tembaga & Rotor',
    year: 'Eksplorasi Rewinding',
    description:
      'Model interaktif untuk memvisualisasikan struktur internal motor induksi industri — menghubungkan pengalaman langsung bengkel rewinding dengan analisis kegagalan isolasi & termal.',
    specs: [
      { label: 'Kelas Daya', value: 'Motor Industri s.d. 200 HP' },
      { label: 'Komponen Kunci', value: 'Stator, Belitan Tembaga, Rotor, Sirip Pendingin' },
      { label: 'Pengujian', value: 'Megger (IR/PI) & Pemeriksaan Bearing' },
      { label: 'Mode Interaktif', value: 'Normal / Cutaway / Mode Termovisi' },
    ],
    interactiveHint: 'Klik tombol "Cutaway ON" untuk membuka/menutup casing dan melihat gulungan tembaga stator',
    highlights: [
      'Memperlihatkan jalur panas dari belitan stator menuju casing bersirip pendingin.',
      'Merepresentasikan keahlian langka: pengalaman hands-on rewinding sekaligus pengoperasian di pembangkit.',
    ],
  },
  {
    id: 'thermal-panel',
    category: 'PROYEK PRIBADI • PREDICTIVE MAINTENANCE',
    title: 'Simulasi Termovisi Panel Distribusi 380 V',
    subtitle: 'Deteksi Dini Hotspot Sambungan Busbar & Breaker',
    year: 'Konsep PdM',
    description:
      'Simulasi visual inspeksi kamera termovisi pada panel distribusi tegangan rendah untuk mengilustrasikan bagaimana titik sambungan longgar terdeteksi jauh sebelum menimbulkan trip atau percikan.',
    specs: [
      { label: 'Objek Inspeksi', value: 'Busbar R-S-T, Lug Kabel & Breaker' },
      { label: 'Metode', value: 'Infrared Thermography (Non-Kontak)' },
      { label: 'Indikator Anomali', value: 'Delta-T antar fasa di titik terminasi' },
      { label: 'Tujuan', value: 'Preventive Action sebelum Unplanned Outage' },
    ],
    interactiveHint: 'Aktifkan "Mode Termovisi" untuk melihat perbandingan suhu normal vs hotspot fasa S',
    highlights: [
      'Memvisualisasikan perbedaan tampilan visual biasa vs peta panas inframerah (FLIR-style).',
      'Mencerminkan pola pikir reliability dalam membaca anomali sebelum menjadi gangguan besar.',
    ],
  },
];

// ----------------------------------------------------------------------------
// 8. BAGIAN "SEDANG SAYA PELAJARI" (ARAH KARIER RELIABILITY & PdM)
// ----------------------------------------------------------------------------
export const LEARNING_ROADMAP = {
  visionTitle: 'Menuju Reliability & Predictive Maintenance Engineer',
  visionStatement:
    'Berbekal pemahaman lapangan sebagai operator PLTSa dan teknisi rewinding motor, saya sedang memperdalam metode Condition Monitoring, analisis akar masalah, dan pemeliharaan berbasis data agar peralatan pembangkit beroperasi lebih andal, efisien, dan aman.',
  topics: [
    {
      id: 'thermography-pdm',
      title: 'Termografi Inframerah & Condition Monitoring',
      category: 'Predictive Maintenance',
      progress: 82,
      status: 'Dipraktikkan Rutin di Lapangan',
      description:
        'Memperdalam analisis delta temperatur (ΔT), pengaturan emisivitas material listrik, serta penyusunan laporan prioritas tindak lanjut berdasarkan tingkat keparahan hotspot.',
      tools: ['Kamera Termovisi', 'Standar ΔT Listrik', 'Trending Suhu Aset'],
    },
    {
      id: 'insulation-motor-diagnostics',
      title: 'Diagnostik Kesehatan Motor & Isolasi (IR / PI / DAR)',
      category: 'Electrical Reliability',
      progress: 78,
      status: 'Penguatan Analisis Tren',
      description:
        'Melangkah dari sekadar uji Megger sesaat menuju evaluasi tren Polarization Index (PI) dan Dielectric Absorption Ratio (DAR) untuk memprediksi umur isolasi motor & trafo.',
      tools: ['Megger / Insulation Tester', 'Analisis PI & DAR', 'Motor Health Log'],
    },
    {
      id: 'rca-fmea',
      title: 'Reliability Engineering: RCA, FMEA & Strategi RCM',
      category: 'Reliability Framework',
      progress: 65,
      status: 'Aktif Dipelajari',
      description:
        'Mempelajari metodologi Root Cause Analysis (5-Why, Fishbone), pemetaan mode kegagalan (FMEA), serta indikator MTBF/MTTR untuk menurunkan gangguan berulang.',
      tools: ['Root Cause Analysis', 'FMEA Dasar', 'MTBF / MTTR'],
    },
    {
      id: 'vibration-scada',
      title: 'Dasar Analisis Vibrasi & Pembacaan Data Tren SCADA',
      category: 'Rotating & Digital PdM',
      progress: 55,
      status: 'Eksplorasi Bertahap',
      description:
        'Menggabungkan indikasi kelistrikan (arus, suhu) dengan pemahaman awal getaran bearing/misalignment serta pembacaan tren historis ruang kontrol.',
      tools: ['Dasar Vibrasi Motor', 'SCADA / DCS Trending', 'CMMS Workflow'],
    },
  ] as LearningTopic[],
};

// ----------------------------------------------------------------------------
// 9. SKILL, ALAT UKUR & SERTIFIKAT (KARTU)
// ----------------------------------------------------------------------------
export const SKILLS_AND_CERTS: SkillCard[] = [
  {
    id: 'skttk',
    group: 'sertifikat',
    code: 'CERT-01',
    title: 'SKTTK (Sertifikat Kompetensi Tenaga Teknik Ketenagalistrikan)',
    issuerOrSpec: 'Kompetensi Ketenagalistrikan Nasional',
    description:
      'Sertifikasi resmi kompetensi tenaga teknik di bidang ketenagalistrikan sebagai bukti kesiapan operasi & keselamatan pada instalasi pembangkit.',
    tags: ['Ketenagalistrikan', 'Operasi Pembangkit', 'Regulasi'],
    verified: true,
  },
  {
    id: 'bnsp',
    group: 'sertifikat',
    code: 'CERT-02',
    title: 'Sertifikasi Kompetensi BNSP',
    issuerOrSpec: 'Badan Nasional Sertifikasi Profesi',
    description:
      'Pengakuan standar kompetensi kerja nasional pada bidang teknik kelistrikan dan pemeliharaan peralatan industri.',
    tags: ['BNSP', 'Standar Kompetensi', 'Teknik Listrik'],
    verified: true,
  },
  {
    id: 'china-training',
    group: 'sertifikat',
    code: 'CERT-03',
    title: 'Pelatihan Teknis Pembangkit PLTSa — China 2026',
    issuerOrSpec: 'Program Pelatihan Internasional Waste-to-Energy',
    description:
      'Pelatihan intensif sistem pembangkit PLTSa modern meliputi operasi ruang kontrol, distribusi daya, serta praktik keandalan peralatan.',
    tags: ['PLTSa', 'China 2026', 'Waste-to-Energy'],
    verified: true,
  },
  {
    id: 'megger',
    group: 'alat-ukur',
    code: 'INST-01',
    title: 'Insulation Tester (Megger)',
    issuerOrSpec: 'Pengujian Tahanan Isolasi Motor, Kabel & Trafo',
    description:
      'Terbiasa melakukan pengujian tahanan isolasi (IR) untuk verifikasi kelayakan operasi motor hingga 200 HP, feeder kabel, serta inspeksi pasca-trip.',
    tags: ['Megger', 'Uji Isolasi', 'Motor & Trafo'],
  },
  {
    id: 'thermography',
    group: 'alat-ukur',
    code: 'INST-02',
    title: 'Kamera Termovisi Inframerah',
    issuerOrSpec: 'Deteksi Hotspot Panel, Busbar, Trafo & Motor',
    description:
      'Pemindaian termal berkala di 8 ruang distribusi untuk menemukan sambungan longgar, beban berlebih, dan anomali pendinginan sebelum terjadi gangguan.',
    tags: ['Termovisi', 'Predictive Maintenance', 'Hotspot'],
  },
  {
    id: 'clamp-multi',
    group: 'alat-ukur',
    code: 'INST-03',
    title: 'True-RMS Clamp Meter, Multimeter & Phase Checker',
    issuerOrSpec: 'Pengukuran Arus 3-Fasa, Tegangan & Kontinuitas',
    description:
      'Pemeriksaan keseimbangan arus R-S-T, drop tegangan, urutan fasa, dan verifikasi rangkaian kontrol MCC/VFD selama inspeksi maupun troubleshooting.',
    tags: ['Clamp Meter', '3-Fasa', 'Troubleshooting'],
  },
  {
    id: 'rewinding-200hp',
    group: 'kompetensi',
    code: 'COMP-01',
    title: 'Rewinding & Overhaul Motor hingga 200 HP',
    issuerOrSpec: 'Pengalaman Langsung Bengkel Motor Industri',
    description:
      'Memahami konstruksi internal stator-rotor, sistem isolasi belitan, serta akar kerusakan motor industri dari pengalaman kerja bengkel secara langsung.',
    tags: ['200 HP', 'Rewinding', 'Motor Induksi'],
  },
  {
    id: 'sld-operation',
    group: 'kompetensi',
    code: 'COMP-02',
    title: 'Operasi Distribusi Pembangkit (GIS → 10 kV → 380 V → MCC/VFD)',
    issuerOrSpec: '8 Ruang Distribusi • PLTSa 20 MW',
    description:
      'Penguasaan alur distribusi daya pembangkit, pembacaan diagram satu garis (SLD), koordinasi ruang kontrol, dan manuver aman berbasis LOTO.',
    tags: ['GIS', '10 kV', 'Trafo', 'MCC/VFD'],
  },
  {
    id: 'safety-loto',
    group: 'kompetensi',
    code: 'COMP-03',
    title: 'K3 Ketenagalistrikan & Budaya Zero Accident',
    issuerOrSpec: 'LOTO, Izin Kerja & Manajemen Risiko',
    description:
      'Menjadikan keselamatan sebagai prioritas utama di setiap aktivitas operasi, inspeksi tegangan menengah/rendah, dan pengujian alat ukur.',
    tags: ['Zero Accident', 'LOTO', 'K3 Listrik'],
  },
];
