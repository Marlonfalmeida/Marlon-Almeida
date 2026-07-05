/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cookie, X, Settings, Check, Shield, Lock, Eye } from 'lucide-react';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

interface CookieConsentProps {
  forceOpenTrigger?: number; // Increment this to force open the banner from external sources
}

export default function CookieConsent({ forceOpenTrigger = 0 }: CookieConsentProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    const savedConsent = localStorage.getItem('marlon_portfolio_cookie_consent_v2');
    if (!savedConsent) {
      // Show banner after a slight delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(savedConsent);
        setPreferences({
          necessary: true,
          analytics: parsed.analytics ?? true,
          marketing: parsed.marketing ?? false,
        });
      } catch (e) {
        console.error('Failed to parse cookie preferences', e);
        setIsVisible(true);
      }
    }
  }, []);

  // Force reopen when the parent triggers it (e.g., from Footer)
  useEffect(() => {
    if (forceOpenTrigger > 0) {
      setIsVisible(true);
      setShowPreferences(true);
    }
  }, [forceOpenTrigger]);

  const handleAcceptAll = () => {
    const allAccepted = { necessary: true, analytics: true, marketing: true };
    setPreferences(allAccepted);
    saveConsent(allAccepted);
  };

  const handleRejectAll = () => {
    const onlyNecessary = { necessary: true, analytics: false, marketing: false };
    setPreferences(onlyNecessary);
    saveConsent(onlyNecessary);
  };

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  const saveConsent = (prefs: CookiePreferences) => {
    localStorage.setItem(
      'marlon_portfolio_cookie_consent_v2',
      JSON.stringify({
        ...prefs,
        timestamp: new Date().toISOString(),
      })
    );
    setIsVisible(false);
    setShowPreferences(false);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return; // Cannot toggle necessary cookies
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-end justify-start p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="w-full max-w-lg bg-neutral-900/95 backdrop-blur-xl border border-neutral-800 rounded-2xl shadow-2xl p-6 pointer-events-auto"
            role="dialog"
            aria-labelledby="cookie-consent-title"
            aria-describedby="cookie-consent-desc"
          >
            {!showPreferences ? (
              // Simple Banner view
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-orange-500/10 text-orange-500 rounded-xl shrink-0 mt-1">
                    <Cookie size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 id="cookie-consent-title" className="text-base font-semibold text-white tracking-tight flex items-center gap-2">
                      Preferências de Cookies
                    </h3>
                    <p id="cookie-consent-desc" className="text-xs text-neutral-400 leading-relaxed font-sans">
                      Usamos cookies e tecnologias semelhantes para fornecer recursos essenciais, analisar estatísticas de navegação e personalizar sua experiência de acordo com a LGPD.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-medium text-xs py-2.5 px-4 rounded-xl transition-all duration-200 cursor-pointer text-center outline-none focus:ring-2 focus:ring-orange-500/50"
                  >
                    Aceitar Todos
                  </button>
                  <button
                    onClick={handleRejectAll}
                    className="flex-1 bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-600 text-neutral-300 font-medium text-xs py-2.5 px-4 rounded-xl transition-all duration-200 cursor-pointer text-center outline-none focus:ring-2 focus:ring-neutral-700"
                  >
                    Rejeitar Cookies
                  </button>
                  <button
                    onClick={() => setShowPreferences(true)}
                    className="flex-1 bg-neutral-800/50 hover:bg-neutral-800 active:bg-neutral-700 text-neutral-400 hover:text-white rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 text-xs outline-none focus:ring-2 focus:ring-neutral-700"
                    aria-label="Configurar preferências de cookies"
                  >
                    <Settings size={14} />
                    <span>Personalizar</span>
                  </button>
                </div>
              </div>
            ) : (
              // Advanced Preferences view
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <div className="flex items-center gap-2.5 text-orange-500">
                    <Settings size={20} className="animate-spin-slow" />
                    <h3 id="cookie-consent-title" className="text-sm font-semibold text-white tracking-tight">
                      Painel de Privacidade
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowPreferences(false)}
                    className="p-1.5 hover:bg-neutral-800 text-neutral-500 hover:text-neutral-300 rounded-lg transition-colors cursor-pointer outline-none"
                    aria-label="Voltar para tela anterior"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                  {/* Category: Necessary */}
                  <div className="p-3 bg-neutral-800/20 border border-neutral-800/40 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        <Lock size={13} className="text-neutral-500" />
                        <span>Estritamente Necessários</span>
                      </div>
                      <span className="text-[10px] bg-neutral-800 text-neutral-400 font-mono py-0.5 px-2 rounded-full border border-neutral-700/50 font-medium">
                        Obrigatório
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                      Essenciais para o funcionamento correto do portfólio, como salvar suas próprias decisões de consentimento e garantir a segurança do site.
                    </p>
                  </div>

                  {/* Category: Analytics */}
                  <div className="p-3 bg-neutral-800/20 border border-neutral-800/40 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        <Eye size={13} className="text-neutral-400" />
                        <span>Desempenho & Estatísticas</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={preferences.analytics}
                          onChange={() => togglePreference('analytics')}
                        />
                        <div className="w-8 h-4 bg-neutral-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-neutral-400 after:border-neutral-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-orange-500/20 peer-checked:after:bg-orange-500 peer-checked:after:border-orange-400"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                      Ajudam-nos a entender como os visitantes interagem com o site, fornecendo informações sobre as áreas visitadas e o tempo gasto, de forma totalmente anônima.
                    </p>
                  </div>

                  {/* Category: Marketing */}
                  <div className="p-3 bg-neutral-800/20 border border-neutral-800/40 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white">
                        <Shield size={13} className="text-neutral-400" />
                        <span>Marketing & Direcionamento</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={preferences.marketing}
                          onChange={() => togglePreference('marketing')}
                        />
                        <div className="w-8 h-4 bg-neutral-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-neutral-400 after:border-neutral-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-orange-500/20 peer-checked:after:bg-orange-500 peer-checked:after:border-orange-400"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                      Usados para rastrear a eficácia de campanhas ou exibir anúncios relevantes, caso integrados com plataformas parceiras.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 border-t border-neutral-800/60 pt-3">
                  <button
                    onClick={handleRejectAll}
                    className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 font-medium text-xs py-2 px-3 rounded-xl transition-all duration-200 cursor-pointer text-center outline-none"
                  >
                    Rejeitar Todos
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 font-medium text-xs py-2 px-3 rounded-xl transition-all duration-200 cursor-pointer text-center outline-none"
                  >
                    Aceitar Todos
                  </button>
                  <button
                    onClick={handleSavePreferences}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-medium text-xs py-2 px-3 rounded-xl transition-all duration-200 cursor-pointer text-center outline-none flex items-center justify-center gap-1.5"
                  >
                    <Check size={14} />
                    <span>Salvar Preferências</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
