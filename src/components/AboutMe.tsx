/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Award, Briefcase, Users, Code2 } from 'lucide-react';

export default function AboutMe() {
  const getIcon = (label: string) => {
    switch (label) {
      case 'Anos de Experiência':
        return <Briefcase size={20} className="text-orange-500" />;
      case 'Projetos Entregues':
        return <Award size={20} className="text-orange-500" />;
      case 'Clientes Satisfeitos':
        return <Users size={20} className="text-orange-500" />;
      default:
        return <Code2 size={20} className="text-orange-500" />;
    }
  };

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-white text-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Left Column: Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative group w-full max-w-[360px]"
            >
              {/* Outer Glow/Shedow decoration */}
              <div className="absolute inset-4 bg-orange-500/10 rounded-2xl blur-xl group-hover:bg-orange-500/15 transition-colors duration-500"></div>

              {/* White card border with picture */}
              <div className="relative bg-white p-4 rounded-2xl shadow-xl shadow-neutral-200/80 border border-neutral-100 transition-transform duration-500 transform group-hover:scale-[1.02]">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
                  <img
                    id="about-portrait-img"
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Decorative accent squares */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-orange-500 rounded-tl-md pointer-events-none"></div>
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-orange-500 rounded-br-md pointer-events-none"></div>
            </motion.div>
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-6 font-sans relative inline-block"
              >
                Sobre Mim
                <span className="absolute bottom-[-8px] left-0 w-16 h-[3px] bg-orange-500"></span>
              </h2>

              {/* Description Paragraphs */}
              <div className="text-neutral-600 text-sm sm:text-base leading-relaxed space-y-5 mb-10 font-sans">
                {PERSONAL_INFO.aboutDetailed.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Achievement Stats Grid */}
              <div id="about-stats-grid" className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {PERSONAL_INFO.stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="bg-neutral-50 border border-neutral-100 p-4 rounded-xl flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-neutral-200 transition-all duration-300"
                  >
                    <div className="p-2 bg-orange-500/10 rounded-lg mb-3">
                      {getIcon(stat.label)}
                    </div>
                    <span className="text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight font-sans">
                      {stat.value}
                    </span>
                    <span className="text-[11px] md:text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 leading-snug">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
