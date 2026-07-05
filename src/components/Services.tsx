/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { Monitor, Code, Search, Github, MonitorSmartphone } from 'lucide-react';

export default function Services() {
  const getIcon = (title: string) => {
    switch (title) {
      case 'Web Design':
        return <Monitor size={36} className="text-orange-500 stroke-[1.5]" />;
      case 'Desenvolvimento Web':
        return <Code size={36} className="text-orange-500 stroke-[1.5]" />;
      case 'SEO':
        return <Search size={36} className="text-orange-500 stroke-[1.5]" />;
      case 'Git & GitHub':
        return <Github size={36} className="text-orange-500 stroke-[1.5]" />;
      case 'Responsividade':
        return <MonitorSmartphone size={36} className="text-orange-500 stroke-[1.5]" />;
      default:
        return <Code size={36} className="text-orange-500 stroke-[1.5]" />;
    }
  };

  // Match the user image's custom grid layout with responsive adjustments for tablets:
  // On Desktop (lg): Row 1 is Web Design (6/12), Web Development (6/12)
  //                  Row 2 is SEO (6/12), Git & Github (3/12), Responsivity (3/12)
  // On Tablet (md):  Row 1 is Web Design (6/12), Web Development (6/12)
  //                  Row 2 is SEO (12/12) - full width for more space
  //                  Row 3 is Git & Github (6/12), Responsivity (6/12)
  const getColSpanClass = (serviceId: string) => {
    switch (serviceId) {
      case 'web-design':
        return 'md:col-span-6 lg:col-span-6';
      case 'web-development':
        return 'md:col-span-6 lg:col-span-6';
      case 'seo':
        return 'md:col-span-12 lg:col-span-6';
      case 'git-github':
        return 'md:col-span-6 lg:col-span-3';
      case 'responsivity':
        return 'md:col-span-6 lg:col-span-3';
      default:
        return 'md:col-span-6 lg:col-span-4';
    }
  };

  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-neutral-950 text-white relative overflow-hidden"
    >
      {/* Background glow effects - mirroring the ambient lighting from the image */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-1/3 w-[250px] h-[250px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 font-sans inline-block relative"
            >
              Serviços
              <span className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-12 h-[3px] bg-orange-500"></span>
            </h2>
            <p className="text-neutral-400 max-w-lg mx-auto text-sm md:text-base mt-4">
              Soluções completas e otimizadas para impulsionar a sua presença e eficiência no mundo digital.
            </p>
          </motion.div>
        </div>

        {/* Services Grid matching the screenshot provided */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              id={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group bg-neutral-900/35 border border-neutral-800/50 hover:border-orange-500/30 rounded-2xl p-5 sm:p-6 lg:p-8 backdrop-blur-md overflow-hidden transition-all duration-300 shadow-xl shadow-black/20 hover:shadow-orange-500/5 flex flex-col justify-center min-h-[160px] ${getColSpanClass(
                service.id
              )}`}
            >
              {/* Card Hover Glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-orange-500/0 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Layout: Horizontal alignment as shown in screenshot */}
              <div className="flex items-start gap-4 sm:gap-5 relative z-10">
                {/* Icon Column (Pure outline drawing, no container box background) */}
                <div className="flex-shrink-0 pt-1 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(service.title)}
                </div>

                {/* Text Column */}
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight font-sans transition-colors group-hover:text-orange-400">
                    {service.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm md:text-[14px] leading-relaxed font-sans font-normal">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Elegant Card Hover Footer Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
