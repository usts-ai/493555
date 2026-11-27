import React from 'react';
import { motion } from 'framer-motion';
import { CATALOGUE } from '../data/mock';

const Catalogue: React.FC = () => {
  return (
    <section id="catalogue" className="bg-[#003366] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#00C9FF]">
              Catalogue vendeurs
            </p>
            <h2
              className="text-3xl font-bold text-white sm:text-4xl md:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              10 000 articles prêts à séduire
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/70 md:text-base">
            Des créatifs promotionnels nés du vrai catalogue — authenticité et
            désirabilité pour les campagnes sociales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CATALOGUE.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -10 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001a38] via-[#001a38]/40 to-transparent transition-opacity duration-500 group-hover:from-[#FF6600]/90" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p
                  className="mb-1 text-xl font-bold text-white"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {item.title}
                </p>
                <p className="text-sm text-white/80">{item.count}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalogue;
