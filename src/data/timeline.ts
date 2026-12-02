import type { TimelineStep } from '../types';

export const timelineData: TimelineStep[] = [
  {
    id: 'tl-1',
    stepNumber: '01',
    title: 'Pendaftaran dan Seleksi',
    period: '05 – 20 Januari 2026',
    status: 'completed',
    description:
      'Tahap penjaringan calon peserta dari berbagai perguruan tinggi melalui seleksi administrasi, portofolio, dan wawancara minat divisi.',
    deliverables: ['Verifikasi berkas & CV', 'Wawancara kompetensi dasar', 'Pemetaan minat divisi'],
  },
  {
    id: 'tl-2',
    stepNumber: '02',
    title: 'Pengumuman Peserta',
    period: '25 Januari 2026',
    status: 'completed',
    description:
      'Penetapan resmi 21 peserta terpilih MagangHub Batch 3 beserta pembagian divisi penempatan dan mentor pendamping.',
    deliverables: ['Surat penetapan peserta', 'Pembagian kelompok mentor', 'Akses kanal komunikasi resmi'],
  },
  {
    id: 'tl-3',
    stepNumber: '03',
    title: 'Pembekalan',
    period: '02 – 09 Februari 2026',
    status: 'completed',
    description:
      'Rangkaian bootcamp intensif mengenai budaya kerja profesional, etika komunikasi, manajemen proyek Agile, serta keselamatan kerja.',
    deliverables: ['Workshop Agile & tools kerja', 'Materi etika profesional', 'Pre-test kesiapan program'],
  },
  {
    id: 'tl-4',
    stepNumber: '04',
    title: 'Pengenalan Lingkungan Kerja',
    period: '10 – 14 Februari 2026',
    status: 'completed',
    description:
      'Orientasi langsung di unit kerja masing-masing, pengenalan alur operasional tim, serta penyusunan target pembelajaran individu.',
    deliverables: ['Tur unit kerja & fasilitas', 'Sesi 1-on-1 dengan mentor', 'Rencana kerja 3 bulan'],
  },
  {
    id: 'tl-5',
    stepNumber: '05',
    title: 'Pelaksanaan Magang',
    period: '16 Februari – 30 April 2026',
    status: 'active',
    description:
      'Periode inti pelaksanaan proyek nyata di tiap divisi, kegiatan lapangan, kolaborasi lintas tim, serta pengisian dokumentasi berkala.',
    deliverables: ['Eksekusi proyek divisi', 'Kegiatan lapangan & workshop', 'Review progres mingguan'],
  },
  {
    id: 'tl-6',
    stepNumber: '06',
    title: 'Evaluasi dan Penutupan',
    period: '04 – 15 Mei 2026',
    status: 'upcoming',
    description:
      'Presentasi karya akhir peserta, evaluasi capaian kompetensi bersama mentor, penyerahan sertifikat, dan malam apresiasi Batch 3.',
    deliverables: ['Final Showcase & Demo Day', 'Penilaian portofolio akhir', 'Sertifikat & kelulusan Batch 3'],
  },
];
