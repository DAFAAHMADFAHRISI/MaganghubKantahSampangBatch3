import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface LoadingScreenProps {
  isVisible: boolean;
}

export function LoadingScreen({ isVisible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white"
          aria-live="polite"
          aria-label="Memuat MagangHub Batch 3"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-5"
          >
            <BrandLogo variant="light" className="scale-125" />
            <div className="h-1 w-44 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-400"
              />
            </div>
            <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
              Menyiapkan Portal Dokumentasi...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
