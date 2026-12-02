import type { TimelineStep } from '../types';

export const PROGRAM_START_DATE = '2026-11-16';
export const PROGRAM_END_DATE = '2027-05-15';

export const timelineData: TimelineStep[] = [
  {
    id: 'tl-1',
    stepNumber: '01',
    title: 'Periode 1 — Orientasi & Adaptasi Lingkungan Kerja',
    period: '16 Nov 2026 – 15 Des 2026',
    startDate: '2026-11-16',
    endDate: '2026-12-15',
    status: 'active',
    description:
      'Awal pelaksanaan MagangHub Batch 3 di Kantor BPN Sampang. Penetapan 21 peserta terpilih, pembekalan budaya kerja, pengenalan struktur seksi, serta adaptasi tugas harian.',
    deliverables: ['Onboarding Kantor BPN Sampang', 'Pembagian bidang penempatan', 'Logbook harian & laporan Periode 1'],
  },
  {
    id: 'tl-2',
    stepNumber: '02',
    title: 'Periode 2 — Pendalaman Tugas & Administrasi Pertanahan',
    period: '16 Des 2026 – 15 Jan 2027',
    startDate: '2026-12-16',
    endDate: '2027-01-15',
    status: 'upcoming',
    description:
      'Peserta mulai mendalami alur pelayanan publik, pengelolaan arsip/dokumen pertanahan, serta pendampingan teknis bersama pembimbing di masing-masing seksi.',
    deliverables: ['Pendampingan layanan & administrasi', 'Dokumentasi kegiatan bulanan', 'Evaluasi progres Periode 2'],
  },
  {
    id: 'tl-3',
    stepNumber: '03',
    title: 'Periode 3 — Penguatan Kompetensi & Kolaborasi Bidang',
    period: '16 Jan 2027 – 15 Feb 2027',
    startDate: '2027-01-16',
    endDate: '2027-02-15',
    status: 'upcoming',
    description:
      'Peningkatan kapabilitas kerja melalui kolaborasi lintas bidang, dukungan digitalisasi data, serta keterlibatan aktif dalam agenda operasional kantor.',
    deliverables: ['Kolaborasi lintas seksi', 'Dukungan digitalisasi & pelaporan', 'Review mentor Periode 3'],
  },
  {
    id: 'tl-4',
    stepNumber: '04',
    title: 'Periode 4 — Kegiatan Lapangan & Optimalisasi Layanan',
    period: '16 Feb 2027 – 15 Mar 2027',
    startDate: '2027-02-16',
    endDate: '2027-03-15',
    status: 'upcoming',
    description:
      'Keterlibatan dalam kegiatan lapangan, observasi layanan masyarakat, serta penyusunan inisiatif perbaikan alur kerja yang efektif dan komunikatif.',
    deliverables: ['Dokumentasi kegiatan lapangan', 'Inisiatif dukungan layanan', 'Laporan capaian Periode 4'],
  },
  {
    id: 'tl-5',
    stepNumber: '05',
    title: 'Periode 5 — Pemantapan Proyek & Penyusunan Portofolio',
    period: '16 Mar 2027 – 15 Apr 2027',
    startDate: '2027-03-16',
    endDate: '2027-04-15',
    status: 'upcoming',
    description:
      'Tahap pematangan seluruh kontribusi peserta selama magang, penyusunan rekapitulasi dokumentasi, dan persiapan laporan akhir kegiatan Batch 3.',
    deliverables: ['Finalisasi proyek & tugas bidang', 'Rekap dokumentasi Batch 3', 'Draf laporan akhir magang'],
  },
  {
    id: 'tl-6',
    stepNumber: '06',
    title: 'Periode 6 — Evaluasi Akhir & Penutupan Program',
    period: '16 Apr 2027 – 15 Mei 2027',
    startDate: '2027-04-16',
    endDate: '2027-05-15',
    status: 'upcoming',
    description:
      'Evaluasi akhir capaian peserta bersama pembimbing Kantor BPN Sampang, penyelesaian laporan monev Kemnaker, serta penutupan resmi MagangHub Batch 3.',
    deliverables: ['Evaluasi akhir & presentasi', 'Finalisasi laporan Monev', 'Penutupan & sertifikat Batch 3'],
  },
];
