import { useEffect, useRef, useState } from 'react';
import { STUDIO_EMAIL } from '../data/projects';
import { ScrollRule } from './ScrollRule';

interface SiteFooterProps {
  onOpenContact: () => void;
  onScrollTop: () => void;
}

export function SiteFooter({ onOpenContact, onScrollTop }: SiteFooterProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(STUDIO_EMAIL).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <>
      <footer id="contact" className="mx-4 sm:mx-[30px] pt-[6px] pb-0 text-[12px]">
        <ScrollRule />
        <div className="flex flex-wrap sm:flex-nowrap justify-between items-end gap-4 pt-[24px]">
          <button
            type="button"
            onClick={onOpenContact}
            className="whitespace-nowrap text-[20px] sm:text-[34px] lg:text-[40px] leading-[1.05] tracking-tight text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get in touch →
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${STUDIO_EMAIL}`}
            className="whitespace-nowrap text-[20px] sm:text-[34px] lg:text-[40px] leading-[1.05] tracking-tight text-white underline underline-offset-8 decoration-1 hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copied ? `Copied — ${STUDIO_EMAIL}` : STUDIO_EMAIL}
          </button>
        </div>
      </footer>

      <div className="w-full min-w-[375px] px-4 sm:px-[30px] pt-[96px] sm:pt-[160px] pb-[24px] flex justify-between items-end gap-4 text-white text-[16px] sm:text-[28px] leading-none">
        <span className="whitespace-nowrap tabular-nums">© XLstudio 2026</span>
        <div className="flex items-end gap-4 sm:gap-[24px] shrink-0">
          <button
            type="button"
            onClick={onScrollTop}
            className="whitespace-nowrap text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Instagram
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="whitespace-nowrap text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get in touch
          </button>
        </div>
      </div>
    </>
  );
}
