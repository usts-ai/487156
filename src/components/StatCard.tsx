import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  delta: string;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, suffix = '', delta, color, delay = 0 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [value, delay]);

  const positive = delta.startsWith('+');

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative group overflow-hidden rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-5 sm:p-6 shadow-[0_8px_40px_-12px_rgba(13,59,76,0.15)]"
    >
      <div
        className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
        style={{ background: color }}
      />
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center"
          style={{ background: `${color}33` }}
        >
          <div className="w-3 h-3 rounded-full" style={{ background: color }} />
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            positive ? 'bg-[#98FF98]/50 text-[#2E7D32]' : 'bg-[#E2725B]/20 text-[#C62828]'
          }`}
        >
          {delta}
        </span>
      </div>
      <p className="text-3xl sm:text-4xl font-extrabold text-[#0D3B4C] tracking-tight">
        {display}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-[#555] font-medium">{label}</p>
    </motion.div>
  );
};

export default StatCard;
