import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import type { DocumentationItem } from '../../types';

interface GalleryProps {
  items: DocumentationItem[];
  onOpenLightbox: (index: number) => void;
}

export function Gallery({ items, onOpenLightbox }: GalleryProps) {
  if (items.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
        <p className="font-display text-lg font-bold text-slate-800">
          Dokumentasi belum tersedia untuk kategori ini
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Pilih kategori lain untuk menelusuri galeri kegiatan MagangHub Batch 3.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 sm:gap-5 sm:space-y-5 lg:columns-3">
      {items.map((item, index) => (
        <motion.button
          key={item.id}
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => onOpenLightbox(index)}
          className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-4 opacity-90 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-blue-700 backdrop-blur-sm">
                {item.category}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                <Expand className="h-4 w-4" />
              </span>
            </div>

            <div className="text-white">
              <p className="text-[11px] font-medium text-cyan-300">{item.date}</p>
              <h3 className="mt-0.5 font-display text-base font-bold leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-200">{item.caption}</p>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
