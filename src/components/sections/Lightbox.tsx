import { AnimatePresence, motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { DocumentationItem } from '../../types';

interface LightboxProps {
  items: DocumentationItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ items, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {activeItem && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${activeItem.title}`}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup lightbox"
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Gambar sebelumnya"
            className="absolute left-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-sm transition hover:bg-white/25 sm:left-6 sm:h-11 sm:w-11 sm:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Gambar berikutnya"
            className="absolute right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-sm transition hover:bg-white/25 sm:right-6 sm:h-11 sm:w-11 sm:bg-white/10"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Image & Caption Container */}
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl"
          >
            <div className="relative flex max-h-[68vh] items-center justify-center bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-3 p-5 text-white sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs text-cyan-300">
                  <span className="rounded-full bg-blue-600/40 px-2.5 py-0.5 font-semibold">
                    {activeItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {activeItem.date}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold sm:text-xl">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{activeItem.caption}</p>
              </div>
              <div className="shrink-0 text-xs font-semibold tracking-wider text-slate-400">
                {currentIndex + 1} / {items.length}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
