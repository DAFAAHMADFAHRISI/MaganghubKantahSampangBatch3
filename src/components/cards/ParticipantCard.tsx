import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import type { ParticipantItem } from '../../types';

interface ParticipantCardProps {
  participant: ParticipantItem;
}

export function ParticipantCard({ participant }: ParticipantCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8"
    >
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-2 ring-blue-100 transition-transform duration-300 group-hover:scale-105">
          <img
            src={participant.avatar}
            alt={participant.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
            {participant.division}
          </span>
          <h3 className="mt-1 truncate font-display text-base font-bold text-slate-900">
            {participant.name}
          </h3>
          <p className="truncate text-xs font-medium text-slate-500">{participant.role}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
        <GraduationCap className="h-4 w-4 shrink-0 text-blue-600" />
        <span className="truncate">{participant.institution}</span>
      </div>

      <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-600">
        {participant.bio}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
        {participant.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
