import { FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import { siteInfo } from '../../data/siteInfo';
import { BrandLogo } from '../ui/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

const quickLinks = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'dokumentasi', label: 'Dokumentasi' },
  { id: 'peserta', label: 'Peserta' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'kontak', label: 'Kontak' },
];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Platform informasi dan dokumentasi perjalanan kegiatan peserta MagangHub Batch 3 di
              Kantor BPN Sampang — merangkum proses belajar, kolaborasi, serta karya nyata selama
              program berlangsung.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteInfo.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href={siteInfo.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href={siteInfo.contact.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Navigasi Website
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteInfo.contact.absensiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  Absensi Magang ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Informasi Program
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Periode Batch 3:
              <br />
              <span className="font-semibold text-white">16 Nov 2026 – 15 Mei 2027</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Seluruh data peserta, kegiatan, dan kontak pada versi awal ini menggunakan mock data
              yang mudah diperbarui melalui folder <code className="text-cyan-400">src/data/</code>.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} MAGANGHUB BATCH 3. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan React, TypeScript, Tailwind CSS &amp; Motion.</p>
        </div>
      </div>
    </footer>
  );
}
