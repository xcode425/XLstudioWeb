export type ActiveRoute = 'work' | 'production' | 'about';

interface SiteHeaderProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onContactClick: () => void;
}

export function SiteHeader({ activeRoute, onNavigate, onContactClick }: SiteHeaderProps) {
  return (
    <header className="fixed top-0 left-0 z-40 w-full min-w-[375px] h-[64px] sm:h-[88px] px-4 sm:px-[30px] flex items-center justify-between gap-4 bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/45 to-transparent">
      <button
        type="button"
        onClick={() => onNavigate('work')}
        className="text-[17px] sm:text-[19px] font-bold tracking-[-0.06em] text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        XLstudio
      </button>

      <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-[8px] shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('work')}
          aria-current={activeRoute === 'work' ? 'page' : undefined}
          className={`text-[11px] sm:text-[12px] whitespace-nowrap shrink-0 px-2.5 sm:px-[15px] py-1 sm:py-[5px] rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            activeRoute === 'work'
              ? 'text-white bg-[#222227]'
              : 'text-[#D4D4D8] hover:bg-white/15'
          }`}
        >
          Work
        </button>
        <button
          type="button"
          onClick={() => onNavigate('production')}
          aria-current={activeRoute === 'production' ? 'page' : undefined}
          className={`text-[11px] sm:text-[12px] whitespace-nowrap shrink-0 px-2.5 sm:px-[15px] py-1 sm:py-[5px] rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            activeRoute === 'production'
              ? 'text-white bg-[#222227]'
              : 'text-[#D4D4D8] hover:bg-white/15'
          }`}
        >
          Production
        </button>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-current={activeRoute === 'about' ? 'page' : undefined}
          className={`text-[11px] sm:text-[12px] whitespace-nowrap shrink-0 px-2.5 sm:px-[15px] py-1 sm:py-[5px] rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            activeRoute === 'about'
              ? 'text-white bg-[#222227]'
              : 'text-[#D4D4D8] hover:bg-white/15'
          }`}
        >
          About
        </button>
        <button
          type="button"
          onClick={onContactClick}
          className="text-[11px] sm:text-[12px] whitespace-nowrap shrink-0 text-white border border-white/80 hover:bg-white hover:text-[#0E0E10] px-2.5 sm:px-[15px] py-1 sm:py-[5px] rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Contact
        </button>
      </nav>
    </header>
  );
}
