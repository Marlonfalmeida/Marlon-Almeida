/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle, BarChart3, Settings, ShieldCheck } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'about' | 'tech' | 'results'>('about');

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setActiveTab('about');
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-neutral-900 text-white relative overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 font-sans inline-block relative"
            >
              Projetos
              <span className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-12 h-[3px] bg-orange-500"></span>
            </h2>
            <p className="text-neutral-400 max-w-lg mx-auto text-sm md:text-base mt-4">
              Uma seleção de projetos de alta fidelidade que demonstram qualidade técnica, design moderno e performance excepcional.
            </p>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="flex flex-col group cursor-pointer"
              onClick={() => openModal(project)}
            >
              {/* Realistic Browser Window Frame Container */}
              <div className="relative rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 shadow-xl shadow-black/40 group-hover:border-orange-500/30 transition-all duration-300 transform group-hover:-translate-y-1">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-neutral-800/80">
                  {/* Mock Window Controls */}
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                  </div>
                  {/* Mock Browser URL Bar */}
                  <div className="bg-neutral-950/80 border border-neutral-800/40 rounded-md px-3 py-1 text-[10px] text-neutral-500 font-mono w-48 text-center truncate">
                    marlon.dev/{project.id.replace('project-', '')}
                  </div>
                  {/* Minimalistic spacer */}
                  <div className="w-10"></div>
                </div>

                {/* Screenshot Frame */}
                <div className="relative aspect-video overflow-hidden bg-neutral-900">
                  <img
                    id={`project-thumb-${project.id}`}
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle glass overlay on hover */}
                  <div className="absolute inset-0 bg-neutral-950/30 group-hover:bg-neutral-950/10 transition-colors duration-300"></div>

                  {/* Quick view hint badge on image */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-neutral-950/60 backdrop-blur-[2px]">
                    <span className="bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full backdrop-blur-md shadow-lg">
                      Ver Detalhes
                    </span>
                  </div>
                </div>
              </div>

              {/* Text Info Below */}
              <div className="mt-5 px-1">
                <span className="text-xs font-semibold text-orange-500 uppercase tracking-widest font-sans">
                  {project.subtitle}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 group-hover:text-orange-400 transition-colors duration-300 font-sans">
                  {project.title}
                </h3>
                <p className="text-neutral-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Micro tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-neutral-800/60 text-neutral-300 text-[10px] font-mono tracking-wider px-2 py-0.5 rounded border border-neutral-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Dialog Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            id="project-details-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              id="project-details-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cover Image Header */}
              <div className="relative aspect-video md:aspect-[21/9] w-full overflow-hidden bg-neutral-950 border-b border-neutral-800/60">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent"></div>

                {/* Close Button on Image */}
                <button
                  id="close-modal-btn"
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-neutral-950/70 hover:bg-neutral-950 text-neutral-300 hover:text-white p-2 rounded-full border border-neutral-800 backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>

                {/* Title badge overlay on bottom */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs md:text-sm font-bold text-orange-500 uppercase tracking-widest">
                    {selectedProject.subtitle}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-extrabold text-white mt-1 drop-shadow-md">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body & Navigation Tabs */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                {/* Navigation Tab Bar */}
                <div className="flex border-b border-neutral-800 mb-6 space-x-6">
                  {(['about', 'tech', 'results'] as const).map((tab) => (
                    <button
                      key={tab}
                      id={`project-tab-${tab}`}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 text-sm font-semibold tracking-wide border-b-2 transition-colors relative focus:outline-none cursor-pointer ${
                        activeTab === tab
                          ? 'border-orange-500 text-orange-500'
                          : 'border-transparent text-neutral-400 hover:text-white'
                      }`}
                    >
                      {tab === 'about' ? 'Sobre o Projeto' : tab === 'tech' ? 'Especificações' : 'Resultados'}
                    </button>
                  ))}
                </div>

                {/* Tab content wrapper */}
                <div className="min-h-[220px]">
                  {/* About Tab */}
                  {activeTab === 'about' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <CheckCircle size={18} className="text-orange-500" />
                        Visão Geral
                      </h4>
                      <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-sans">
                        {selectedProject.longDescription}
                      </p>
                    </motion.div>
                  )}

                  {/* Tech Stack Tab */}
                  {activeTab === 'tech' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <Settings size={18} className="text-orange-500" />
                        Stack de Tecnologias
                      </h4>
                      <p className="text-neutral-300 text-sm">
                        As escolhas tecnológicas foram feitas visando performance pura, escalabilidade e facilidade de manutenção no longo prazo.
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {selectedProject.techStack.map((tech) => (
                          <div
                            key={tech}
                            className="bg-neutral-950/60 border border-neutral-800 p-3 rounded-lg flex items-center space-x-2 text-neutral-200 font-mono text-xs"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                            <span>{tech}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Results & Metrics Tab */}
                  {activeTab === 'results' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <BarChart3 size={18} className="text-orange-500" />
                        Métricas de Impacto
                      </h4>
                      <p className="text-neutral-300 text-sm">
                        Resultados medidos e verificados após o deploy em produção. Foco no Core Web Vitals e conversão de negócios.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                        {selectedProject.stats?.map((stat, sIdx) => (
                          <div
                            key={sIdx}
                            className="bg-neutral-950/50 border border-neutral-800/80 p-4 rounded-xl flex flex-col items-center justify-center text-center"
                          >
                            <span className="text-2xl md:text-3xl font-black text-orange-500">
                              {stat.value}
                            </span>
                            <span className="text-xs text-neutral-400 font-medium mt-1">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Modal Footer Controls */}
              <div className="p-6 border-t border-neutral-800 bg-neutral-950/40 flex flex-col sm:flex-row items-center justify-end gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium py-2.5 px-5 rounded-lg border border-neutral-700 transition-colors text-sm cursor-pointer"
                >
                  <Github size={16} />
                  <span>Código no GitHub</span>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-2.5 px-5 rounded-lg shadow-lg shadow-orange-500/10 transition-all text-sm cursor-pointer"
                >
                  <ExternalLink size={16} />
                  <span>Visitar Projeto</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
