import { motion } from 'motion/react';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { ActivitySection } from '../components/sections/ActivitySection';
import { ContactSection } from '../components/sections/ContactSection';
import { DocumentationSection } from '../components/sections/DocumentationSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ParticipantSection } from '../components/sections/ParticipantSection';
import { TimelineSection } from '../components/sections/TimelineSection';
import { ScrollToTop } from '../components/ui/ScrollToTop';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-slate-50 text-slate-900"
    >
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ActivitySection />
        <DocumentationSection />
        <ParticipantSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </motion.div>
  );
}
