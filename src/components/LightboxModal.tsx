import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../data/projects';
import { MonochromeImage } from './MonochromeImage';

interface LightboxModalProps {
  images: GalleryImage[];
  index: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export function LightboxModal({ images, index, onChangeIndex, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChangeIndex((index + 1) % images.length);
      else if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [index, images.length, onChangeIndex, onClose]);

  if (index === null || !images[index]) return null;
  const active = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#09090B]/95 flex flex-col justify-between p-4 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-[12px] sm:text-[13px] text-[#A1A1AA] tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')} — {active.caption}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-white border border-white/40 hover:bg-white hover:text-[#0E0E10] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <span>Close</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center my-6">
        <button
          type="button"
          onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
          aria-label="Previous image"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#0E0E10] transition-colors duration-150 mr-6 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-5xl max-h-full aspect-[4/3] overflow-hidden bg-[#141417]">
          <MonochromeImage
            src={active.src}
            alt={active.alt}
            objectPosition={active.objectPosition}
            className="w-full h-full object-cover"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((index + 1) % images.length)}
          aria-label="Next image"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#0E0E10] transition-colors duration-150 ml-6 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-center">
        <button
          type="button"
          onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
          className="sm:hidden px-4 py-2 text-[12px] text-white border border-white/30 rounded-full"
        >
          Previous
        </button>
        <p className="text-[12px] sm:text-[13px] text-[#D4D4D8] truncate max-w-xl text-center">
          {active.alt}
        </p>
        <button
          type="button"
          onClick={() => onChangeIndex((index + 1) % images.length)}
          className="sm:hidden px-4 py-2 text-[12px] text-white border border-white/30 rounded-full"
        >
          Next
        </button>
      </div>
    </div>
  );
}
