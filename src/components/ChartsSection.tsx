import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { presenceData, activitesData } from '../data/mockData';

const ChartsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-6">
      <motion.div
        id="activites"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-3 rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h3 className="text-lg font-bold text-[#0D3B4C]">Présence hebdomadaire</h3>
            <p className="text-sm text-[#666]">Évolution des effectifs sur 5 jours</p>
          </div>
          <div className="flex gap-3 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#40E0D0]" /> Présents
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E6FA]" /> Absents
            </span>
          </div>
        </div>
        <div className="h-56 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={presenceData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gradPresents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#40E0D0" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#40E0D0" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradAbsents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B1FA2" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#7B1FA2" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8F4F8" vertical={false} />
              <XAxis dataKey="jour" tick={{ fill: '#668', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#668', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: 'none',
                  boxShadow: '0 12px 40px rgba(13,59,76,0.15)',
                  fontSize: 13,
                }}
              />
              <Area
                type="monotone"
                dataKey="presents"
                name="Présents"
                stroke="#40E0D0"
                strokeWidth={3}
                fill="url(#gradPresents)"
                animationDuration={1600}
              />
              <Area
                type="monotone"
                dataKey="absents"
                name="Absents"
                stroke="#7B1FA2"
                strokeWidth={2}
                fill="url(#gradAbsents)"
                animationDuration={1800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="lg:col-span-2 rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
      >
        <h3 className="text-lg font-bold text-[#0D3B4C]">Répartition du jour</h3>
        <p className="text-sm text-[#666] mb-4">Activités en cours</p>
        <div className="h-48 sm:h-56 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={activitesData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                animationDuration={1400}
              >
                {activitesData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="white" strokeWidth={3} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 16,
                  border: 'none',
                  boxShadow: '0 12px 40px rgba(13,59,76,0.15)',
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-[#0D3B4C]">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-[#888]">Occupé</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {activitesData.map((a) => (
            <div key={a.name} className="flex items-center gap-2 text-xs font-medium text-[#444]">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: a.color }} />
              {a.name} · {a.value}%
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ChartsSection;
