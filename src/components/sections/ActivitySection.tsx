import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { activitiesData, activityCategories } from '../../data/activities';
import { fetchPublicActivities } from '../../services/portfolioService';
import type { ActivityCategory, ActivityItem } from '../../types';
import { cn } from '../../utils/cn';
import { ActivityCard } from '../cards/ActivityCard';
import { SectionHeader } from '../ui/SectionHeader';

export function ActivitySection() {
  const [activities, setActivities] = useState<ActivityItem[]>(activitiesData);
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('Semua');
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicActivities().then((items) => {
      if (active) setActivities(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredActivities =
    selectedCategory === 'Semua'
      ? activities
      : activities.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeActivity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveActivity(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeActivity]);

  return (
    <section id="kegiatan" className="relative bg-slate-50 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Agenda & Kegiatan"
          title="Rangkaian Kegiatan"
          highlight="Batch 3"
          subtitle="Mulai dari orientasi lingkungan kerja, pelatihan intensif, aktivitas harian, hingga kunjungan lapangan yang membentuk pengalaman belajar menyeluruh."
        />

        {/* Category Filter Pills */}
        <div className="no-scrollbar -mx-4 mt-8 flex items-center gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
          {activityCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm',
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700',
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Activities Grid */}
        {filteredActivities.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-slate-800">
              Belum ada kegiatan pada kategori ini
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Silakan pilih kategori lain untuk melihat agenda MagangHub Batch 3.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onSelect={setActiveActivity}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Activity Detail Modal */}
      <AnimatePresence>
        {activeActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveActivity(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="activity-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src={activeActivity.image}
                  alt={activeActivity.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveActivity(null)}
                  aria-label="Tutup detail kegiatan"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-md transition hover:bg-slate-950"
                >
                  <X className="h-5 w-5" />
                </button>
                <span className="absolute bottom-4 left-4 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                  {activeActivity.category}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="activity-modal-title"
                  className="font-display text-2xl font-extrabold text-slate-900"
                >
                  {activeActivity.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-4 border-b border-slate-100 pb-4 text-xs font-medium text-slate-600 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    {activeActivity.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    {activeActivity.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-blue-600" />
                    {activeActivity.participantsCount} Peserta Terlibat
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeActivity.fullDescription}
                </p>

                <div className="mt-6 rounded-2xl bg-blue-50/70 p-5">
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    Poin Utama Kegiatan
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeActivity.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveActivity(null)}
                    className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
