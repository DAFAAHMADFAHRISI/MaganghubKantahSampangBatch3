import { lazy, Suspense } from 'react';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { HeroSection } from '../components/sections/HeroSection';
import { ScrollToTop } from '../components/ui/ScrollToTop';

const AboutSection = lazy(() =>
  import('../components/sections/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const ActivitySection = lazy(() =>
  import('../components/sections/ActivitySection').then((m) => ({ default: m.ActivitySection })),
);
const DocumentationSection = lazy(() =>
  import('../components/sections/DocumentationSection').then((m) => ({
    default: m.DocumentationSection,
  })),
);
const ParticipantSection = lazy(() =>
  import('../components/sections/ParticipantSection').then((m) => ({
    default: m.ParticipantSection,
  })),
);
const TimelineSection = lazy(() =>
  import('../components/sections/TimelineSection').then((m) => ({ default: m.TimelineSection })),
);
const ContactSection = lazy(() =>
  import('../components/sections/ContactSection').then((m) => ({ default: m.ContactSection })),
);

function SectionFallback() {
  return <div className="min-h-[240px] w-full animate-pulse bg-slate-100/60" aria-hidden="true" />;
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ActivitySection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <DocumentationSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ParticipantSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <TimelineSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
