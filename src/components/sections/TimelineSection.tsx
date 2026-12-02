import { motion } from 'motion/react';
import { CalendarDays, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { fadeInUp, viewportConfig } from '../../animations/variants';
import { PROGRAM_END_DATE, PROGRAM_START_DATE, timelineData } from '../../data/timeline';
import type { TimelineStatus } from '../../types';
import { cn } from '../../utils/cn';
import { SectionHeader } from '../ui/SectionHeader';

const TODAY = new Date();

function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function getDynamicStatus(startDate: string, endDate: string, now: Date): TimelineStatus {
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const start = parseLocalDate(startDate).getTime();
  const end = parseLocalDate(endDate).getTime();

  if (todayMidnight > end) return 'completed';
  if (todayMidnight >= start && todayMidnight <= end) return 'active';
  return 'upcoming';
}

function getProgramProgressPercent(now: Date): number {
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const start = parseLocalDate(PROGRAM_START_DATE).getTime();
  const end = parseLocalDate(PROGRAM_END_DATE).getTime();

  if (todayMidnight <= start) return 0;
  if (todayMidnight >= end) return 100;
  return Math.round(((todayMidnight - start) / (end - start)) * 100);
}

const FORMATTED_TODAY = TODAY.toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const PROGRESS_PERCENT = getProgramProgressPercent(TODAY);

const computedTimeline = timelineData.map((step) => ({
  ...step,
  liveStatus: getDynamicStatus(step.startDate, step.endDate, TODAY),
}));

const defaultActiveStep =
  computedTimeline.find((s) => s.liveStatus === 'active')?.id ??
  computedTimeline[0]?.id ??
  'tl-1';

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
  const [activeId, setActiveId] = useState<string>(defaultActiveStep);

  return (
    <section id="timeline" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Alur Perjalanan"
          title="Timeline Program"
          highlight="MagangHub Batch 3"
          subtitle="Periode 1 hingga Periode 6 (16 November 2026 – 15 Mei 2027) dengan garis progres yang menyesuaikan hingga tanggal hari ini."
        />

        {/* Progress Bar s.d. Hari Ini */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto mt-10 max-w-3xl rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/70 p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold sm:text-sm">
            <span className="inline-flex items-center gap-2 text-slate-700">
              <CalendarDays className="h-4 w-4 text-blue-600" />
              <span>Hari Ini: {FORMATTED_TODAY}</span>
            </span>
            <span className="rounded-full bg-blue-600 px-3 py-0.5 text-xs font-bold text-white">
              Progres {PROGRESS_PERCENT}%
            </span>
          </div>

          <div className="relative mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-200/90">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${Math.max(PROGRESS_PERCENT, 3)}%` }}
              viewport={viewportConfig}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400"
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] font-medium text-slate-500 sm:text-xs">
            <span>Mulai: 16 Nov 2026 (Periode 1)</span>
            <span>Selesai: 15 Mei 2027 (Periode 6)</span>
          </div>
        </motion.div>

        <div className="relative mt-14">
          {/* Vertical Spine Track on Desktop */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-6 hidden w-1 -translate-x-1/2 overflow-hidden rounded-full bg-slate-200 md:left-1/2 md:block"
          >
            {/* Dynamic Filled Line up to Today's Date */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${Math.max(PROGRESS_PERCENT, 4)}%` }}
              viewport={viewportConfig}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-full bg-gradient-to-b from-blue-600 via-blue-500 to-cyan-400"
            />
          </div>

          <div className="space-y-8">
            {computedTimeline.map((step, index) => {
              const isEven = index % 2 === 0;
              const isSelected = activeId === step.id;
              const meta = statusMeta[step.liveStatus];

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
                      step.liveStatus === 'active'
                        ? 'bg-gradient-to-br from-blue-600 to-cyan-500 ring-4 ring-blue-100'
                        : step.liveStatus === 'completed'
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
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-blue-700 md:hidden">
                          {step.stepNumber}
                        </span>
                        <span>{step.title}</span>
                        {step.liveStatus === 'active' && (
                          <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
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
