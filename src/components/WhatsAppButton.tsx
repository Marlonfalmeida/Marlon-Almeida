/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show the tooltip after 3 seconds to capture attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    // Hide tooltip after 8 seconds so it doesn't stay permanently open
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 12000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div 
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 pointer-events-none"
      id="whatsapp-button-container"
    >
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="pointer-events-auto bg-neutral-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl border border-neutral-800 shadow-xl flex items-center gap-2 max-w-[200px]"
          >
            <span className="w-2 h-2 bg-[#25D366] rounded-full animate-ping shrink-0" />
            <span className="font-sans">Olá! Vamos conversar?</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={PERSONAL_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        id="whatsapp-anchor-link"
        className="pointer-events-auto relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-950/40 cursor-pointer outline-none transition-colors group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {/* Pulsing Outer Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/20 animate-ping group-hover:animate-none opacity-75" />
        
        {/* Button Glow */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 opacity-100 group-hover:opacity-90 transition-opacity" />

        <MessageCircle size={26} className="relative z-10 text-white drop-shadow-md" />
      </motion.a>
    </div>
  );
}
