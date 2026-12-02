import type { TimelineStep } from '../types';

export const PROGRAM_START_DATE = '2026-11-16';
export const PROGRAM_END_DATE = '2027-05-15';

export const timelineData: TimelineStep[] = [
  {
    id: 'tl-1',
    stepNumber: '01',
    title: 'Periode 1 — Pengenalan Sistem KKP, Peta Kerja & Perangkat TI',
    period: '16 Nov 2026 – 15 Des 2026',
    startDate: '2026-11-16',
    endDate: '2026-12-15',
    status: 'active',
    description:
      'Adaptasi lingkungan Kantor BPN Sampang, pengenalan data KKP untuk identifikasi awal bidang tanah KW 4, 5, 6, serta orientasi pengelolaan sistem TI (pemeliharaan perangkat keras/lunak dan dukungan teknis pengguna).',
    deliverables: [
      'Orientasi KKP & Peta Kerja',
      'Pemeliharaan Hardware & Software',
      'Dukungan Teknis Pengguna Awal',
    ],
  },
  {
    id: 'tl-2',
    stepNumber: '02',
    title: 'Periode 2 — Pengumpulan Data Spasial & Pengelolaan Jaringan',
    period: '16 Des 2026 – 15 Jan 2027',
    startDate: '2026-12-16',
    endDate: '2027-01-15',
    status: 'upcoming',
    description:
      'Pelaksanaan pengumpulan data spasial bidang tanah melalui pengukuran terestris dan ploting menggunakan GPS handheld atau aplikasi mobile (Avenza Maps, Locus), disertai dukungan pengelolaan jaringan kantor.',
    deliverables: [
      'Pengukuran Terestris & Ploting GPS',
      'Aplikasi Mobile (Avenza Maps, Locus)',
      'Pengelolaan Jaringan & Perangkat TI',
    ],
  },
  {
    id: 'tl-3',
    stepNumber: '03',
    title: 'Periode 3 — Deliniasi Batas, Geotagging & Dukungan Teknis TI',
    period: '16 Jan 2027 – 15 Feb 2027',
    startDate: '2027-01-16',
    endDate: '2027-02-15',
    status: 'upcoming',
    description:
      'Melakukan deliniasi batas bidang tanah pada peta kerja serta pengambilan titik koordinat (geotagging) dan foto geotag bidang tanah, dibarengi pemeliharaan sistem TI serta dukungan teknis pengguna.',
    deliverables: [
      'Deliniasi Batas pada Peta Kerja',
      'Pengambilan Titik & Foto Geotagging',
      'Troubleshooting & Support Pengguna',
    ],
  },
  {
    id: 'tl-4',
    stepNumber: '04',
    title: 'Periode 4 — Inventarisasi KW 4, 5, 6 & Pengolahan Data GIS',
    period: '16 Feb 2027 – 15 Mar 2027',
    startDate: '2027-02-16',
    endDate: '2027-03-15',
    status: 'upcoming',
    description:
      'Identifikasi dan inventarisasi bidang tanah kategori KW 4, 5, 6 berdasarkan data KKP, serta mengolah data spasial hasil survei (overlay, editing, topologi) menggunakan software GIS.',
    deliverables: [
      'Inventarisasi Bidang Tanah KW 4, 5, 6',
      'Overlay, Editing & Topologi GIS',
      'Pemeliharaan Sistem & Jaringan',
    ],
  },
  {
    id: 'tl-5',
    stepNumber: '05',
    title: 'Periode 5 — Penyusunan Geodatabase & Aplikasi Sederhana',
    period: '16 Mar 2027 – 15 Apr 2027',
    startDate: '2027-03-16',
    endDate: '2027-04-15',
    status: 'upcoming',
    description:
      'Membantu penyusunan geodatabase dari hasil pemutakhiran data spasial di software GIS, serta membantu pengembangan aplikasi sederhana untuk mendukung kebutuhan operasional dan pelaporan.',
    deliverables: [
      'Penyusunan Geodatabase Spasial',
      'Pengembangan Aplikasi Sederhana',
      'Validasi Pemutakhiran Data KKP',
    ],
  },
  {
    id: 'tl-6',
    stepNumber: '06',
    title: 'Periode 6 — Pelaporan Pemutakhiran Data, Evaluasi & Penutupan',
    period: '16 Apr 2027 – 15 Mei 2027',
    startDate: '2027-04-16',
    endDate: '2027-05-15',
    status: 'upcoming',
    description:
      'Finalisasi pelaporan hasil pemutakhiran data dan geodatabase, evaluasi dukungan pengelolaan sistem TI serta aplikasi sederhana, penyelesaian laporan Monev Kemnaker, dan penutupan Batch 3.',
    deliverables: [
      'Laporan Pemutakhiran Data & Geodatabase',
      'Evaluasi Sistem TI & Aplikasi',
      'Finalisasi Monev & Penutupan Batch 3',
    ],
  },
];
