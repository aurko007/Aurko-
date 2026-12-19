import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Destination, EnquiryPreload, JournalArticle, Language, PageRoute } from './types/travel';
import { ActiveRouteView, ROUTE_PATHS, resolveRouteFromLocation } from './utils/routes';
import { applyRouteSeo } from './utils/seo';
import { UI_COPY } from './data/translations';
import { Navbar } from './components/Navbar';
import { LanguageRibbon } from './components/LanguageRibbon';
import { Footer } from './components/Footer';
import { DestinationModal } from './components/DestinationModal';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { VideoCreditsModal } from './components/VideoCreditsModal';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { JournalPage } from './pages/JournalPage';
import { StaysFlightsPage } from './pages/StaysFlightsPage';
import { HostedTripsPage } from './pages/HostedTripsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function getInitialView(): ActiveRouteView {
  const { view } = resolveRouteFromLocation(window.location.pathname, window.location.hash);
  return view;
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<ActiveRouteView>(getInitialView);
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [enquiryPreload, setEnquiryPreload] = useState<EnquiryPreload | null>(null);

  useEffect(() => {
    const { view, canonicalPath } = resolveRouteFromLocation(
      window.location.pathname,
      window.location.hash
    );
    setCurrentView(view);
    if (canonicalPath && `${window.location.pathname}${window.location.hash}` !== canonicalPath) {
      window.history.replaceState({ page: view }, '', canonicalPath);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const { view, canonicalPath } = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash
      );
      if (canonicalPath && `${window.location.pathname}${window.location.hash}` !== canonicalPath) {
        window.history.replaceState({ page: view }, '', canonicalPath);
      }
      setActiveDestination(null);
      setActiveArticle(null);
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyRouteSeo(currentView, lang, activeArticle);
  }, [currentView, lang, activeArticle]);

  const navigateTo = useCallback((page: PageRoute) => {
    const targetPath = ROUTE_PATHS[page];
    setActiveDestination(null);
    setActiveArticle(null);
    setCurrentView(page);
    if (window.location.pathname !== targetPath || window.location.hash !== '') {
      window.history.pushState({ page }, '', targetPath);
    }
  }, []);

  const routeToEnquiry = useCallback(
    (destinationOrTrip: string, subject?: string) => {
      setActiveDestination(null);
      setActiveArticle(null);
      setEnquiryPreload({ destinationOrTrip, subject });
      navigateTo('contact');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    },
    [navigateTo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF8E9] text-[#111111]">
        <Navbar
          currentPage={currentView === 'not-found' ? null : currentView}
          onNavigate={navigateTo}
          lang={lang}
          onToggleLang={setLang}
          isHeroOverlay={currentView === 'home'}
        />

        {currentView !== 'home' && currentView !== 'not-found' && (
          <LanguageRibbon
            lang={lang}
            onToggleLang={setLang}
            contextText={UI_COPY.meta.ribbonContext[currentView][lang]}
          />
        )}

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentView === 'home' && (
                <HomePage
                  lang={lang}
                  onToggleLang={setLang}
                  onNavigate={navigateTo}
                  onSelectDestination={setActiveDestination}
                  onSelectArticle={setActiveArticle}
                  onCurateRoute={routeToEnquiry}
                  onOpenCredits={() => setCreditsOpen(true)}
                />
              )}

              {currentView === 'destinations' && (
                <DestinationsPage
                  lang={lang}
                  onSelectDestination={setActiveDestination}
                  onCurateRoute={routeToEnquiry}
                />
              )}

              {currentView === 'journal' && (
                <JournalPage lang={lang} onSelectArticle={setActiveArticle} />
              )}

              {currentView === 'stays-flights' && (
                <StaysFlightsPage lang={lang} onCurateRoute={routeToEnquiry} />
              )}

              {currentView === 'hosted-trips' && (
                <HostedTripsPage lang={lang} onCurateRoute={routeToEnquiry} />
              )}

              {currentView === 'about' && <AboutPage lang={lang} onNavigate={navigateTo} />}

              {currentView === 'contact' && (
                <ContactPage lang={lang} preload={enquiryPreload} />
              )}

              {currentView === 'not-found' && (
                <NotFoundPage lang={lang} onNavigate={navigateTo} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          lang={lang}
          onToggleLang={setLang}
          onNavigate={navigateTo}
          onOpenCredits={() => setCreditsOpen(true)}
        />

        <DestinationModal
          destination={activeDestination}
          lang={lang}
          onClose={() => setActiveDestination(null)}
          onCurateRoute={(destTitle) =>
            routeToEnquiry(
              destTitle,
              lang === 'bn' ? 'গন্তব্য নিয়ে প্রশ্ন' : 'General Destination Question'
            )
          }
          onNavigate={(page) => {
            navigateTo(page);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />

        <ArticleReaderModal
          article={activeArticle}
          lang={lang}
          onClose={() => setActiveArticle(null)}
          onEnquireTopic={(topic) =>
            routeToEnquiry(
              topic,
              lang === 'bn' ? 'জার্নাল লেখা নিয়ে মতামত / প্রশ্ন' : 'Editorial Note or Question'
            )
          }
        />

        <VideoCreditsModal
          open={creditsOpen}
          lang={lang}
          onClose={() => setCreditsOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
