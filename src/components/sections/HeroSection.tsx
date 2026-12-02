import { motion } from 'motion/react';
import { ArrowRight, Calendar, Camera, ClipboardCheck, Sparkles, Users } from 'lucide-react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { siteInfo } from '../../data/siteInfo';

const heroSlides = [
  {
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    label: 'Kolaborasi Lintas Divisi',
    caption: 'Sesi ideation & diskusi tim kreatif Batch 3',
  },
  {
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    label: 'Pelatihan & Pembekalan',
    caption: 'Bootcamp Agile & komunikasi profesional',
  },
  {
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    label: 'Mentoring Intensif',
    caption: 'Pendampingan langsung bersama praktisi industri',
  },
];

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="beranda"
      className="bg-mesh-hero relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Background Dot Grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />

      {/* Decorative Gradient Orbs */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-700 uppercase shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>MAGANGHUB BATCH 3 • KANTOR BPN SAMPANG</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 font-display text-3xl leading-[1.14] font-extrabold tracking-tight text-slate-900 sm:mt-6 sm:text-5xl lg:text-[3.4rem]"
            >
              {siteInfo.heroTitle}{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                {siteInfo.heroHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {siteInfo.heroSubtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('kegiatan')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 sm:w-auto"
              >
                <span>Jelajahi Kegiatan</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('tentang')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 sm:w-auto"
              >
                <span>Tentang Program</span>
              </button>

              <a
                href={siteInfo.contact.absensiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-6 py-3.5 text-sm font-semibold text-emerald-700 shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-100 sm:w-auto"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Absensi Magang</span>
              </a>
            </motion.div>

            {/* Quick Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-4"
            >
              {siteInfo.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {stat.value}
                    {stat.suffix && (
                      <span className="text-base font-bold text-blue-600">{stat.suffix}</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual Showcase with Swiper + Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-white/80 bg-white/70 p-2.5 shadow-2xl shadow-blue-950/10 backdrop-blur-md">
              <div className="overflow-hidden rounded-2xl">
                <Swiper
                  modules={[Autoplay, Pagination, EffectFade]}
                  effect="fade"
                  autoplay={{ delay: 4200, disableOnInteraction: false }}
                  pagination={{ clickable: true }}
                  loop
                  className="aspect-[4/3] w-full"
                >
                  {heroSlides.map((slide) => (
                    <SwiperSlide key={slide.label} className="relative">
                      <img
                        src={slide.image}
                        alt={slide.caption}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      <div className="absolute right-4 bottom-7 left-4 text-white sm:right-5 sm:bottom-8 sm:left-5">
                        <span className="inline-block rounded-full bg-blue-500/90 px-3 py-1 text-[10px] font-semibold tracking-wide uppercase backdrop-blur-sm sm:text-[11px]">
                          {slide.label}
                        </span>
                        <p className="mt-1.5 font-display text-base font-bold sm:mt-2 sm:text-xl">
                          {slide.caption}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

            {/* Floating Decorative Card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -right-2 hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:flex sm:items-center sm:gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Galeri Aktif</p>
                <p className="text-[11px] text-slate-500">Dokumentasi Terkini</p>
              </div>
            </motion.div>

            {/* Floating Decorative Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:flex sm:items-center sm:gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">21 Talenta Muda</p>
                <div className="flex items-center gap-1 text-[11px] text-slate-500">
                  <Calendar className="h-3 w-3 text-blue-500" />
                  <span>16 Nov 2026 – 15 Mei 2027</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
