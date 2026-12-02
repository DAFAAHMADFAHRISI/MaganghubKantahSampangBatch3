import { motion } from 'motion/react';
import { Award, Compass, Layers, Sparkles, Target, Users } from 'lucide-react';
import { fadeInUp, staggerContainer, viewportConfig } from '../../animations/variants';
import { aboutFeatures } from '../../data/siteInfo';
import type { AboutFeature } from '../../types';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<AboutFeature['iconName'], typeof Target> = {
  target: Target,
  sparkles: Sparkles,
  users: Users,
  award: Award,
  compass: Compass,
  layers: Layers,
};

export function AboutSection() {
  return (
    <section id="tentang" className="relative bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Tentang Program"
          title="Mengenal Lebih Dekat"
          highlight="MagangHub Batch 3"
          subtitle={
            <>
              MagangHub adalah platform resmi Kementerian Ketenagakerjaan RI (
              <a
                href="https://maganghub.kemnaker.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-700"
              >
                MagangHub Kemnaker
              </a>
              ) yang memfasilitasi Program Pemagangan Nasional bagi fresh graduate perguruan
              tinggi untuk bekerja dan belajar langsung di perusahaan, BUMN, atau instansi mitra
              selama 6 bulan. Program ini terintegrasi dengan ekosistem SIAPkerja dan dirancang
              untuk menjembatani dunia pendidikan dengan industri.
            </>
          }
        />

        {/* Highlight Banner */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-10 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 p-6 text-white shadow-xl sm:mt-12 sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                Nilai & Pengalaman Peserta
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                Lebih dari Sekadar Magang — Tempat Membangun Karakter, Karya, dan Jejaring
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                Pada pelaksanaan Batch 3 di Kantor BPN Sampang, setiap peserta terlibat langsung
                mendukung aktivitas kerja serta berkolaborasi lintas bidang di lingkungan Kantor
                Pertanahan Kabupaten Sampang. Seluruh proses pembelajaran terdokumentasi secara rapi
                sebagai rekam jejak profesional yang siap dibawa ke jenjang karier berikutnya.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5">
              {[
                { title: 'Proyek Nyata', desc: 'Terlibat langsung dalam inisiatif tim' },
                { title: 'Mentor Aktif', desc: 'Review & feedback berkala' },
                { title: 'Soft Skills', desc: 'Public speaking & teamwork' },
                { title: 'Portofolio', desc: 'Karya terdokumentasi di akhir batch' },
              ].map((pill) => (
                <div
                  key={pill.title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition hover:bg-white/15"
                >
                  <p className="font-display text-sm font-bold text-white">{pill.title}</p>
                  <p className="mt-1 text-xs text-blue-100/80">{pill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4 Feature Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {aboutFeatures.map((feature) => {
            const Icon = iconMap[feature.iconName];
            return (
              <motion.div
                key={feature.id}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-xs transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20 transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
