import { useEffect, useRef, useState } from 'react';
import { PRODUCTION_ITEMS } from '../data/projects';
import { MonochromeImage } from '../components/MonochromeImage';
import { ScrollRule } from '../components/ScrollRule';
import { TypewriterText, type TypeSegment } from '../components/TypewriterText';

interface ProductionPageProps {
  onGoToWork: () => void;
}

const MANIFESTO_SEGMENTS: TypeSegment[] = [
  { text: 'We', className: 'text-[#A1A1AA]' },
  { text: ' believe that ' },
  { text: 'people', className: 'text-[#A1A1AA]' },
  { text: ' grow through continuous exploration and action. ' },
  { text: 'The pursuit of a better life', className: 'text-[#A1A1AA]' },
  { text: ' gives us something to reach for, while ' },
  { text: 'uncertainty and challenge', className: 'text-[#A1A1AA]' },
  { text: ' keep us moving forward. Rather than remain in the planning stage, ' },
  { text: 'we', className: 'text-[#A1A1AA]' },
  {
    text: ' choose to begin now, give our best to the work at hand, and move step by step toward what’s possible.',
  },
];

interface FloatState {
  el: HTMLElement;
  x: number;
  y: number;
  angle: number;
  speed: number;
  turnDrift: number;
  paused: boolean;
  dragging: boolean;
}

