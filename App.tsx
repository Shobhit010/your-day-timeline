
import React, { useState, useEffect, useCallback } from 'react';
import Timeline from './components/Timeline';
import InsightsPanel from './components/InsightsPanel';
import EventModal from './components/EventModal';
import { DayEvent, DailyInsight, Category } from './types';
import { analyzeDay } from './services/geminiService';

const INITIAL_EVENTS: DayEvent[] = [
  { id: '1', title: 'Deep Sleep', category: Category.SLEEP, startTime: 0, duration: 7, notes: 'Restorative rest.', emotionalCharge: 'neutral' },
  { id: '2', title: 'Morning Coffee & Journal', category: Category.REST, startTime: 7.5, duration: 1, notes: 'Quiet time before the storm.', emotionalCharge: 'energizing' },
  { id: '3', title: 'Product Architecture', category: Category.FOCUS, startTime: 9, duration: 3, notes: 'Focused on the new dashboard.', emotionalCharge: 'energizing' },
  { id: '4', title: 'Lunch Break', category: Category.HEALTH, startTime: 12, duration: 1, emotionalCharge: 'neutral' },
  { id: '5', title: 'Emails & Slack', category: Category.WORK, startTime: 13, duration: 2, notes: 'Feeling a bit drained by notifications.', emotionalCharge: 'draining' },
  { id: '6', title: 'Gym Session', category: Category.HEALTH, startTime: 17, duration: 1.5, notes: 'Hard leg day.', emotionalCharge: 'energizing' },
];

const App: React.FC = () => {
  const [events, setEvents] = useState<DayEvent[]>(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<Partial<DayEvent> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [insight, setInsight] = useState<DailyInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const handleRequestAnalysis = useCallback(async () => {
    setLoadingInsight(true);
    try {
      const result = await analyzeDay(events);
      setInsight(result);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setLoadingInsight(false);
    }
  }, [events]);

  const handleSaveEvent = (event: DayEvent) => {
    setEvents(prev => {
      const index = prev.findIndex(e => e.id === event.id);
      if (index > -1) {
        const next = [...prev];
        next[index] = event;
        return next;
      }
      return [...prev, event];
    });
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleAddAtHour = (hour: number) => {
    setSelectedEvent({ startTime: hour, duration: 1 });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pb-24">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 pt-12 pb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">Your Day as a Timeline</h1>
          <p className="text-neutral-500 mt-2 font-medium">Visualization • Reflection • Design</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleRequestAnalysis}
            disabled={loadingInsight}
            className="px-6 py-3 rounded-full bg-white border border-neutral-200 text-neutral-700 font-bold text-sm shadow-sm hover:shadow-md hover:bg-neutral-50 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loadingInsight ? 'Reflecting...' : '✨ Request Reflection'}
          </button>
          <button 
            onClick={() => { setSelectedEvent(null); setIsModalOpen(true); }}
            className="px-6 py-3 rounded-full bg-neutral-900 text-white font-bold text-sm shadow-lg hover:bg-neutral-800 transition-all active:scale-95"
          >
            Add Moment
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6">
        <section className="mb-8">
           <Timeline 
             events={events} 
             onEventClick={(e) => { setSelectedEvent(e); setIsModalOpen(true); }}
             onAddEvent={handleAddAtHour}
           />
        </section>

        <section className="max-w-7xl mx-auto">
          <InsightsPanel 
            events={events} 
            insight={insight} 
            loading={loadingInsight} 
          />
        </section>
      </main>

      {/* Reflection Footer */}
      <footer className="max-w-2xl mx-auto mt-20 text-center px-6">
        <div className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm space-y-4">
          <p className="text-neutral-400 text-xs font-bold uppercase tracking-[0.2em]">The Ritual</p>
          <h2 className="text-2xl font-semibold text-neutral-800 leading-tight">
            “How we spend our days is, of course, how we spend our lives.”
          </h2>
          <p className="text-neutral-500 italic text-sm">— Annie Dillard</p>
        </div>
      </footer>

      {/* Modals */}
      {isModalOpen && (
        <EventModal 
          event={selectedEvent} 
          onSave={handleSaveEvent} 
          onDelete={handleDeleteEvent}
          onClose={() => { setIsModalOpen(false); setSelectedEvent(null); }}
        />
      )}
    </div>
  );
};

export default App;
