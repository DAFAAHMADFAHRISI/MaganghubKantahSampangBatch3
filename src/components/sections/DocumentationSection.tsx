import { useCallback, useEffect, useState } from 'react';
import { documentationCategories, documentationData } from '../../data/documentation';
import { fetchPublicDocumentation } from '../../services/portfolioService';
import type { DocumentationCategory, DocumentationItem } from '../../types';
import { cn } from '../../utils/cn';
import { SectionHeader } from '../ui/SectionHeader';
import { Gallery } from './Gallery';
import { Lightbox } from './Lightbox';

export function DocumentationSection() {
  const [items, setItems] = useState<DocumentationItem[]>(documentationData);
  const [selectedCategory, setSelectedCategory] = useState<DocumentationCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicDocumentation().then((docs) => {
      if (active) setItems(docs);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredItems =
    selectedCategory === 'Semua'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (cat: DocumentationCategory) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  return (
    <section id="dokumentasi" className="relative bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Galeri Dokumentasi"
          title="Momen Berharga"
          highlight="MagangHub Batch 3"
          subtitle="Klik foto untuk memperbesar dan menelusuri catatan momen dari setiap rangkaian kegiatan."
        />

        {/* Category Filter */}
        <div className="no-scrollbar -mx-4 mt-8 flex items-center gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
          {documentationCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm',
                  isSelected
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:bg-white hover:text-blue-700',
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <Gallery items={filteredItems} onOpenLightbox={(idx) => setLightboxIndex(idx)} />
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
