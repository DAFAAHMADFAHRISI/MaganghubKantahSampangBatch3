import petaBidangImg from '../assets/images/peta-bidang-tanah.jpg';
import type { DocumentationCategory, DocumentationItem } from '../types';

export const documentationCategories: DocumentationCategory[] = [
  'Semua',
  'Pembekalan',
  'Kegiatan Harian',
  'Lapangan',
  'Kolaborasi',
  'Presentasi',
];

/**
 * Catatan: Ganti URL `image` pada array di bawah dengan path aset lokal
 * (misal `/images/dokumentasi-1.jpg` atau import dari `src/assets/images/`)
 * ketika foto dokumentasi asli MagangHub Batch 3 sudah tersedia.
 */
export const documentationData: DocumentationItem[] = [
  {
    id: 'doc-1',
    title: 'Pemetaan & Deliniasi Peta Kerja Bidang Tanah',
    category: 'Kegiatan Harian',
    date: '2026',
    caption:
      'Dokumentasi pekerjaan pemetaan bidang tanah, deliniasi batas, serta pengolahan data spasial di Kantor BPN Sampang.',
    image: petaBidangImg,
    aspect: 'landscape',
  },
  {
    id: 'doc-2',
    title: 'Diskusi Desain & Wireframing Tim Produk',
    category: 'Kolaborasi',
    date: '14 Feb 2026',
    caption: 'Kolaborasi peserta UI/UX dan Frontend dalam menyusun alur antarmuka pengguna.',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=750&q=75',
    aspect: 'portrait',
  },
  {
    id: 'doc-3',
    title: 'Daily Briefing Pagi Bersama Mentor',
    category: 'Kegiatan Harian',
    date: '20 Feb 2026',
    caption: 'Sinkronisasi progres tugas mingguan dan pembahasan target proyek harian.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=750&q=75',
    aspect: 'landscape',
  },
  {
    id: 'doc-4',
    title: 'Observasi & Dokumentasi Kegiatan Lapangan',
    category: 'Lapangan',
    date: '04 Mar 2026',
    caption: 'Peserta meninjau langsung proses operasional mitra dan mencatat masukan pengguna.',
    image:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=750&q=75',
    aspect: 'square',
  },
  {
    id: 'doc-5',
    title: 'Workshop Peningkatan Kompetensi Digital',
    category: 'Pembekalan',
    date: '18 Mar 2026',
    caption: 'Sesi praktik langsung bersama narasumber industri untuk mengasah keterampilan teknis.',
    image:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=750&q=75',
    aspect: 'landscape',
  },
  {
    id: 'doc-6',
    title: 'Sesi Coding & Code Review Lintas Tim',
    category: 'Kegiatan Harian',
    date: '27 Mar 2026',
    caption: 'Suasana kerja kolaboratif saat melakukan review komponen aplikasi secara bersama-sama.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=750&q=75',
    aspect: 'landscape',
  },
  {
    id: 'doc-7',
    title: 'Presentasi Progres Tengah Program',
    category: 'Presentasi',
    date: '10 Apr 2026',
    caption: 'Pemaparan capaian proyek tengah semester di hadapan mentor dan koordinator program.',
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=750&q=75',
    aspect: 'portrait',
  },
  {
    id: 'doc-8',
    title: 'Brainstorming Solusi Kreatif Batch 3',
    category: 'Kolaborasi',
    date: '17 Apr 2026',
    caption: 'Pertukaran ide antarpeserta dalam sesi ideation untuk menyempurnakan proyek akhir.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f9b2?auto=format&fit=crop&w=750&q=75',
    aspect: 'square',
  },
  {
    id: 'doc-9',
    title: 'Kunjungan & Koordinasi Tim Lapangan',
    category: 'Lapangan',
    date: '24 Apr 2026',
    caption: 'Dokumentasi bersama tim operasional setelah menyelesaikan rangkaian uji coba lapangan.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=750&q=75',
    aspect: 'landscape',
  },
];
