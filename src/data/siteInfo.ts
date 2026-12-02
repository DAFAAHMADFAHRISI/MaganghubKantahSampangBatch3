import type { AboutFeature, SiteInfo } from '../types';

export const siteInfo: SiteInfo = {
  brandName: 'MAGANGHUB',
  batchLabel: 'BATCH 3',
  tagline: 'Kolaborasi, Inovasi, dan Pengalaman Nyata Dunia Kerja',
  heroTitle: 'Ruang Tumbuh & Dokumentasi Perjalanan',
  heroHighlight: 'MagangHub Batch 3',
  heroSubtitle:
    'Platform informasi resmi yang merangkum seluruh rangkaian kegiatan, pelatihan kompetensi, kolaborasi lintas seksi, serta potret perjalanan inspiratif peserta MagangHub Batch 3 di Kantor BPN Sampang.',
  aboutSummary:
    'MagangHub adalah platform resmi Kementerian Ketenagakerjaan RI (MagangHub Kemnaker) yang memfasilitasi Program Pemagangan Nasional bagi fresh graduate perguruan tinggi untuk bekerja dan belajar langsung di perusahaan, BUMN, atau instansi mitra selama 6 bulan. Program ini terintegrasi dengan ekosistem SIAPkerja dan dirancang untuk menjembatani dunia pendidikan dengan industri.',
  contact: {
    email: 'halo.batch3@maganghub-placeholder.id',
    phone: '+62 812-0000-0003 (Placeholder)',
    address:
      'Jl. Jaksa Agung Suprapto No.1A, Rw. III, Gn. Sekar, Kec. Sampang, Kabupaten Sampang, Jawa Timur 69216',
    officeHours: 'Senin – Jumat, 08.00 – 17.00 WIB',
    instagramUrl: 'https://www.instagram.com/maganghub.kantahsampang/?hl=en',
    linkedinUrl: 'https://linkedin.com',
    youtubeUrl: 'https://youtube.com',
    portalUrl: 'https://example.com',
    absensiUrl: 'https://monev.maganghub.kemnaker.go.id/dashboard/riwayat',
    mapsUrl: 'https://maps.app.goo.gl/gbyhSQUxeJgPUXuw8',
  },
  stats: [
    { label: 'Peserta Aktif', value: '21' },
    { label: 'Divisi Penempatan', value: '6', suffix: ' Bidang' },
    { label: 'Agenda & Workshop', value: '24', suffix: '+' },
    { label: 'Institusi', value: '9', suffix: ' Kampus' },
  ],
};

export const aboutFeatures: AboutFeature[] = [
  {
    id: 'tujuan-program',
    badge: 'Tujuan Utama',
    title: 'Menjembatani Kampus & Industri',
    description:
      'Memberikan pengalaman kerja langsung yang relevan dengan kebutuhan industri modern agar peserta siap berkontribusi secara profesional.',
    iconName: 'target',
  },
  {
    id: 'manfaat-peserta',
    badge: 'Manfaat Nyata',
    title: 'Mentoring & Proyek Kolaboratif',
    description:
      'Setiap peserta didampingi mentor berpengalaman dalam menyelesaikan studi kasus nyata, mulai dari riset hingga implementasi.',
    iconName: 'sparkles',
  },
  {
    id: 'jejaring-profesional',
    badge: 'Nilai & Jejaring',
    title: 'Komunitas Lintas Disiplin',
    description:
      'Membangun jejaring profesional antarpeserta dari berbagai universitas, divisi teknologi, desain, komunikasi, hingga operasional.',
    iconName: 'users',
  },
  {
    id: 'sertifikasi-evaluasi',
    badge: 'Pengembangan Diri',
    title: 'Evaluasi Berbasis Portofolio',
    description:
      'Capaian peserta dinilai secara berkala melalui logbook terstruktur, presentasi capaian, dan portofolio karya akhir.',
    iconName: 'award',
  },
];
