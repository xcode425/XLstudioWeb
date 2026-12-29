import { useState } from 'react';
import { PROJECTS, type WorkCategory } from '../data/projects';
import { MonochromeImage } from '../components/MonochromeImage';

interface WorkPageProps {
  onSelectProject: (projectId: string) => void;
}

const FILTER_OPTIONS: { value: WorkCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'brand', label: 'Brand' },
  { value: 'print', label: 'Print' },
  { value: 'digital', label: 'Digital' },
];

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const [filter, setFilter] = useState<WorkCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

  return (
    <main id="work" className="flex-1 pt-[180px] sm:pt-[280px]">
      <div
        className="px-4 sm:px-[30px] mb-[24px] sm:mb-[30px] flex flex-wrap items-center gap-[8px]"
        role="group"
        aria-label="Work categories"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.value)}
              className={`text-[12px] whitespace-nowrap shrink-0 px-[15px] py-[5px] rounded-full border border-white transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active
                  ? 'bg-white text-[#0E0E10]'
                  : 'bg-transparent text-white hover:bg-white hover:text-[#0E0E10]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <section
        id="work-grid"
        aria-label="Work projects"
        className="grid grid-cols-1 gap-y-[42px] mb-[160px]"
      >
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project.id);
              }
            }}
            className="group cursor-pointer min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <div className="grid grid-rows-[minmax(0,1fr)_54px] w-full aspect-[16/9] overflow-hidden bg-[#141417]">
              <div className="relative w-full h-full min-h-0 overflow-hidden">
                <MonochromeImage
                  src={project.heroImage}
                  alt={project.cardTitle}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 w-full h-[54px] px-4 sm:px-[40px] bg-[#09090B]">
                <h2 className="text-[14px] sm:text-[16px] font-semibold leading-[1.3] text-white group-hover:underline underline-offset-4 truncate">
                  {project.cardTitle}
                </h2>
                <span className="hidden sm:inline text-[12px] text-[#A1A1AA] whitespace-nowrap shrink-0 tabular-nums">
                  {project.location} · {project.year}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
