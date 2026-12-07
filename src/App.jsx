import { useEffect, useState } from 'react';
import heroLawyerImg from './assets/hero-lawyer.jpg';
import aboutLawyerImg from './assets/about-lawyer.jpg';
import legalScalesImg from './assets/legal-scales.jpg';
import legalChambersImg from './assets/legal-chambers.jpg';

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { AboutLawyerSection } from './components/AboutLawyerSection';
import { LegalStrategySection } from './components/LegalStrategySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ReviewsPage } from './components/ReviewsPage';
import { Footer } from './components/Footer';
import { ChambersContactDetails, ConsultationForm, Modal } from './components/Modal';
import { FIRM_INFO, LEGAL_POLICIES } from './data/siteData';

const ASSETS = {
  hero: heroLawyerImg,
  portrait: aboutLawyerImg,
  scales: legalScalesImg,
  chambers: legalChambersImg,
};

export function App() {
  const [modalState, setModalState] = useState({ type: null, data: null });
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === '#reviews' ? 'reviews' : 'home'
  );

  useEffect(() => {
    const syncRoute = () => {
      if (window.location.hash === '#reviews') {
        setActivePage('reviews');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const navigateToReviews = () => {
    window.location.hash = '#reviews';
    setActivePage('reviews');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (href) => {
    if (href === '#reviews') {
      navigateToReviews();
      return;
    }

    const scrollTarget = () => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    if (activePage !== 'home') {
      window.location.hash = href;
      setActivePage('home');
      setTimeout(scrollTarget, 60);
    } else {
      window.location.hash = href;
      scrollTarget();
    }
  };

  const openConsultation = () => setModalState({ type: 'consultation', data: null });
  const openChambers = () => setModalState({ type: 'chambers', data: null });
  const openPolicy = (key) => setModalState({ type: 'policy', data: LEGAL_POLICIES[key] });
  const closeModal = () => setModalState({ type: null, data: null });

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5]">
      <Header
        onOpenConsultation={openConsultation}
        onNavigateSection={navigateToSection}
        activePage={activePage}
      />

      {activePage === 'reviews' ? (
        <main>
          <ReviewsPage
            backgroundImage={ASSETS.scales}
            onBackHome={() => navigateToSection('#top')}
            onOpenConsultation={openConsultation}
          />
        </main>
      ) : (
        <main>
          <HeroSection heroImage={ASSETS.hero} onOpenConsultation={openConsultation} />
          <IntroSection onOpenConsultation={openConsultation} />
          <PracticeAreasSection
            backgroundImage={ASSETS.scales}
            onOpenConsultation={openConsultation}
          />
          <AboutLawyerSection portraitImage={ASSETS.portrait} />
          <LegalStrategySection backgroundImage={ASSETS.chambers} />
          <TestimonialsSection onOpenReviewsPage={navigateToReviews} />
          <ContactSection
            backgroundImage={ASSETS.chambers}
            onOpenConsultation={openConsultation}
            onOpenChambers={openChambers}
          />
        </main>
      )}

      <Footer
        onOpenPolicy={openPolicy}
        onOpenConsultation={openConsultation}
        onNavigate={navigateToSection}
      />

      {/* Consultation Modal */}
      <Modal
        isOpen={modalState.type === 'consultation'}
        onClose={closeModal}
        subtitle={FIRM_INFO.firmName}
        title="Request Consultation"
      >
        <ConsultationForm onClose={closeModal} />
      </Modal>

      {/* Chambers Contact Details Modal */}
      <Modal
        isOpen={modalState.type === 'chambers'}
        onClose={closeModal}
        subtitle={FIRM_INFO.lawyerName}
        title="Contact Chambers"
      >
        <ChambersContactDetails onSwitchToConsultation={openConsultation} />
      </Modal>

      {/* Privacy & Terms Modal */}
      <Modal
        isOpen={modalState.type === 'policy' && Boolean(modalState.data)}
        onClose={closeModal}
        subtitle={FIRM_INFO.firmName}
        title={modalState.data?.title || ''}
      >
        {modalState.data && (
          <div className="space-y-3.5">
            {modalState.data.paragraphs.map((p, i) => (
              <p key={i} className="text-xs sm:text-sm text-[#9A9A9A] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default App;
