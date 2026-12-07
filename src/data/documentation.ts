import fotoBersamaImg from '../assets/images/foto-bersama-bpn-sampang.jpg';
import makanBersama1Img from '../assets/images/makan-bersama-batch3-1.jpg';
import makanBersama2Img from '../assets/images/makan-bersama-batch3-2.jpg';
import pembekalan1Img from '../assets/images/pembekalan-command-center-1.jpg';
import pembekalan2Img from '../assets/images/pembekalan-command-center-2.jpg';
import petaBidangImg from '../assets/images/peta-bidang-tanah.jpg';
import type { DocumentationCategory, DocumentationItem } from '../types';

export const documentationCategories: DocumentationCategory[] = [
  'Semua',
  'Kegiatan Harian',
  'Pembekalan',
  'Kolaborasi',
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
  {
    id: 'doc-4',
    title: 'Foto Bersama Peserta MagangHub Batch 3 di Kantah Kab. Sampang',
    category: 'Kolaborasi',
    date: '2026',
    caption:
      'Foto bersama seluruh peserta MagangHub Batch 3 di halaman depan Kantor Pertanahan (ATR/BPN) Kabupaten Sampang.',
    image: fotoBersamaImg,
    aspect: 'landscape',
  },
  {
    id: 'doc-5',
    title: 'Makan Bersama Peserta MagangHub Batch 3',
    category: 'Kolaborasi',
    date: '2026',
    caption:
      'Momen kebersamaan peserta MagangHub Batch 3 saat makan bersama di sela-sela aktivitas magang di Kantor BPN Sampang.',
    image: makanBersama1Img,
    aspect: 'landscape',
  },
  {
    id: 'doc-6',
    title: 'Kebersamaan di Ruang Pertemuan Kantah Kab. Sampang',
    category: 'Kolaborasi',
    date: '2026',
    caption:
      'Suasana hangat makan bersama peserta MagangHub Batch 3 di ruang pertemuan Kantor Pertanahan Kabupaten Sampang.',
    image: makanBersama2Img,
    aspect: 'landscape',
  },
];
