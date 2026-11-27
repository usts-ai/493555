import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '../data/mock';

const Timeline: React.FC = () => {
  return (
    <section id="calendrier" className="bg-[#F7F9FC] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
            Calendrier
          </p>
          <h2
            className="mb-4 text-3xl font-bold text-[#003366] sm:text-4xl md:text-5xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Du cadrage au lancement 2027
          </h2>
          <p className="text-base text-[#333]/80 md:text-lg">
            Un parcours en six étapes, synchronisé avec le budget média et la
            montée en puissance des vendeurs.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6600] via-[#00C9FF] to-[#92FE9D] md:left-1/2" />

          <div className="space-y-8 md:space-y-12">
            {TIMELINE.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, x: left ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                  className="relative flex"
                >
                  <div
                    className={`ml-12 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                      left ? 'md:mr-auto md:pr-4' : 'md:ml-auto md:pl-4'
                    }`}
                  >
                    <div className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-[#FF6600] shadow-lg shadow-[#FF6600]/50 md:left-1/2" />
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      className="rounded-2xl border border-[#003366]/08 bg-white p-5 shadow-sm md:p-7"
                    >
                      <span
                        className="mb-2 inline-block bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-sm font-bold text-transparent"
                        style={{ fontFamily: 'Syne, sans-serif' }}
                      >
                        Phase {step.phase}
                      </span>
                      <h3
                        className="mb-2 text-xl font-bold text-[#003366] md:text-2xl"
                        style={{ fontFamily: 'Syne, sans-serif' }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#333]/75 md:text-base">
                        {step.text}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
