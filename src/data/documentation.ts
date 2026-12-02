import pembekalan1Img from '../assets/images/pembekalan-command-center-1.jpg';
import pembekalan2Img from '../assets/images/pembekalan-command-center-2.jpg';
import petaBidangImg from '../assets/images/peta-bidang-tanah.jpg';
import type { DocumentationCategory, DocumentationItem } from '../types';

export const documentationCategories: DocumentationCategory[] = [
  'Semua',
  'Kegiatan Harian',
  'Pembekalan',
];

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
    title: 'Pembekalan & Pengarahan Peserta Batch 3',
    category: 'Pembekalan',
    date: 'Nov 2026',
    caption:
      'Peserta MagangHub Batch 3 mengikuti sesi pengarahan dan pembekalan awal di ruang pertemuan Kantor BPN Sampang.',
    image: pembekalan1Img,
    aspect: 'landscape',
  },
  {
    id: 'doc-3',
    title: 'Sesi Koordinasi di Command Center Kantah Sampang',
    category: 'Pembekalan',
    date: 'Nov 2026',
    caption:
      'Peserta MagangHub Batch 3 menyimak arahan program dan tata tertib kerja di Command Center Kantor Pertanahan Kabupaten Sampang.',
    image: pembekalan2Img,
    aspect: 'landscape',
  },
];
