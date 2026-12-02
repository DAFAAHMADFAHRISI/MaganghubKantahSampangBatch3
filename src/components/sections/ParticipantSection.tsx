import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { participantsData } from '../../data/participants';
import { cn } from '../../utils/cn';
import { ParticipantCard } from '../cards/ParticipantCard';
import { SectionHeader } from '../ui/SectionHeader';

export function ParticipantSection() {
  const [selectedDivision, setSelectedDivision] = useState<string>('Semua');

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(participantsData.map((p) => p.division)));
    return ['Semua', ...unique];
  }, []);

  const filteredParticipants =
    selectedDivision === 'Semua'
      ? participantsData
      : participantsData.filter((p) => p.division === selectedDivision);

  return (
    <section id="peserta" className="relative bg-slate-50 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Talenta Batch 3"
          title="Kenalan dengan"
          highlight="Peserta MagangHub"
          subtitle="Para mahasiswa terpilih dari berbagai perguruan tinggi yang berkolaborasi lintas divisi selama program berlangsung."
        />

        {/* Division Filter */}
        <div className="no-scrollbar -mx-4 mt-8 flex items-center gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
          {divisions.map((division) => {
            const isSelected = selectedDivision === division;
            return (
              <button
                key={division}
                type="button"
                onClick={() => setSelectedDivision(division)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm',
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700',
                )}
              >
                {division}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredParticipants.map((participant) => (
              <ParticipantCard key={participant.id} participant={participant} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