export function ProductionPage({ onGoToWork }: ProductionPageProps) {
  const galleryRef = useRef<HTMLElement>(null);
  const canvas1Ref = useRef<HTMLCanvasElement>(null);
  const canvas2Ref = useRef<HTMLCanvasElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const topZRef = useRef(40);
  const suppressClickRef = useRef(false);

  const [motionPlaying, setMotionPlaying] = useState<{ 1: boolean; 2: boolean }>(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return { 1: !reduced, 2: !reduced };
  });
  const motionRef = useRef(motionPlaying);
  motionRef.current = motionPlaying;

  const toggleMotion = (id: 1 | 2) => {
    if (suppressClickRef.current) return;
    setMotionPlaying((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const galleryEl = galleryRef.current;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupCanvas = (canvas: HTMLCanvasElement | null) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    };

    const drawMotion1 = (t: number) => {
      const c1 = canvas1Ref.current;
      if (!c1) return;
      const ctx = c1.getContext('2d');
      if (!ctx) return;
      const w = c1.width;
      const h = c1.height;
      ctx.fillStyle = '#141417';
      ctx.fillRect(0, 0, w, h);

      const cols = 12;
      const pad = w * 0.08;
      const usableW = w - pad * 2;
      for (let i = 0; i < cols; i++) {
        const x = pad + (usableW / (cols - 1)) * i;
        const wave = Math.sin(t * 0.035 + i * 0.55);
        const barH = h * 0.52 * (0.3 + 0.7 * (wave * 0.5 + 0.5));
        const y = (h - barH) * 0.45;
        ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#71717A';
        ctx.fillRect(x - 2, y, 4, barH);
      }
    };

    const drawMotion2 = (t: number) => {
      const c2 = canvas2Ref.current;
      if (!c2) return;
      const ctx = c2.getContext('2d');
      if (!ctx) return;
      const w = c2.width;
      const h = c2.height;
      ctx.fillStyle = '#141417';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.46;
      const rings = 7;
      for (let r = 1; r <= rings; r++) {
        const radius = Math.min(w, h) * 0.055 * r + Math.sin(t * 0.04 - r * 0.6) * 8;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(4, radius), 0, Math.PI * 2);
        ctx.strokeStyle = r === 4 ? '#FFFFFF' : '#52525B';
        ctx.lineWidth = r === 4 ? 2.5 : 1.2;
        ctx.stroke();
      }
    };

    setupCanvas(canvas1Ref.current);
    setupCanvas(canvas2Ref.current);
    drawMotion1(0);
    drawMotion2(0);

    let floatItems: FloatState[] = [];
    let activeDrag: {
      item: FloatState;
      startClientX: number;
      startClientY: number;
      origX: number;
      origY: number;
      moved: boolean;
    } | null = null;

    const cleanups: (() => void)[] = [];

    if (galleryEl && window.innerWidth >= 640) {
      PRODUCTION_ITEMS.forEach((entry) => {
        const el = itemRefs.current[entry.id];
        if (!el) return;
        const startX = el.offsetLeft;
        const startY = el.offsetTop;
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.right = 'auto';
        el.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;

        const state: FloatState = {
          el,
          x: startX,
          y: startY,
          angle: Math.random() * Math.PI * 2,
          speed: 0.075 + Math.random() * 0.045,
          turnDrift: (Math.random() - 0.5) * 0.0025,
          paused: false,
          dragging: false,
        };
        floatItems.push(state);

        const onEnter = () => {
          state.paused = true;
        };
        const onLeave = () => {
          state.paused = false;
        };
        const onPointerDown = (e: PointerEvent) => {
          if (e.button !== undefined && e.button !== 0) return;
          topZRef.current += 1;
          el.style.zIndex = String(topZRef.current);
          state.dragging = true;
          activeDrag = {
            item: state,
            startClientX: e.clientX,
            startClientY: e.clientY,
            origX: state.x,
            origY: state.y,
            moved: false,
          };
        };

        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
        el.addEventListener('pointerdown', onPointerDown);
        cleanups.push(() => {
          el.removeEventListener('mouseenter', onEnter);
          el.removeEventListener('mouseleave', onLeave);
          el.removeEventListener('pointerdown', onPointerDown);
        });
      });
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!activeDrag || !galleryEl) return;
      const dx = e.clientX - activeDrag.startClientX;
      const dy = e.clientY - activeDrag.startClientY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        activeDrag.moved = true;
      }
      const maxX = Math.max(0, galleryEl.clientWidth - activeDrag.item.el.offsetWidth);
      const maxY = Math.max(0, galleryEl.clientHeight - activeDrag.item.el.offsetHeight);
      const nx = Math.min(maxX, Math.max(0, activeDrag.origX + dx));
      const ny = Math.min(maxY, Math.max(0, activeDrag.origY + dy));
      activeDrag.item.x = nx;
      activeDrag.item.y = ny;
      activeDrag.item.el.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0)`;
    };

    const endDrag = () => {
      if (!activeDrag) return;
      if (activeDrag.moved) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
      activeDrag.item.dragging = false;
      activeDrag = null;
    };

    const onResize = () => {
      setupCanvas(canvas1Ref.current);
      setupCanvas(canvas2Ref.current);
      drawMotion1(t);
      drawMotion2(t);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', onResize);

    let t = 0;
    let rafId = 0;

    const loop = () => {
      if (motionRef.current[1]) drawMotion1(t);
      if (motionRef.current[2]) drawMotion2(t);

      if (!prefersReduced && galleryEl && window.innerWidth >= 640 && floatItems.length) {
        const gw = galleryEl.clientWidth;
        const gh = galleryEl.clientHeight;
        for (const f of floatItems) {
          if (f.paused || f.dragging) continue;
          if (Math.random() < 0.012) {
            f.turnDrift = (Math.random() - 0.5) * 0.0025;
          }
          f.angle += f.turnDrift;
          f.x += Math.cos(f.angle) * f.speed;
          f.y += Math.sin(f.angle) * f.speed;

          const maxX = Math.max(0, gw - f.el.offsetWidth);
          const maxY = Math.max(0, gh - f.el.offsetHeight);

          if (f.x <= 0) {
            f.x = 0;
            f.angle = Math.PI - f.angle;
          } else if (f.x >= maxX) {
            f.x = maxX;
            f.angle = Math.PI - f.angle;
          }
          if (f.y <= 0) {
            f.y = 0;
            f.angle = -f.angle;
          } else if (f.y >= maxY) {
            f.y = maxY;
            f.angle = -f.angle;
          }
          f.el.style.transform = `translate3d(${f.x.toFixed(2)}px, ${f.y.toFixed(2)}px, 0)`;
        }
      }

      t += 1;
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('resize', onResize);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <main id="top" className="flex-1 pt-[140px] sm:pt-[200px]">
      <section aria-label="Production manifesto" className="px-4 sm:px-[30px] pb-[80px] sm:pb-[120px]">
        <TypewriterText
          segments={MANIFESTO_SEGMENTS}
          stepSize={2}
          intervalMs={18}
          className="w-full text-[24px] sm:text-[38px] lg:text-[46px] leading-[1.24] tracking-tight text-white"
        />
      </section>

      <section
        ref={galleryRef}
        id="scattered-gallery"
        aria-label="Scattered production gallery"
        className="relative isolate z-0 w-full overflow-hidden px-4 sm:px-0 pb-[96px] sm:pb-0 sm:h-[1760px] flex flex-col gap-10 sm:block"
      >
        {PRODUCTION_ITEMS.map((item) => (
          <figure
            key={item.id}
            ref={(el) => {
              itemRefs.current[item.id] = el;
            }}
            style={{ zIndex: item.zBase }}
            className={`sm:absolute ${item.desktopClass} group will-change-transform select-none sm:cursor-grab sm:active:cursor-grabbing sm:touch-none`}
          >
            {item.kind === 'image' && item.src ? (
              <>
                <div className={`w-full ${item.aspectClass} overflow-hidden bg-[#141417]`}>
                  <MonochromeImage
                    src={item.src}
                    alt={item.alt ?? item.title}
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none group-hover:scale-[1.03] transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)]"
                  />
                </div>
                <figcaption className="mt-2 flex items-center justify-between text-[11px] text-[#A1A1AA]">
                  <span>{item.indexLabel}</span>
                  <span className="tabular-nums">{item.year}</span>
                </figcaption>
              </>
            ) : (
              <div
                role="button"
                tabIndex={0}
                onClick={() => item.motionId && toggleMotion(item.motionId)}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && item.motionId) {
                    e.preventDefault();
                    toggleMotion(item.motionId);
                  }
                }}
                aria-label={`${item.title} — ${
                  item.motionId && motionPlaying[item.motionId] ? 'Pause motion' : 'Play motion'
                }`}
                className={`relative w-full ${item.aspectClass} overflow-hidden bg-[#141417] border border-[#2A2A2E]/70 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
              >
                <canvas
                  ref={item.motionId === 1 ? canvas1Ref : canvas2Ref}
                  className="w-full h-full block pointer-events-none"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white pointer-events-none">
                  <span>{item.title}</span>
                  <span className="text-[#A1A1AA]">
                    {item.motionId && motionPlaying[item.motionId] ? 'PLAYING' : 'PAUSED'}
                  </span>
                </div>
              </div>
            )}
          </figure>
        ))}
      </section>

      <section
        aria-label="Project navigation"
        className="mx-4 sm:mx-[30px] pt-[6px] pb-[96px] sm:pb-[160px]"
      >
        <ScrollRule />
        <div className="flex items-end pt-[24px]">
          <button
            type="button"
            onClick={onGoToWork}
            className="whitespace-nowrap text-[20px] sm:text-[34px] lg:text-[40px] leading-[1.05] tracking-tight text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get to our project →
          </button>
        </div>
      </section>
    </main>
  );
}
