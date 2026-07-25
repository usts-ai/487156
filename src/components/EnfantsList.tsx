import React from 'react';
import { motion } from 'framer-motion';
import { enfants } from '../data/mockData';

const statutColor: Record<string, string> = {
  Présent: 'bg-[#98FF98]/60 text-[#2E7D32]',
  Sieste: 'bg-[#ADD8E6]/70 text-[#1565C0]',
  Repas: 'bg-[#FFD700]/40 text-[#F57F17]',
  Sorti: 'bg-[#E6E6FA]/80 text-[#7B1FA2]',
};

const EnfantsList: React.FC = () => {
  return (
    <motion.section
      id="enfants"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.12)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#0D3B4C]">Suivi des enfants</h3>
          <p className="text-sm text-[#666]">Statut en temps réel · multi-structures</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="self-start px-4 py-2 rounded-full text-xs font-semibold text-[#007BFF] bg-[#ADD8E6]/35 hover:bg-[#ADD8E6]/55 transition-colors"
        >
          Voir tous les dossiers
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {enfants.map((enfant, i) => (
          <motion.article
            key={enfant.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.45 }}
            whileHover={{ y: -6, boxShadow: '0 20px 40px -16px rgba(13,59,76,0.2)' }}
            className="flex gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#F5F5F5]/80 to-white border border-[#E8F4F8] cursor-pointer"
          >
            <div className="relative shrink-0">
              <img
                src={enfant.photo}
                alt={enfant.nom}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover ring-2 ring-white shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#66BB6A] ring-2 ring-white" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-bold text-[#0D3B4C] text-sm truncate">{enfant.nom}</h4>
                <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${statutColor[enfant.statut] || ''}`}>
                  {enfant.statut}
                </span>
              </div>
              <p className="text-xs text-[#777] mt-0.5">{enfant.age}</p>
              <p className="text-xs text-[#007BFF] font-medium mt-1 truncate">{enfant.activite}</p>
              <p className="text-[10px] text-[#999] mt-0.5 truncate">{enfant.structure}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export default EnfantsList;
