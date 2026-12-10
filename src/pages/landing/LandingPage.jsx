import { useState } from 'react';
import { useLocale, useT } from '../../lib/i18n';
import Navbar from '../../components/Navbar';
import HeroSection from '../../components/HeroSection';
import DailyVerseCard from '../../components/landing/DailyVerseCard';
import AboutSection from '../../components/AboutSection';
import CurriculaSection from '../../components/CurriculaSection';
import JourneysSection from '../../components/JourneysSection';
import HowItWorks from '../../components/HowItWorks';
import PlanAdjuster from '../../components/PlanAdjuster';
import PricingSection from '../../components/PricingSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import ContactSection from '../../components/ContactSection';
import Footer from '../../components/Footer';
import RegisterModal from '../../components/shared/RegisterModal';
import JourneyModal from '../../components/shared/JourneyModal';
import WhatsAppFAB from '../../components/WhatsAppFAB';
import ScrollToTop from '../../components/ScrollToTop';

export default function LandingPage() {
  const locale = useLocale();
  const t = useT();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState(null);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div dir={dir} lang={locale} style={{ 
      fontFamily: locale === 'ar' ? "'Tajawal', 'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
      backgroundColor: 'var(--bg-primary)',
      color: 'var(--text-primary)',
      transition: 'background-color 0.3s ease, color 0.3s ease'
    }}>
      <Navbar onOpenModal={openModal} />
      <main>
        <HeroSection onOpenModal={openModal} onSelectJourney={setSelectedJourney} />
        <DailyVerseCard />
        <AboutSection />
        <CurriculaSection onOpenModal={openModal} />
        <JourneysSection onSelectJourney={setSelectedJourney} />
        <HowItWorks />
        <PricingSection onOpenModal={openModal} />
        <PlanAdjuster onOpenModal={openModal} />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <RegisterModal isOpen={modalOpen} onClose={closeModal} />
      <JourneyModal journey={selectedJourney} onClose={() => setSelectedJourney(null)} />
      <WhatsAppFAB />
      <ScrollToTop />
    </div>
  );
}
