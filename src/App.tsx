import { useEffect, useState } from 'react';
import { DEFAULT_EVENT_DATA, type EventConfig } from './data/eventData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectOverviewSection } from './components/ProjectOverviewSection';
import { EventAndRouteSection } from './components/EventAndRouteSection';
import { SponsorsSection } from './components/SponsorsSection';
import { FaqContactFooter } from './components/FaqContactFooter';
import { DataEditorDrawer } from './components/DataEditorDrawer';

const STORAGE_KEY = 'papanoelada_event_config_v7';

export default function App() {
  const [eventData, setEventData] = useState<EventConfig>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_EVENT_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors and use default
    }
    return DEFAULT_EVENT_DATA;
  });

  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(eventData));
    } catch {
      // Ignore storage quota issues
    }
  }, [eventData]);

  const handleResetData = () => {
    setEventData(DEFAULT_EVENT_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F7F5F2]">
      <Navbar />

      <main id="contenido-principal">
        <HeroSection hero={eventData.hero} />

        <ProjectOverviewSection
          about={eventData.about}
          steps30s={eventData.steps30s}
          historyQuote={eventData.historyQuote}
          editions={eventData.editions}
          cause={eventData.cause}
        />

        <EventAndRouteSection
          nextEdition={eventData.nextEdition}
          routeStops={eventData.routeStops}
        />

        <SponsorsSection sponsors={eventData.sponsors} />

        <FaqContactFooter
          faqs={eventData.faqs}
          onOpenDataEditor={() => setEditorOpen(true)}
        />
      </main>

      <DataEditorDrawer
        open={editorOpen}
        data={eventData}
        onSave={(next) => setEventData(next)}
        onReset={handleResetData}
        onClose={() => setEditorOpen(false)}
      />
    </div>
  );
}
