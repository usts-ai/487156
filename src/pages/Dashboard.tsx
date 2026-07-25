import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartsSection from '../components/ChartsSection';
import EnfantsList from '../components/EnfantsList';
import SidePanels from '../components/SidePanels';
import { stats, structures, gallery } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [structure, setStructure] = useState('all');
  const [view, setView] = useState<'vue' | 'sante' | 'photos'>('vue');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <div className="fixed inset-0 -z-10 bg-[#F5F5F5]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#ADD8E6_0%,_transparent_50%),radial-gradient(ellipse_at_bottom_right,_#E6E6FA_0%,_transparent_55%),radial-gradient(ellipse_at_top_right,_#98FF98_0%,_transparent_40%)] opacity-70" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%230D3B4C\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
      </div>

      <Header />

      <main className="pt-20 sm:pt-24">
        <section id="dashboard" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden min-h-[280px] sm:min-h-[340px]">
            <img
              src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1400&h=700&fit=crop&q=80"
              alt="Enfants en crèche"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D3B4C]/92 via-[#0D3B4C]/70 to-[#7B1FA2]/45" />
            <div className="relative z-10 p-6 sm:p-10 lg:p-14 flex flex-col justify-end min-h-[280px] sm:min-h-[340px]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold text-[#40E0D0] uppercase tracking-widest mb-4 border border-white/20"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#98FF98] animate-pulse" />
                Temps réel · RGPD
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-xl"
              >
                Pilotez vos crèches
                <span className="block bg-gradient-to-r from-[#40E0D0] to-[#98FF98] bg-clip-text text-transparent">
                  en toute sérénité
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-3 sm:mt-4 text-sm sm:text-base text-white/75 max-w-md leading-relaxed"
              >
                Suivi quotidien, dossiers enfants et communication parents — une seule plateforme multi-structures.
              </motion.p>
            </div>
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-between">
            <div className="relative">
              <select
                value={structure}
                onChange={(e) => setStructure(e.target.value)}
                className="appearance-none w-full sm:w-auto min-w-[220px] pl-4 pr-10 py-2.5 rounded-2xl bg-white/90 border border-[#ADD8E6]/50 text-sm font-semibold text-[#0D3B4C] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#40E0D0]/40"
              >
                {structures.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#007BFF]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </div>

            <div className="flex p-1 rounded-2xl bg-white/70 border border-white/60 backdrop-blur-sm self-start sm:self-auto overflow-x-auto">
              {(
                [
                  { id: 'vue' as const, label: 'Vue globale' },
                  { id: 'sante' as const, label: 'Santé' },
                  { id: 'photos' as const, label: 'Galerie' },
                ]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className="relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap transition-colors"
                >
                  {view === tab.id && (
                    <motion.span
                      layoutId="tabPill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${view === tab.id ? 'text-white' : 'text-[#555]'}`}>
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6 pb-8">
          {view === 'vue' && (
            <motion.div
              key="vue"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-5 sm:space-y-6"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {stats.map((s, i) => (
                  <StatCard
                    key={s.id}
                    label={s.label}
                    value={s.value}
                    suffix={s.suffix}
                    delta={s.delta}
                    color={s.color}
                    delay={i * 0.1}
                  />
                ))}
              </div>
              <ChartsSection />
              <EnfantsList />
              <SidePanels />
            </motion.div>
          )}

          {view === 'sante' && (
            <motion.div
              key="sante"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-6 sm:p-10 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
            >
              <h3 className="text-xl font-bold text-[#0D3B4C] mb-2">Suivi santé & vaccinations</h3>
              <p className="text-sm text-[#666] mb-8 max-w-lg">
                Visualisez les rappels vaccins, allergies et autorisations parentales pour chaque structure.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'Vaccins à jour', value: '96%', color: '#66BB6A' },
                  { title: 'Allergies signalées', value: '18', color: '#E2725B' },
                  { title: 'Autorisations OK', value: '99%', color: '#40E0D0' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12 }}
                    whileHover={{ y: -6 }}
                    className="p-6 rounded-2xl text-center border border-white/50"
                    style={{ background: `linear-gradient(135deg, ${item.color}22, white)` }}
                  >
                    <p className="text-4xl font-extrabold" style={{ color: item.color }}>
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#444]">{item.title}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-[#E6E6FA]/60 to-[#ADD8E6]/40 border border-[#ADD8E6]/40">
                <p className="text-sm text-[#0D3B4C] font-medium">
                  2 rappels vaccination en attente — dossiers Lucas Bernard et Adam Moreau.
                </p>
              </div>
            </motion.div>
          )}

          {view === 'photos' && (
            <motion.div
              key="photos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-lg font-bold text-[#0D3B4C] mb-1">Galerie du jour</h3>
              <p className="text-sm text-[#666] mb-5">Moments partagés avec les parents</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {gallery.map((src, i) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.03, zIndex: 2 }}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group"
                  >
                    <img src={src} alt={`Activité crèche ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B4C]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-xs text-white font-semibold">Partager aux parents</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
