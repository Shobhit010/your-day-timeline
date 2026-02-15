
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { DayEvent, Category, DailyInsight } from '../types';

interface InsightsPanelProps {
  events: DayEvent[];
  insight: DailyInsight | null;
  loading: boolean;
}

const CATEGORY_CHART_COLORS: Record<string, string> = {
  [Category.WORK]: '#6366f1',
  [Category.FOCUS]: '#8b5cf6',
  [Category.REST]: '#10b981',
  [Category.DISTRACTION]: '#f43f5e',
  [Category.SOCIAL]: '#f59e0b',
  [Category.HEALTH]: '#14b8a6',
  [Category.LEARNING]: '#06b6d4',
  [Category.SLEEP]: '#64748b',
};

const InsightsPanel: React.FC<InsightsPanelProps> = ({ events, insight, loading }) => {
  const categoryData = Object.values(Category).map(cat => ({
    name: cat,
    value: events.filter(e => e.category === cat).reduce((acc, curr) => acc + curr.duration, 0)
  })).filter(d => d.value > 0);

  const energyData = [
    { name: 'Energizing', value: events.filter(e => e.emotionalCharge === 'energizing').length },
    { name: 'Neutral', value: events.filter(e => !e.emotionalCharge || e.emotionalCharge === 'neutral').length },
    { name: 'Draining', value: events.filter(e => e.emotionalCharge === 'draining').length },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* Time Allocation */}
      <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
        <h3 className="text-sm font-semibold text-neutral-500 mb-4 uppercase tracking-wider">Time Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CATEGORY_CHART_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
           {categoryData.map(d => (
             <div key={d.name} className="flex items-center gap-1.5 text-xs font-medium text-neutral-600">
               <div className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_CHART_COLORS[d.name] }} />
               {d.name} ({d.value}h)
             </div>
           ))}
        </div>
      </div>

      {/* Energy Profile */}
      <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
        <h3 className="text-sm font-semibold text-neutral-500 mb-4 uppercase tracking-wider">Emotional Balance</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={energyData}>
              <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {energyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : index === 1 ? '#94a3b8' : '#f43f5e'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-xs text-neutral-400 leading-relaxed italic">
          High energy activities are vital. Draining moments are opportunities for growth or removal.
        </p>
      </div>

      {/* AI Daily Reflection */}
      <div className="bg-gradient-to-br from-indigo-50 to-violet-50 p-6 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="absolute -right-4 -top-4 opacity-10">
          <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" /></svg>
        </div>
        <h3 className="text-sm font-bold text-indigo-900 mb-4 flex items-center gap-2 uppercase tracking-wider">
          <span className="p-1 rounded bg-indigo-200">✨</span> Temporal Reflection
        </h3>
        
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
            <div className="h-4 bg-indigo-200 rounded w-1/2"></div>
            <div className="h-4 bg-indigo-200 rounded w-5/6"></div>
          </div>
        ) : insight ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-indigo-400 uppercase">The Flow</p>
              <p className="text-sm text-indigo-900 leading-relaxed font-medium">{insight.summary}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-bold text-emerald-600 uppercase">High Point</p>
                <p className="text-xs text-neutral-700 font-medium">{insight.topEnergyGiver}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-rose-600 uppercase">Energy Leak</p>
                <p className="text-xs text-neutral-700 font-medium">{insight.topEnergyDrainer}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-indigo-200">
              <p className="text-[10px] font-bold text-indigo-500 uppercase">For Tomorrow</p>
              <p className="text-sm text-indigo-800 font-bold italic">“{insight.suggestion}”</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-indigo-400 italic">Add some events and request a reflection to see insights.</p>
        )}
      </div>
    </div>
  );
};

export default InsightsPanel;
