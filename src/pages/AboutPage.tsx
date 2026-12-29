import { Download } from 'lucide-react';
import { ScrollRule } from '../components/ScrollRule';
import { TypewriterText, type TypeSegment } from '../components/TypewriterText';

interface AboutPageProps {
  onGoToWork: () => void;
}

const ABOUT_MANIFESTO: TypeSegment[] = [
  { text: 'XLstudio', className: 'text-[#A1A1AA]' },
  { text: ' is an independent design practice exploring ' },
  { text: 'brand identity', className: 'text-[#A1A1AA]' },
  { text: ', ' },
  { text: 'spatial systems', className: 'text-[#A1A1AA]' },
  { text: ', and ' },
  { text: 'tactile print', className: 'text-[#A1A1AA]' },
  { text: '. ' },
  { text: 'We', className: 'text-[#A1A1AA]' },
  {
    text: ' strip away decorative noise to uncover the essential structure behind every idea—building ',
  },
  { text: 'monochrome clarity', className: 'text-[#A1A1AA]' },
  { text: ', lasting craft, and quiet conviction.' },
];

const DISCIPLINES = [
  {
    title: 'ARCHITECTURE',
    body: 'Spatial proportion, exhibition pavilions, and architectural wayfinding systems that anchor brand presence in physical environments.',
  },
  {
    title: 'PRODUCTION',
    body: 'Material prototyping, tactile print craft, anodized hardware, and physical fabrication tested to exacting archival standards.',
  },
  {
    title: 'DESIGN',
    body: 'Monochrome visual identities, editorial monographs, and typographic systems built on clarity, restraint, and permanence.',
  },
];

const PRINCIPLES = [
  {
    title: 'Design that makes sense.',
    paragraphs: [
      'Always start with the question: Why?',
      'Rooted in strategy, empathy, and rational structure, design builds a system, an experience, and ultimately a connection. It is not just a presentation of an idea—it is the idea itself.',
      'Form follows meaning—clear reasoning is the key that allows every detail to unfold naturally.',
    ],
  },
  {
    title: 'Design that endures.',
    paragraphs: [
      'Whether intimate or architectural, design carries real responsibility.',
      'The work we shape, the audiences we design for, and the collaborators we build alongside are all deliberate commitments to permanence over fleeting trends.',
    ],
  },
  {
    title: 'Design that evolves.',
    paragraphs: [
      'We un-think what design is expected to be, and focus on what it could become.',
      'Curiosity drives us forward. By continually asking “What if…”, we remain unbound by rigid formulas and explore new ways of making across every medium we touch.',
    ],
  },
];

export function AboutPage({ onGoToWork }: AboutPageProps) {
  return (
    <main id="top" className="flex-1">
      <section
        aria-label="About manifesto"
        className="min-h-screen px-4 sm:px-[30px] pt-[140px] sm:pt-[200px] pb-[88px] sm:pb-[120px] flex flex-col justify-start"
      >
        <TypewriterText
          segments={ABOUT_MANIFESTO}
          stepSize={2}
          intervalMs={18}
          className="w-full text-[24px] sm:text-[38px] lg:text-[46px] leading-snug tracking-tight text-white"
        />
      </section>

      <section aria-label="Design principles" className="px-4 sm:px-[30px] flex flex-col">
        <div className="pb-[72px] sm:pb-[112px]">
          <ScrollRule />
          <div className="pt-2 sm:pt-2.5">
            <h2 className="text-[20px] sm:text-[34px] lg:text-[44px] font-medium uppercase leading-[1.08] tracking-tight text-white">
              PRINCIPLES &amp; RESPONSIBILITY
            </h2>
          </div>
        </div>

        <div className="pb-[72px] sm:pb-[112px] grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-start">
          {DISCIPLINES.map((item) => (
            <div key={item.title}>
              <ScrollRule className="mb-2 sm:mb-2.5" />
              <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-medium uppercase leading-tight tracking-tight text-white mb-3">
                {item.title}
              </h3>
              <TypewriterText
                waitForView
                stepSize={3}
                intervalMs={14}
                segments={[{ text: item.body, className: 'text-[#D4D4D8]' }]}
                className="text-[14px] sm:text-[15px] leading-relaxed text-pretty"
              />
            </div>
          ))}
        </div>

        {PRINCIPLES.map((principle, idx) => (
          <article
            key={principle.title}
            className={
              idx === PRINCIPLES.length - 1 ? 'pb-[72px] sm:pb-[108px]' : 'pb-[44px] sm:pb-[64px]'
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start">
              <div className="md:col-span-5">
                <ScrollRule className="mb-2 sm:mb-2.5" />
                <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-medium leading-tight tracking-tight text-white text-balance">
                  {principle.title}
                </h2>
              </div>
              <div className="md:col-span-7">
                <ScrollRule className="hidden md:block mb-2 sm:mb-2.5" />
                <div className="flex flex-col gap-4 max-w-2xl">
                  {principle.paragraphs.map((text, pIdx) => (
                    <TypewriterText
                      key={pIdx}
                      waitForView
                      stepSize={3}
                      intervalMs={14}
                      segments={[{ text, className: 'text-[#D4D4D8]' }]}
                      className="text-[14px] sm:text-[15px] leading-relaxed text-pretty"
                    />
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section
        aria-label="Export section images"
        className="mx-4 sm:mx-[30px] pb-[72px] sm:pb-[96px]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#2A2A2E]">
          <span className="text-[12px] text-[#A1A1AA]">
            Export PNG (lossless)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                {
                  href: '/exports/xlstudio-about-manifesto.png',
                  filename: 'xlstudio-about-manifesto.png',
                  label: 'Manifesto PNG',
                },
                {
                  href: '/exports/xlstudio-about-principles.png',
                  filename: 'xlstudio-about-principles.png',
                  label: 'Principles PNG',
                },
                {
                  href: '/exports/xlstudio-about-full.png',
                  filename: 'xlstudio-about-full.png',
                  label: 'Full About PNG',
                },
              ] as const
            ).map((item) => (
              <a
                key={item.filename}
                href={item.href}
                download={item.filename}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] text-white border border-white/50 rounded-full hover:bg-white hover:text-[#0E0E10] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Selected projects"
        className="mx-4 sm:mx-[30px] pt-2 pb-[96px] sm:pb-[160px]"
      >
        <ScrollRule />
        <div className="pt-[24px]">
          <button
            type="button"
            onClick={onGoToWork}
            className="w-full flex flex-nowrap items-end justify-between gap-4 text-[20px] sm:text-[34px] lg:text-[40px] leading-none tracking-tight text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="whitespace-nowrap">Explore our work →</span>
            <span className="text-right text-[#A1A1AA] whitespace-nowrap">SELECTED WORK</span>
          </button>
        </div>
      </section>
    </main>
  );
}
