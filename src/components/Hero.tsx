/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  // Background code lines to simulate code editor mockup
  const codeLines = [
    'const developer = { name: "Marlon Almeida", role: "Web Developer" };',
    'import { createUserExperience } from "@marlon/ux-design";',
    'function buildExcellentApplications() {',
    '  return performance.optimize().then(renderBeautifulUI);',
    '}',
    'export default buildExcellentApplications;',
    '// Design + Code = Perfect Harmony',
    '<Portfolio owner={developer} state="active" />'
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-neutral-950 flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Code Editor Background Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src="/src/assets/images/hero_bg_editor_1782766960413.jpg"
          alt="Visual Studio Code Background"
          className="w-full h-full object-cover opacity-90 filter brightness-[0.8] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/30 via-transparent to-neutral-950"></div>
      </div>

      {/* Glow effects simulating the mockup's warm glowing accents */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-orange-600/15 rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-orange-500/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none z-0"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>

      {/* Main Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center z-10 flex flex-col items-center">
        {/* Terminal Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-neutral-900/80 border border-neutral-800 rounded-full px-4 py-1.5 mb-8 text-neutral-400 text-xs md:text-sm font-mono backdrop-blur-sm"
        >
          <Terminal size={14} className="text-orange-500" />
          <span>npx marlon-almeida --welcome</span>
        </motion.div>

        {/* Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 font-sans"
        >
          {PERSONAL_INFO.name}
          <div className="mt-2 text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-neutral-400 font-medium">Desenvolvedor </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 drop-shadow-[0_2px_15px_rgba(249,115,22,0.4)]">
              Web
            </span>
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-xl md:max-w-2xl text-base sm:text-lg md:text-xl text-neutral-400 leading-relaxed font-sans mb-10"
        >
          {PERSONAL_INFO.bio}
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-say-hello-btn"
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Diga Olá</span>
            <ArrowRight size={18} />
          </button>

          <button
            id="hero-view-portfolio-btn"
            onClick={() => onNavigate('projects')}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-neutral-900/80 hover:bg-neutral-800/80 text-white font-medium py-4 px-8 rounded-full border border-neutral-800 hover:border-neutral-700 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            Ver Portfolio
          </button>
        </motion.div>
      </div>

      {/* Decorative Slide-down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none text-neutral-500 animate-bounce">
        <span className="text-[10px] uppercase tracking-widest font-mono mb-2">Rolar para baixo</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-500 to-transparent"></div>
      </div>
    </section>
  );
}
