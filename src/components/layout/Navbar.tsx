import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ClipboardCheck, LogIn, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../../data/siteInfo';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import { BrandLogo } from '../ui/BrandLogo';

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'dokumentasi', label: 'Dokumentasi' },
  { id: 'peserta', label: 'Peserta' },
  { id: 'kontak', label: 'Kontak' },
];

const sectionIds = ['beranda', 'tentang', 'kegiatan', 'dokumentasi', 'peserta', 'timeline', 'kontak'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(sectionIds, 160);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 py-3 shadow-sm shadow-slate-900/5 sm:bg-white/85 sm:backdrop-blur-xl'
          : 'bg-transparent py-4',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('beranda');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:rounded-xl"
          aria-label="MagangHub Batch 3 Beranda"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/90 p-1.5 shadow-xs sm:backdrop-blur-md lg:flex" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-sm shadow-blue-600/25"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop & Mobile Absensi CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={siteInfo.contact.absensiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-md sm:px-4 sm:py-2 sm:text-sm"
          >
            <ClipboardCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Absensi</span>
          </a>

          <a
            href="#timeline"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('timeline');
            }}
            className="hidden items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md xl:inline-flex"
          >
            <span>Timeline</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <Link
            to="/admin"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm lg:inline-flex"
          >
            <LogIn className="h-4 w-4" />
            <span>Login</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-xs backdrop-blur-md transition hover:bg-slate-100 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-slate-200 bg-white lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Navigasi Mobile">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors',
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-700 hover:bg-slate-100',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-blue-600" />}
                  </motion.a>
                );
              })}
              <a
                href={siteInfo.contact.absensiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-sm"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Absensi Magang</span>
              </a>
              <a
                href="#timeline"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('timeline');
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800"
              >
                <span>Lihat Timeline Program</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
              >
                <LogIn className="h-4 w-4" />
                <span>Login Admin</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
