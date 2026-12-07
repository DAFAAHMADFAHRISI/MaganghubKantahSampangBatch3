import kw456Img from '../assets/images/membangun-aplikasi-kw456.jpg';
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

const ulangTahunTemplate: Omit<ActivityItem, 'id'> = {
  title: 'Perayaan Ulang Tahun Bersama Peserta MagangHub Batch 3',
  category: 'Kolaborasi dan Diskusi',
  date: '30 November 2026',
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
};

const kw456Activity: ActivityItem = {
  id: 'act-kw456',
  title: 'Membangun Aplikasi KW456',
  category: 'Pengembangan Kompetensi',
  date: '2026',
  location: 'Kantor BPN Sampang',
  shortDescription:
    'Kegiatan perancangan dan pengembangan aplikasi KW456 oleh peserta MagangHub Batch 3 untuk mendukung digitalisasi dan pengelolaan data.',
  fullDescription:
    'Peserta MagangHub Batch 3 membangun aplikasi KW456 di Kantor BPN Sampang. Kegiatan ini mencakup perancangan struktur aplikasi, penulisan kode program, serta kolaborasi pengujian fitur untuk mendukung efektivitas kerja dan pengelolaan data secara digital.',
  highlights: [
    'Perancangan struktur dan alur kerja aplikasi KW456',
    'Implementasi kode dan pengembangan fitur aplikasi',
    'Kolaborasi tim dalam pengujian dan penyempurnaan sistem',
  ],
  image: kw456Img,
  participantsCount: 2,
};

export const activitiesData: ActivityItem[] = [
  kw456Activity,
  {
    id: 'act-ulang-tahun-1',
    ...ulangTahunTemplate,
  },
];
