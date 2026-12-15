import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Destination, EnquiryPreload, JournalArticle, Language, PageRoute } from './types/travel';
import { Navbar } from './components/Navbar';
import { LanguageRibbon } from './components/LanguageRibbon';
import { Footer } from './components/Footer';
import { DestinationModal } from './components/DestinationModal';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { JournalPage } from './pages/JournalPage';
import { StaysFlightsPage } from './pages/StaysFlightsPage';
import { HostedTripsPage } from './pages/HostedTripsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'destinations',
  'journal',
  'stays-flights',
  'hosted-trips',
  'about',
  'contact',
];

function getInitialRoute(): PageRoute {
  const raw = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [enquiryPreload, setEnquiryPreload] = useState<EnquiryPreload | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    const titles: Record<PageRoute, { en: string; bn: string }> = {
      home: {
        en: 'AURKO – Luxury Editorial Travel Across India, Bangladesh & Beyond',
        bn: 'AURKO (অর্ক) – ভারত, বাংলাদেশ ও আন্তর্জাতিক ভ্রমণ',
      },
      destinations: {
        en: 'Destinations – AURKO Travel Atlas',
        bn: 'গন্তব্যসমূহ – অর্ক ভ্রমণ মানচিত্র',
      },
      journal: {
        en: 'Travel Journal – AURKO',
        bn: 'ভ্রমণ জার্নাল – অর্ক',
      },
      'stays-flights': {
        en: 'Stays & Flight Corridors – AURKO',
        bn: 'আবাস ও ফ্লাইট নির্দেশিকা – অর্ক',
      },
      'hosted-trips': {
        en: 'Hosted Trips & Expeditions – AURKO',
        bn: 'হোস্টেড ট্রিপ ও অভিযান – অর্ক',
      },
      about: {
        en: 'About AURKO – Travel Atelier',
        bn: 'অর্ক পরিচিতি – ভ্রমণ স্টুডিও',
      },
      contact: {
        en: 'Plan a Journey – AURKO Travel Desk',
        bn: 'ভ্রমণ পরিকল্পনা – অর্ক ডেস্ক',
      },
    };
    document.title = titles[currentPage][lang];
  }, [currentPage, lang]);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
  };

  const routeToEnquiry = (destinationOrTrip: string, subject?: string) => {
    setActiveDestination(null);
    setActiveArticle(null);
    setEnquiryPreload({ destinationOrTrip, subject });
    navigateTo('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ribbonContext: Record<PageRoute, { en: string; bn: string }> = {
    home: {
      en: 'Curated journeys for India, Bangladesh & international travellers',
      bn: 'ভারত, বাংলাদেশ ও আন্তর্জাতিক ভ্রমণকারীদের জন্য নির্বাচিত ভ্রমণ',
    },
    destinations: {
      en: 'Destination Atlas · Interactive Dossiers',
      bn: 'গন্তব্য মানচিত্র · বিস্তারিত ভ্রমণ-বিবরণ',
    },
    journal: {
      en: 'The AURKO Journal · Field Notes & Architectural Essays',
      bn: 'অর্ক জার্নাল · মাঠপর্যায়ের নোট ও স্থাপত্য নিবন্ধ',
    },
    'stays-flights': {
      en: 'Independent Sanctuary & Aviation Corridor Advisory',
      bn: 'স্বতন্ত্র আবাস ও আকাশপথ পরামর্শ',
    },
    'hosted-trips': {
      en: 'Small-Group Seasonal Expeditions · Limited Capacity',
      bn: 'মৌসুমী সীমিত আসনের হোস্টেড অভিযান',
    },
    about: {
      en: 'Kolkata · Dhaka · International Editorial Desks',
      bn: 'কলকাতা · ঢাকা · আন্তর্জাতিক সম্পাদকীয় ডেস্ক',
    },
    contact: {
      en: 'Bespoke Travel Desk · Personal Consultation Only',
      bn: 'স্বতন্ত্র ভ্রমণ ডেস্ক · শুধুমাত্র ব্যক্তিগত পরামর্শ',
    },
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#111C2D]">
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          lang={lang}
          onToggleLang={setLang}
          isHeroOverlay={currentPage === 'home'}
        />

        {currentPage !== 'home' && (
          <LanguageRibbon
            lang={lang}
            onToggleLang={setLang}
            contextText={ribbonContext[currentPage][lang]}
            tone="light"
          />
        )}

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  lang={lang}
                  onToggleLang={setLang}
                  onNavigate={navigateTo}
                  onSelectDestination={setActiveDestination}
                  onSelectArticle={setActiveArticle}
                  onCurateRoute={routeToEnquiry}
                />
              )}

              {currentPage === 'destinations' && (
                <DestinationsPage lang={lang} onSelectDestination={setActiveDestination} />
              )}

              {currentPage === 'journal' && (
                <JournalPage lang={lang} onSelectArticle={setActiveArticle} />
              )}

              {currentPage === 'stays-flights' && (
                <StaysFlightsPage
                  lang={lang}
                  onInquire={(item) =>
                    routeToEnquiry(item, 'Architectural Stay & Flight Advisory')
                  }
                />
              )}

              {currentPage === 'hosted-trips' && (
                <HostedTripsPage
                  lang={lang}
                  onRequestInvitation={(trip) =>
                    routeToEnquiry(trip, 'Hosted Small-Group Trip')
                  }
                />
              )}

              {currentPage === 'about' && <AboutPage lang={lang} onNavigate={navigateTo} />}

              {currentPage === 'contact' && (
                <ContactPage lang={lang} preload={enquiryPreload} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer lang={lang} onToggleLang={setLang} onNavigate={navigateTo} />

        <DestinationModal
          destination={activeDestination}
          lang={lang}
          onClose={() => setActiveDestination(null)}
          onCurateRoute={(destTitle) => routeToEnquiry(destTitle, 'Bespoke Private Journey')}
        />

        <ArticleReaderModal
          article={activeArticle}
          lang={lang}
          onClose={() => setActiveArticle(null)}
          onEnquireTopic={(topic) => routeToEnquiry(topic, 'Bespoke Private Journey')}
        />
      </div>
    </MotionConfig>
  );
}
