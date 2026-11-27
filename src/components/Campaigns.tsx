import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CAMPAIGN_BARS, CAMPAIGN_KPIS } from '../data/mock';

const Campaigns: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="campagnes" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
            Performance live
          </p>
          <h2
            className="mb-4 text-3xl font-bold text-[#003366] sm:text-4xl md:text-5xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Campagnes qui convertissent déjà
          </h2>
          <p className="text-base text-[#333]/80 md:text-lg">
            Suivi des KPI, coût d&apos;acquisition et portée sociale — vision
            claire pour optimiser chaque euro média.
          </p>
        </motion.div>

        <div className="mb-10 grid grid-cols-2 gap-3 md:mb-14 md:grid-cols-4 md:gap-5">
          {CAMPAIGN_KPIS.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl border border-[#003366]/08 bg-[#F7F9FC] p-4 md:p-6"
            >
              <p className="mb-2 text-xs text-[#333]/60 md:text-sm">
                {kpi.label}
              </p>
              <p
                className="mb-1 text-2xl font-bold text-[#003366] md:text-3xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {kpi.value}
              </p>
              <p className="text-xs font-semibold text-[#4CAF50] md:text-sm">
                {kpi.trend}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#003366] p-6 md:p-10"
        >
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3
              className="text-xl font-bold text-white md:text-2xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Répartition des canaux
            </h3>
            <p className="text-sm text-white/60">Score d&apos;engagement relatif</p>
          </div>

          <div className="space-y-5">
            {CAMPAIGN_BARS.map((bar, i) => (
              <div
                key={bar.channel}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group"
              >
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-white">{bar.channel}</span>
                  <span
                    className="font-semibold transition-colors"
                    style={{
                      color: hovered === i ? bar.color : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {bar.value}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10 md:h-4">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 * i, ease: 'easeOut' }}
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      background:
                        hovered === i
                          ? `linear-gradient(90deg, ${bar.color}, #fff)`
                          : `linear-gradient(90deg, ${bar.color}, ${bar.color}99)`,
                      boxShadow:
                        hovered === i ? `0 0 20px ${bar.color}66` : 'none',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Campaigns;
