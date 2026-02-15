
import React, { useState } from 'react';
import { DayEvent, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface EventModalProps {
  event: Partial<DayEvent> | null;
  onSave: (event: DayEvent) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, onSave, onDelete, onClose }) => {
  const [formData, setFormData] = useState<Partial<DayEvent>>({
    id: Math.random().toString(36).substr(2, 9),
    title: '',
    category: Category.WORK,
    startTime: 9,
    duration: 1,
    notes: '',
    emotionalCharge: 'neutral',
    ...event
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.startTime !== undefined && formData.duration !== undefined) {
      onSave(formData as DayEvent);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden transform animate-in slide-in-from-bottom-4 zoom-in-95 duration-300">
        <div className="px-8 pt-8 pb-4 flex justify-between items-center border-b border-neutral-100">
          <h2 className="text-2xl font-bold text-neutral-800">
            {event?.id ? 'Edit Moment' : 'Design Your Moment'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
            <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Activity Title</label>
            <input
              autoFocus
              required
              className="w-full text-lg border-b-2 border-neutral-100 focus:border-indigo-500 outline-none transition-colors py-2"
              placeholder="What are you doing?"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Category</label>
              <select
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 ring-indigo-500/20"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
              >
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0) + cat.slice(1).toLowerCase()}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Vibe</label>
              <select
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 ring-indigo-500/20"
                value={formData.emotionalCharge}
                onChange={e => setFormData({ ...formData, emotionalCharge: e.target.value as any })}
              >
                <option value="neutral">Neutral</option>
                <option value="energizing">Energizing</option>
                <option value="draining">Draining</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Start Hour (0-23)</label>
              <input
                type="number"
                step="0.25"
                min="0"
                max="23.75"
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2 text-sm outline-none"
                value={formData.startTime}
                onChange={e => setFormData({ ...formData, startTime: parseFloat(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Duration (Hours)</label>
              <input
                type="number"
                step="0.25"
                min="0.25"
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2 text-sm outline-none"
                value={formData.duration}
                onChange={e => setFormData({ ...formData, duration: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-neutral-400 tracking-widest">Personal Notes</label>
            <textarea
              className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm outline-none min-h-[100px] resize-none"
              placeholder="Reflect on this block of time..."
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <div className="flex gap-4 pt-4">
            {event?.id && (
              <button
                type="button"
                onClick={() => onDelete(formData.id!)}
                className="flex-1 py-3 px-6 rounded-2xl border border-rose-100 text-rose-500 font-bold text-sm hover:bg-rose-50 transition-colors"
              >
                Delete
              </button>
            )}
            <button
              type="submit"
              className="flex-[2] py-3 px-6 rounded-2xl bg-neutral-900 text-white font-bold text-sm hover:bg-neutral-800 transition-all shadow-lg active:scale-95"
            >
              Save Moment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
