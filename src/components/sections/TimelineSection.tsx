import { motion } from 'motion/react';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { fadeInUp, viewportConfig } from '../../animations/variants';
import { timelineData } from '../../data/timeline';
import type { TimelineStatus } from '../../types';
import { cn } from '../../utils/cn';
import { SectionHeader } from '../ui/SectionHeader';

const statusMeta: Record<
  TimelineStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    label: 'Selesai',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  active: {
    label: 'Sedang Berjalan',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClass: 'bg-blue-600',
  },
  upcoming: {
    label: 'Mendatang',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
};

export function TimelineSection() {
  const [activeId, setActiveId] = useState<string>('tl-5');

  return (
    <section id="timeline" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Alur Perjalanan"
          title="Timeline Program"
          highlight="MagangHub Batch 3"
          subtitle="Tahapan terstruktur mulai dari proses seleksi, pembekalan, pelaksanaan proyek, hingga evaluasi akhir program."
        />

        <div className="relative mt-14">
          {/* Vertical Spine on Desktop */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-6 hidden w-0.5 bg-gradient-to-b from-blue-600 via-cyan-400 to-slate-200 md:left-1/2 md:block md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {timelineData.map((step, index) => {
              const isEven = index % 2 === 0;
              const isSelected = activeId === step.id;
              const meta = statusMeta[step.status];

              return (
                <motion.div
                  key={step.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className={cn(
                    'relative flex flex-col md:flex-row md:items-center',
                    isEven ? 'md:justify-start' : 'md:justify-end',
                  )}
                >
                  {/* Center Node */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'absolute left-6 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white font-display text-xs font-extrabold text-white shadow-md md:left-1/2 md:flex',
                      step.status === 'active'
                        ? 'bg-gradient-to-br from-blue-600 to-cyan-500 ring-4 ring-blue-100'
                        : step.status === 'completed'
                          ? 'bg-emerald-500'
                          : 'bg-slate-400',
                    )}
                  >
                    {step.stepNumber}
                  </div>

                  {/* Card */}
                  <div
                    className={cn(
                      'w-full md:w-[calc(50%-2.5rem)]',
                      isEven ? 'md:pr-2' : 'md:pl-2',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(step.id)}
                      className={cn(
                        'w-full rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:p-6',
                        isSelected
                          ? 'border-blue-300 bg-gradient-to-br from-white to-blue-50/70 shadow-lg shadow-blue-950/8'
                          : 'border-slate-200/90 bg-white shadow-xs hover:border-blue-200 hover:shadow-md',
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600">
                          <Clock className="h-3.5 w-3.5" />
                          {step.period}
                        </span>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                            meta.badgeClass,
                          )}
                        >
                          <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)} />
                          {meta.label}
                        </span>
                      </div>

                      <h3 className="mt-3 flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-blue-700 md:hidden">
                          {step.stepNumber}
                        </span>
                        <span>{step.title}</span>
                        {step.status === 'active' && (
                          <Sparkles className="h-4 w-4 text-amber-500" />
                        )}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5">
                        {step.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                          >
                            <CheckCircle2 className="h-3 w-3 text-blue-600" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
