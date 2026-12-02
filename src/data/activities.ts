import ulangTahunImg from '../assets/images/ulang-tahun-batch3.jpg';
import type { ActivityCategory, ActivityItem } from '../types';

export const activityCategories: ActivityCategory[] = [
  'Semua',
  'Kegiatan Harian',
  'Pelatihan dan Pembekalan',
  'Pengenalan Lingkungan Kerja',
  'Kegiatan Lapangan',
  'Pengembangan Kompetensi',
  'Kolaborasi dan Diskusi',
];

export const activitiesData: ActivityItem[] = [
  {
    id: 'act-ulang-tahun',
    title: 'Perayaan Ulang Tahun Bersama Peserta MagangHub Batch 3',
    category: 'Kolaborasi dan Diskusi',
    date: 'Maret 2026',
    location: 'Kantor BPN Sampang',
    shortDescription:
      'Momen kebersamaan dan perayaan ulang tahun bersama seluruh peserta MagangHub Batch 3 di Kantor BPN Sampang untuk mempererat kekompakan tim.',
    fullDescription:
      'Di sela-sela aktivitas magang di Kantor BPN Sampang, para peserta MagangHub Batch 3 mengadakan kegiatan perayaan ulang tahun bersama. Kegiatan ini menjadi momen hangat untuk melepas penat, berbagi kebahagiaan, serta mempererat rasa kekeluargaan dan kekompakan antarpeserta lintas seksi.',
    highlights: [
      'Kejutan dan ucapan ulang tahun bersama peserta Batch 3',
      'Sesi foto bersama di ruang Kantor BPN Sampang',
      'Mempererat kebersamaan dan solidaritas tim magang',
    ],
    image: ulangTahunImg,
    participantsCount: 14,
  },
  {
    id: 'act-1',
    title: 'Onboarding & Pengenalan Ekosistem Kerja Batch 3',
    category: 'Pengenalan Lingkungan Kerja',
    date: '02 Februari 2026',
    location: 'Aula Utama & Tur Unit Kerja',
    shortDescription:
      'Sesi penyambutan resmi peserta MagangHub Batch 3, pengenalan budaya kerja, struktur organisasi, serta tur langsung ke masing-masing divisi penempatan.',
    fullDescription:
      'Kegiatan pembuka ini dirancang untuk membantu peserta beradaptasi dengan cepat terhadap ritme dan budaya kerja profesional. Peserta mendapatkan pemaparan mengenai visi program, etika komunikasi kerja, sistem pelaporan harian, serta sesi perkenalan langsung bersama para mentor divisi.',
    highlights: [
      'Pemaparan tata tertib & alur kerja divisi',
      'Tur fasilitas kerja dan ruang kolaborasi',
      'Sesi ice breaking dan pembagian kelompok mentor',
    ],
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 48,
  },
  {
    id: 'act-2',
    title: 'Bootcamp Intensif: Agile Workflow & Komunikasi Profesional',
    category: 'Pelatihan dan Pembekalan',
    date: '09 Februari 2026',
    location: 'Ruang Pelatihan Inovasi',
    shortDescription:
      'Pembekalan praktis mengenai manajemen tugas berbasis Agile, penggunaan tools kolaborasi modern, dan teknik presentasi efektif di lingkungan kerja.',
    fullDescription:
      'Sebelum terjun penuh ke proyek masing-masing divisi, peserta dibekali keterampilan fundamental yang dibutuhkan di tempat kerja modern. Materi mencakup penyusunan sprint harian, dokumentasi kerja yang rapi, serta simulasi komunikasi lintas tim.',
    highlights: [
      'Simulasi daily stand-up dan sprint planning',
      'Praktik penulisan dokumentasi & laporan progres',
      'Latihan public speaking dan pitching ide',
    ],
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 48,
  },
  {
    id: 'act-3',
    title: 'Daily Stand-up & Eksekusi Proyek Divisi',
    category: 'Kegiatan Harian',
    date: '16 Februari – 30 April 2026',
    location: 'Workspace Masing-Masing Divisi',
    shortDescription:
      'Rutinitas harian peserta bersama tim inti divisi meliputi sinkronisasi pagi, pengerjaan deliverable mingguan, dan review progres bersama mentor.',
    fullDescription:
      'Setiap pagi peserta mengikuti sesi sinkronisasi singkat untuk memetakan target harian dan mengidentifikasi hambatan. Setelah itu, peserta mengerjakan tugas sesuai bidang—mulai dari pengembangan antarmuka web, perancangan konten visual, analisis data operasional, hingga penyusunan riset pengguna.',
    highlights: [
      'Sinkronisasi target harian 15 menit bersama mentor',
      'Pendampingan teknis langsung saat pengerjaan tugas',
      'Pengisian logbook capaian dan refleksi harian',
    ],
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 48,
  },
  {
    id: 'act-4',
    title: 'Kunjungan Lapangan & Observasi Operasional Mitra',
    category: 'Kegiatan Lapangan',
    date: '04 Maret 2026',
    location: 'Lokasi Mitra & Unit Operasional',
    shortDescription:
      'Observasi langsung proses operasional di lapangan untuk memahami alur layanan nyata, tantangan pengguna, serta peluang perbaikan sistem.',
    fullDescription:
      'Kegiatan lapangan memberikan perspektif langsung di luar ruang kantor. Peserta melakukan wawancara singkat, pencatatan alur kerja, dan dokumentasi temuan lapangan yang kemudian diolah menjadi rekomendasi solusi bersama tim divisi.',
    highlights: [
      'Observasi alur layanan langsung di lapangan',
      'Wawancara kebutuhan pengguna & tim operasional',
      'Penyusunan laporan temuan dan ide perbaikan',
    ],
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 36,
  },
  {
    id: 'act-5',
    title: 'Workshop Desain Sistem, Data & Pengembangan Diri',
    category: 'Pengembangan Kompetensi',
    date: '18 Maret 2026',
    location: 'Hybrid — Ruang Auditorium & Zoom',
    shortDescription:
      'Sesi peningkatan kapabilitas teknis dan soft skills menghadirkan praktisi industri untuk berbagi studi kasus terkini dan review portofolio peserta.',
    fullDescription:
      'Dirancang untuk memperluas wawasan peserta di luar tugas rutin harian. Peserta dapat memilih kelas sesuai minat, seperti UI/UX Design System, Frontend Engineering Best Practices, Data Storytelling, maupun Manajemen Karier Pasca-Magang.',
    highlights: [
      'Sesi bedah studi kasus bersama praktisi senior',
      'Klinik CV dan review portofolio interaktif',
      'Tanya jawab interaktif seputar tren industri',
    ],
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 48,
  },
  {
    id: 'act-6',
    title: 'Cross-Division Ideation & Sharing Session',
    category: 'Kolaborasi dan Diskusi',
    date: '08 April 2026',
    location: 'Creative Lounge Lantai 2',
    shortDescription:
      'Forum diskusi santai namun produktif antarpeserta lintas divisi untuk bertukar insight, memecahkan masalah bersama, dan merancang proyek kolaboratif.',
    fullDescription:
      'Melalui format diskusi kelompok terarah, peserta dari divisi teknologi, desain, konten, dan operasional saling berbagi perspektif. Hasil dari sesi ini melahirkan inisiatif dokumentasi terpadu dan prototipe solusi yang dipresentasikan pada akhir batch.',
    highlights: [
      'Brainstorming lintas divisi dengan metode design thinking',
      'Berbagi tantangan dan solusi kerja antarpeserta',
      'Penyusunan rencana showcase karya akhir Batch 3',
    ],
    image:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
    participantsCount: 44,
  },
];
