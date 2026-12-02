import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeInUp, viewportConfig } from '../../animations/variants';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  badge: string;
  title: string;
  highlight?: string;
  subtitle: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={cn(
        'max-w-3xl',
        isCenter ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700 uppercase shadow-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
        {badge}
      </span>
      <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
        {subtitle}
      </p>
    </motion.div>
  );
}
