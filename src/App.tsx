import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from './data/projects';
import { SiteHeader, type ActiveRoute } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ContactModal } from './components/ContactModal';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProductionPage } from './pages/ProductionPage';
import { AboutPage } from './pages/AboutPage';

type ViewState =
  | { page: 'work' }
  | { page: 'detail'; projectId: string }
  | { page: 'production' }
  | { page: 'about' };

function parseHash(): ViewState {
  if (typeof window === 'undefined') return { page: 'work' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === 'production') return { page: 'production' };
  if (raw === 'about') return { page: 'about' };
  if (raw.startsWith('work/')) {
    const id = raw.slice(5);
    if (PROJECTS.some((p) => p.id === id)) {
      return { page: 'detail', projectId: id };
    }
  }
  return { page: 'work' };
}

function toHash(view: ViewState): string {
  if (view.page === 'production') return '#/production';
  if (view.page === 'about') return '#/about';
  if (view.page === 'detail') return `#/work/${view.projectId}`;
  return '#/work';
}

export default function App() {
  const [view, setView] = useState<ViewState>(() => parseHash());
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setView(parseHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((next: ViewState) => {
    setView(next);
    const nextHash = toHash(next);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleHeaderNavigate = useCallback(
    (route: ActiveRoute) => {
      navigateTo({ page: route });
    },
    [navigateTo]
  );

  const handleSelectProject = useCallback(
    (projectId: string) => {
      navigateTo({ page: 'detail', projectId });
    },
    [navigateTo]
  );

  const handleScrollToContact = useCallback(() => {
    const footer = document.getElementById('contact');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    } else {
      setContactOpen(true);
    }
  }, []);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeRoute: ActiveRoute =
    view.page === 'production' ? 'production' : view.page === 'about' ? 'about' : 'work';

  const currentProject =
    view.page === 'detail'
      ? PROJECTS.find((p) => p.id === view.projectId) ?? PROJECTS[0]
      : null;

  return (
    <div className="min-h-screen min-w-[375px] flex flex-col bg-[#09090B] text-white">
      <SiteHeader
        activeRoute={activeRoute}
        onNavigate={handleHeaderNavigate}
        onContactClick={handleScrollToContact}
      />

      {view.page === 'work' && <WorkPage onSelectProject={handleSelectProject} />}
      {view.page === 'detail' && currentProject && (
        <ProjectDetailPage project={currentProject} onSelectProject={handleSelectProject} />
      )}
      {view.page === 'production' && (
        <ProductionPage onGoToWork={() => navigateTo({ page: 'work' })} />
      )}
      {view.page === 'about' && <AboutPage onGoToWork={() => navigateTo({ page: 'work' })} />}

      <SiteFooter
        onOpenContact={() => setContactOpen(true)}
        onScrollTop={handleScrollTop}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
