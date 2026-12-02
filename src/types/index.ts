export type ActivityCategory =
  | 'Semua'
  | 'Kegiatan Harian'
  | 'Pelatihan dan Pembekalan'
  | 'Pengenalan Lingkungan Kerja'
  | 'Kegiatan Lapangan'
  | 'Pengembangan Kompetensi'
  | 'Kolaborasi dan Diskusi';

export interface ActivityItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'Semua'>;
  date: string;
  location: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  participantsCount: number;
}

export type DocumentationCategory =
  | 'Semua'
  | 'Pembekalan'
  | 'Kegiatan Harian'
  | 'Lapangan'
  | 'Kolaborasi'
  | 'Presentasi';

export interface DocumentationItem {
  id: string;
  title: string;
  category: Exclude<DocumentationCategory, 'Semua'>;
  date: string;
  caption: string;
  image: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface ParticipantItem {
  id: string;
  name: string;
  institution: string;
  division: string;
  role: string;
  bio: string;
  avatar?: string;
  skills: string[];
}

export type TimelineStatus = 'completed' | 'active' | 'upcoming';

export interface TimelineStep {
  id: string;
  stepNumber: string;
  title: string;
  period: string;
  startDate: string;
  endDate: string;
  status: TimelineStatus;
  description: string;
  deliverables: string[];
}

export interface AboutFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'target' | 'sparkles' | 'users' | 'award' | 'compass' | 'layers';
  badge: string;
}

export interface SiteInfo {
  brandName: string;
  batchLabel: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  aboutSummary: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    officeHours: string;
    instagramUrl: string;
    linkedinUrl: string;
    youtubeUrl: string;
    portalUrl: string;
    absensiUrl: string;
    mapsUrl: string;
  };
  stats: {
    label: string;
    value: string;
    suffix?: string;
  }[];
}
