/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PERSONAL_INFO } from '../data';
import { Settings, Cookie } from 'lucide-react';

interface FooterProps {
  onAdminClick: () => void;
  onCookieSettingsClick: () => void;
}

export default function Footer({ onAdminClick, onCookieSettingsClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className="bg-neutral-950 border-t border-neutral-900 py-8 text-center text-xs text-neutral-500 font-mono tracking-wide"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p>© {currentYear} {PERSONAL_INFO.name}. Todos os direitos reservados.</p>
        
        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            onClick={onCookieSettingsClick}
            className="hover:text-orange-500 transition-colors font-semibold flex items-center gap-1.5 cursor-pointer bg-transparent border-0 outline-none p-0 text-xs text-neutral-500 font-mono"
          >
            <Cookie size={12} className="text-neutral-600 hover:text-orange-500" />
            <span>Preferências de Cookies</span>
          </button>

          <button
            onClick={onAdminClick}
            className="hover:text-orange-500 transition-colors font-semibold flex items-center gap-1.5 cursor-pointer bg-transparent border-0 outline-none p-0 text-xs text-neutral-500 font-mono"
          >
            <Settings size={12} className="text-neutral-600 group-hover:text-orange-500" />
            <span>Painel do Administrador</span>
          </button>
        </div>

        <p className="hover:text-neutral-400 transition-colors">
          Powered by <span className="text-orange-500 font-semibold">{PERSONAL_INFO.name}</span>
        </p>
      </div>
    </footer>
  );
}
