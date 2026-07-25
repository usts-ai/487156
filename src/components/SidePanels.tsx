import React from 'react';
import { motion } from 'framer-motion';
import { notifications, evenements } from '../data/mockData';

const typeStyle: Record<string, string> = {
  message: 'from-[#40E0D0]/20 to-[#ADD8E6]/30',
  alerte: 'from-[#E2725B]/25 to-[#FFD700]/20',
  info: 'from-[#E6E6FA]/50 to-[#ADD8E6]/30',
  facture: 'from-[#98FF98]/40 to-[#40E0D0]/20',
};

const SidePanels: React.FC = () => {
  return (
    <div id="parents" className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
      >
        <h3 className="text-lg font-bold text-[#0D3B4C] mb-1">Espace parents</h3>
        <p className="text-sm text-[#666] mb-5">Notifications & messagerie instantanée</p>
        <ul className="space-y-3">
          {notifications.map((n, i) => (
            <motion.li
              key={n.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.015, x: 4 }}
              className={`p-3.5 rounded-2xl bg-gradient-to-r ${typeStyle[n.type]} border border-white/50`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-bold text-[#0D3B4C]">{n.parent}</span>
                <span className="text-[10px] text-[#888] shrink-0">{n.heure}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#444] leading-relaxed">{n.message}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
      >
        <h3 className="text-lg font-bold text-[#0D3B4C] mb-1">Planning du jour</h3>
        <p className="text-sm text-[#666] mb-5">Agenda des activités</p>
        <div className="relative pl-2">
          <div className="absolute left-[21px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#40E0D0] via-[#7B1FA2] to-[#FFD700]" />
          <ul className="space-y-4">
            {evenements.map((e, i) => (
              <motion.li
                key={e.heure}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="relative flex gap-4 items-start"
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="relative z-10 w-8 h-8 rounded-full bg-white border-2 border-[#40E0D0] flex items-center justify-center shrink-0 shadow-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-[#7B1FA2]" />
                </motion.div>
                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs font-bold text-[#007BFF]">{e.heure}</span>
                    <span className="text-sm font-semibold text-[#0D3B4C]">{e.titre}</span>
                  </div>
                  <p className="text-xs text-[#888] mt-0.5">{e.lieu}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

export default SidePanels;
