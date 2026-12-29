import { useState } from 'react';
import { type ProjectItem } from '../data/projects';
import { MonochromeImage } from '../components/MonochromeImage';
import { ScrollRule } from '../components/ScrollRule';
import { TypewriterText } from '../components/TypewriterText';
import { LightboxModal } from '../components/LightboxModal';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onSelectProject: (projectId: string) => void;
}

export function ProjectDetailPage({ project, onSelectProject }: ProjectDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <main id="top" className="flex-1">
      <section aria-label="Project hero media" className="w-full">
        <div className="w-full h-[76vh] min-h-[440px] sm:h-[88vh] overflow-hidden bg-[#141417]">
          <MonochromeImage
            src={project.heroImage}
            alt={project.heroAlt}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section
        aria-label="Project overview"
        className="px-4 sm:px-[30px] pt-[56px] sm:pt-[88px] pb-[64px] sm:pb-[96px]"
      >
        <h1 className="text-[32px] sm:text-[48px] lg:text-[56px] font-bold leading-tight tracking-tight text-white mb-8 sm:mb-12">
          {project.title}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4 flex flex-col gap-5 md:justify-between md:h-full">
            <div className="flex flex-col gap-1">
              <span className="text-[15px] sm:text-[16px] font-medium leading-snug text-white">
                {project.scope}
              </span>
              <span className="text-[15px] sm:text-[16px] font-medium leading-snug text-white">
                {project.deliverables}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[14px] sm:text-[15px] leading-snug text-[#A1A1AA]">
                {project.location}
              </span>
              <span className="text-[14px] sm:text-[15px] leading-snug text-[#A1A1AA] tabular-nums">
                {project.year}
              </span>
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col gap-5 max-w-3xl">
            <TypewriterText
              resetKey={`${project.id}-summary`}
              waitForView
              stepSize={2}
              intervalMs={14}
              segments={[{ text: project.summary, className: 'text-white' }]}
              className="text-[15px] sm:text-[16px] leading-relaxed text-pretty"
            />
            <TypewriterText
              resetKey={`${project.id}-p1`}
              waitForView
              stepSize={3}
              intervalMs={16}
              segments={[{ text: project.p1, className: 'text-[#D4D4D8]' }]}
              className="text-[15px] sm:text-[16px] leading-relaxed text-pretty"
            />
            <TypewriterText
              resetKey={`${project.id}-p2`}
              waitForView
              stepSize={3}
              intervalMs={16}
              segments={[{ text: project.p2, className: 'text-[#D4D4D8]' }]}
              className="text-[15px] sm:text-[16px] leading-relaxed text-pretty"
            />
          </div>
        </div>
      </section>

      <section aria-label="Project gallery" className="px-4 sm:px-[30px] pb-[96px] sm:pb-[140px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {project.gallery.map((img, idx) => (
            <button
              key={`${project.id}-img-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View larger image: ${img.alt}`}
              className="group relative w-full aspect-[4/3] overflow-hidden bg-[#141417] text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MonochromeImage
                src={img.src}
                alt={img.alt}
                objectPosition={img.objectPosition}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="text-[12px] text-white">{img.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section
        aria-label="Next project"
        className="mx-4 sm:mx-[30px] pt-2 pb-[96px] sm:pb-[160px]"
      >
        <ScrollRule />
        <div className="pt-[24px]">
          <button
            type="button"
            onClick={() => onSelectProject(project.nextId)}
            className="w-full flex flex-nowrap items-end justify-between gap-4 text-left text-[20px] sm:text-[34px] lg:text-[40px] leading-none tracking-tight text-white hover:text-[#A1A1AA] transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="whitespace-nowrap">Next project →</span>
            <span className="text-right text-[#A1A1AA] whitespace-nowrap truncate">
              {project.nextTitle}
            </span>
          </button>
        </div>
      </section>

      <LightboxModal
        images={project.gallery}
        index={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </main>
  );
}
