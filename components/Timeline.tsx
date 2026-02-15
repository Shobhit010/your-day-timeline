
import React, { useRef, useEffect } from 'react';
import { DayEvent, Category } from '../types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../constants';

interface TimelineProps {
  events: DayEvent[];
  onEventClick: (event: DayEvent) => void;
  onAddEvent: (startTime: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({ events, onEventClick, onAddEvent }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const PIXELS_PER_HOUR = 240; // Desktop width of one hour block

  useEffect(() => {
    // Scroll to current hour on mount
    if (scrollRef.current) {
      const currentHour = new Date().getHours();
      scrollRef.current.scrollLeft = (currentHour - 1) * PIXELS_PER_HOUR;
    }
  }, []);

  const formatHour = (h: number) => {
    return h === 0 ? '12 AM' : h === 12 ? '12 PM' : h > 12 ? `${h - 12} PM` : `${h} AM`;
  };

  return (
    <div className="relative w-full overflow-hidden bg-white rounded-2xl shadow-sm border border-neutral-100">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto custom-scrollbar relative py-12 px-8 select-none"
        style={{ scrollBehavior: 'smooth' }}
      >
        {/* Timeline Grid Background */}
        <div className="flex" style={{ width: `${24 * PIXELS_PER_HOUR}px` }}>
          {hours.map(h => (
            <div 
              key={h} 
              onClick={() => onAddEvent(h)}
              className="flex-shrink-0 h-[400px] border-l border-neutral-100 relative group cursor-pointer hover:bg-neutral-50/50 transition-colors"
              style={{ width: `${PIXELS_PER_HOUR}px` }}
            >
              <span className="absolute -top-8 left-2 text-xs font-medium text-neutral-400">
                {formatHour(h)}
              </span>
              <div className="absolute top-0 left-0 w-px h-full bg-neutral-100 group-hover:bg-neutral-200" />
            </div>
          ))}
        </div>

        {/* Events Layer */}
        <div className="absolute top-12 left-8 h-[360px] pointer-events-none">
          {events.map(event => (
            <div
              key={event.id}
              onClick={(e) => {
                e.stopPropagation();
                onEventClick(event);
              }}
              className={`absolute top-4 pointer-events-auto cursor-pointer rounded-xl border p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 active:scale-95 group ${CATEGORY_COLORS[event.category]}`}
              style={{
                left: `${event.startTime * PIXELS_PER_HOUR}px`,
                width: `${event.duration * PIXELS_PER_HOUR - 4}px`,
                height: '320px',
              }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded-md bg-white/50 backdrop-blur-sm">
                      {CATEGORY_ICONS[event.category]}
                    </span>
                    <h3 className="font-semibold text-sm truncate">{event.title}</h3>
                  </div>
                  <span className="text-[10px] opacity-70 font-mono">
                    {event.duration}h
                  </span>
                </div>
                
                <p className="text-xs opacity-80 line-clamp-4 leading-relaxed italic">
                  {event.notes || "No notes for this block."}
                </p>

                <div className="mt-auto flex gap-1 items-center">
                  {event.emotionalCharge === 'energizing' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                   {event.emotionalCharge === 'draining' && (
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                  )}
                  <span className="text-[10px] uppercase tracking-wider font-bold opacity-40">
                    {event.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Time Marker */}
        <CurrentTimeMarker pixelsPerHour={PIXELS_PER_HOUR} />
      </div>
    </div>
  );
};

const CurrentTimeMarker: React.FC<{ pixelsPerHour: number }> = ({ pixelsPerHour }) => {
  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const hours = now.getHours() + now.getMinutes() / 60;
  const position = hours * pixelsPerHour;

  return (
    <div 
      className="absolute top-0 bottom-0 z-10 pointer-events-none"
      style={{ left: `calc(32px + ${position}px)` }}
    >
      <div className="w-px h-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
      <div className="absolute top-0 -translate-x-1/2 w-3 h-3 bg-rose-500 rounded-full border-2 border-white" />
      <div className="absolute top-4 -translate-x-1/2 whitespace-nowrap bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-lg">
        NOW
      </div>
    </div>
  );
};

export default Timeline;
