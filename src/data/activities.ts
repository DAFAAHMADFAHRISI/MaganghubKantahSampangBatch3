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

export const activitiesData: ActivityItem[] = Array.from({ length: 6 }, (_, index) => ({
  id: `act-ulang-tahun-${index + 1}`,
  ...ulangTahunTemplate,
}));
