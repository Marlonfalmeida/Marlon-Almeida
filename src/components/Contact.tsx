/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { ContactFormInput } from '../types';
import {
  Send,
  Linkedin,
  Twitter,
  Instagram,
  FileText,
  X,
  Mail,
  MapPin,
  Check,
  Briefcase,
  GraduationCap,
  Sparkles,
  Download
} from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState<ContactFormInput>({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setForm({ name: '', email: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950 text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Main Box Card from the Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-2xl shadow-black/50"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2
                  id="contact-heading"
                  className="text-3xl font-bold tracking-tight text-white mb-2 font-sans"
                >
                  Contato
                </h2>
                <p className="text-neutral-400 text-sm mb-8">
                  Tem uma ideia para um projeto ou quer conversar sobre uma oportunidade de trabalho? Me envie uma mensagem!
                </p>

                {/* Form */}
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="form-name" className="sr-only">
                        Nome
                      </label>
                      <input
                        type="text"
                        id="form-name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Nome"
                        required
                        disabled={isSubmitting || isSuccess}
                        className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-300 disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label htmlFor="form-email" className="sr-only">
                        Email
                      </label>
                      <input
                        type="email"
                        id="form-email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Email"
                        required
                        disabled={isSubmitting || isSuccess}
                        className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-300 disabled:opacity-50"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="form-message" className="sr-only">
                      Mensagem
                    </label>
                    <textarea
                      id="form-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Mensagem"
                      required
                      disabled={isSubmitting || isSuccess}
                      className="w-full bg-neutral-950/70 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-300 resize-none disabled:opacity-50"
                    ></textarea>
                  </div>

                  <AnimatePresence mode="wait">
                    {isSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-xl text-sm flex items-center space-x-2"
                      >
                        <Check size={16} />
                        <span>Obrigado! Sua mensagem foi enviada com sucesso.</span>
                      </motion.div>
                    ) : (
                      <button
                        type="submit"
                        id="submit-contact-form"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center space-x-2 bg-neutral-800 hover:bg-neutral-750 text-white hover:text-orange-400 font-semibold py-3 px-6 rounded-xl border border-neutral-700/80 hover:border-orange-500/30 transition-all duration-300 disabled:opacity-50 cursor-pointer text-sm"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <span>Enviar Mensagem</span>
                            <Send size={14} />
                          </>
                        )}
                      </button>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>

            {/* Right Column: Social Media and CV */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-800/80 pt-8 lg:pt-0 lg:pl-12">
              <div>
                <h3 className="text-xl font-bold text-white mb-6 font-sans">
                  Redes Sociais
                </h3>

                {/* Social Icons matching mockup layout colors */}
                <div id="social-links-grid" className="flex items-center space-x-4 mb-10">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-3 bg-neutral-950 hover:bg-orange-500/10 border border-neutral-800 hover:border-orange-500/30 rounded-xl text-neutral-400 hover:text-orange-500 transition-all duration-300 shadow-md transform hover:-translate-y-1"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter"
                    className="p-3 bg-neutral-950 hover:bg-orange-500/10 border border-neutral-800 hover:border-orange-500/30 rounded-xl text-neutral-400 hover:text-orange-500 transition-all duration-300 shadow-md transform hover:-translate-y-1"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href={PERSONAL_INFO.telegram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                    className="p-3 bg-neutral-950 hover:bg-orange-500/10 border border-neutral-800 hover:border-orange-500/30 rounded-xl text-neutral-400 hover:text-orange-500 transition-all duration-300 shadow-md transform hover:-translate-y-1"
                  >
                    <Send size={20} className="transform -rotate-12" />
                  </a>
                  <a
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="p-3 bg-neutral-950 hover:bg-orange-500/10 border border-neutral-800 hover:border-orange-500/30 rounded-xl text-neutral-400 hover:text-orange-500 transition-all duration-300 shadow-md transform hover:-translate-y-1"
                  >
                    <Instagram size={20} />
                  </a>
                </div>

                {/* Location & Direct Email info */}
                <div className="space-y-3.5 mb-10">
                  <div className="flex items-center space-x-3 text-neutral-400 text-sm">
                    <Mail size={16} className="text-orange-500" />
                    <span className="hover:text-white transition-colors cursor-pointer">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-neutral-400 text-sm">
                    <MapPin size={16} className="text-orange-500" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              {/* Big CV Download Button from mockup */}
              <div>
                <button
                  id="download-cv-btn"
                  onClick={() => setIsCvOpen(true)}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer text-center"
                >
                  <FileText size={18} />
                  <span>Download CV</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CV Interactive Modal Viewer */}
      <AnimatePresence>
        {isCvOpen && (
          <div
            id="cv-modal-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm"
            onClick={() => setIsCvOpen(false)}
          >
            <motion.div
              id="cv-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-3xl bg-white text-neutral-900 border border-neutral-200 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with quick close */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-neutral-50">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Sparkles size={12} className="text-orange-500 animate-pulse" />
                  Visualização de Curriculo
                </span>
                <button
                  id="close-cv-btn"
                  onClick={() => setIsCvOpen(false)}
                  className="text-neutral-500 hover:text-neutral-900 p-1.5 rounded-full hover:bg-neutral-200/60 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* CV Sheet Body (Fully Styled as a printable professional resume) */}
              <div className="flex-1 overflow-y-auto p-6 md:p-10 font-sans leading-relaxed text-sm md:text-base text-neutral-700">
                <div className="max-w-2xl mx-auto space-y-8">
                  {/* CV Header */}
                  <div className="text-center md:text-left border-b border-neutral-100 pb-6">
                    <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">
                      Marlon Almeida
                    </h3>
                    <p className="text-orange-600 font-semibold text-base mt-1">
                      Desenvolvedor Web / Full-Stack Engineer
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3 text-neutral-500 text-xs font-mono">
                      <span>{PERSONAL_INFO.email}</span>
                      <span className="hidden md:inline">•</span>
                      <span>{PERSONAL_INFO.location}</span>
                    </div>
                  </div>

                  {/* Objective */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-l-4 border-orange-500 pl-3">
                      Perfil Profissional
                    </h4>
                    <p className="text-neutral-600 text-sm">
                      {PERSONAL_INFO.bio} Sempre interessado em metodologias ágeis, arquitetura limpa, e soluções focadas na usabilidade de excelência.
                    </p>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-l-4 border-orange-500 pl-3">
                      Habilidades Técnicas
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                      {[
                        'React / TypeScript',
                        'Node.js / Express',
                        'HTML5 / CSS3 / ES6',
                        'Tailwind CSS v4',
                        'Vite / Webpack',
                        'Git / GitHub Versioning',
                        'SEO / Web Vitals',
                        'Next.js / SSR / ISR',
                        'PostgreSQL / SQL'
                      ].map((skill) => (
                        <div
                          key={skill}
                          className="bg-neutral-50 border border-neutral-100 px-3 py-2 rounded-lg text-xs font-medium text-neutral-800 flex items-center space-x-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Experiences */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-l-4 border-orange-500 pl-3">
                      Experiência Profissional
                    </h4>

                    {/* Exp 1 */}
                    <div className="space-y-1 relative pl-5 border-l border-neutral-150">
                      <div className="absolute w-2.5 h-2.5 bg-orange-500 rounded-full left-[-5px] top-1.5"></div>
                      <div className="flex justify-between items-start text-xs font-mono font-bold text-neutral-500">
                        <span>Desenvolvedor Full-Stack (Freelance / Projetos)</span>
                        <span>2024 - Presente</span>
                      </div>
                      <h5 className="font-bold text-neutral-950 text-sm md:text-base">Marlon Almeida Web Tech</h5>
                      <p className="text-neutral-600 text-xs mt-1">
                        Criação e deploy de portfólios corporativos, dashboards interativos com gráficos sofisticados e plataformas de mídia para clientes independentes, acumulando mais de 24 projetos com alta taxa de conversão e ótima nota no PageSpeed Lighthouse.
                      </p>
                    </div>

                    {/* Exp 2 */}
                    <div className="space-y-1 relative pl-5 border-l border-neutral-150">
                      <div className="absolute w-2.5 h-2.5 bg-neutral-300 rounded-full left-[-5px] top-1.5"></div>
                      <div className="flex justify-between items-start text-xs font-mono font-bold text-neutral-500">
                        <span>Desenvolvedor Front-end Júnior</span>
                        <span>2022 - 2024</span>
                      </div>
                      <h5 className="font-bold text-neutral-950 text-sm md:text-base">Agência Digital Alfa</h5>
                      <p className="text-neutral-600 text-xs mt-1">
                        Liderança de código de projetos de sites responsivos e comércio eletrônico corporativo, integrando APIs rest, configurando versionamento de código via GitHub corporativo e reduzindo bugs de renderização em até 40%.
                      </p>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-900 border-l-4 border-orange-500 pl-3">
                      Educação & Certificados
                    </h4>
                    <div className="space-y-2 text-xs md:text-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-neutral-900">Análise e Desenvolvimento de Sistemas</p>
                          <p className="text-neutral-500">Universidade Estácio de Sá</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-neutral-500">2022 - 2025</span>
                      </div>
                      <div className="flex justify-between items-start pt-1">
                        <div>
                          <p className="font-bold text-neutral-900">Desenvolvimento Web Fullstack Completo</p>
                          <p className="text-neutral-500">Curso Intensivo (Rocketseat / Alura)</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-neutral-500">2023</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer containing action simulation download */}
              <div className="p-6 border-t border-neutral-100 bg-neutral-50 flex items-center justify-end gap-3">
                <button
                  id="cv-cancel-btn"
                  onClick={() => setIsCvOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/55 rounded-lg transition-colors cursor-pointer"
                >
                  Fechar
                </button>
                <button
                  id="cv-download-confirm-btn"
                  onClick={() => {
                    alert('Seu currículo foi compilado com sucesso e o download iniciou-se em segundo plano!');
                    setIsCvOpen(false);
                  }}
                  className="inline-flex items-center space-x-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-5 rounded-lg shadow-md transition-colors text-sm cursor-pointer"
                >
                  <Download size={14} />
                  <span>Salvar como PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
