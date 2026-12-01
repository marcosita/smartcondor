'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  X, 
  Download, 
  Share, 
  PlusSquare, 
  Smartphone, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useTenant } from './ThemeProvider';

interface PWAInstallPromptProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const PWAInstallPrompt: React.FC<PWAInstallPromptProps> = ({
  isOpenModal = false,
  onCloseModal,
}) => {
  const { tenant } = useTenant();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showBottomBanner, setShowBottomBanner] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Check if already in standalone / installed mode
    const standaloneMode = 
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    setIsStandalone(standaloneMode);
    if (standaloneMode) return;

    // Detect iOS device
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    // Listen for Chrome / Android beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show bottom banner after 3 seconds if not dismissed
      const dismissed = localStorage.getItem('storne_pwa_dismissed');
      if (!dismissed) {
        setTimeout(() => setShowBottomBanner(true), 3000);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // For iOS, show discreet banner if not dismissed
    if (isIosDevice) {
      const dismissed = localStorage.getItem('storne_pwa_dismissed');
      if (!dismissed) {
        setTimeout(() => setShowBottomBanner(true), 3500);
      }
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Sync external modal state
  useEffect(() => {
    if (isOpenModal) {
      setIsModalOpen(true);
    }
  }, [isOpenModal]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setShowBottomBanner(false);
        setIsModalOpen(false);
      }
      setDeferredPrompt(null);
    } else {
      // Open the visual instructional modal
      setIsModalOpen(true);
    }
  };

  const handleDismissBanner = () => {
    setShowBottomBanner(false);
    localStorage.setItem('storne_pwa_dismissed', 'true');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (onCloseModal) onCloseModal();
  };

  if (isStandalone && !isOpenModal) return null;

  return (
    <>
      {/* Floating Bottom Install Banner (shows on mobile browsers) */}
      {showBottomBanner && !isModalOpen && (
        <div className="fixed bottom-18 left-3 right-3 z-40 max-w-md mx-auto animate-in slide-in-from-bottom duration-300">
          <div className="bg-slate-900/95 backdrop-blur-md text-white p-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white p-1 shrink-0 flex items-center justify-center shadow-xs">
                <Image
                  src="/icons/icon-192x192.png"
                  alt="App Icon"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <h4 className="font-black text-xs uppercase leading-tight truncate text-white">
                  Instalar App {tenant.name}
                </h4>
                <p className="text-[10px] text-slate-300 truncate">
                  Acesso rápido direto da tela inicial do celular
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={handleInstallClick}
                className="py-1.5 px-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-[10.5px] uppercase tracking-wider rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Instalar
              </button>
              <button
                onClick={handleDismissBanner}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                aria-label="Fechar aviso"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructional Modal (especially useful for iOS Safari & general instructions) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[#002D5A] to-[#004B8D] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs">
                  <Image
                    src="/icons/icon-192x192.png"
                    alt="Damha 1"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-black text-xs uppercase tracking-wide text-white">
                    Instalar Aplicativo
                  </h3>
                  <p className="text-[10px] text-emerald-300 font-semibold">
                    {tenant.name}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 space-y-4 text-xs text-slate-700 overflow-y-auto">
              <div className="text-center">
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Tenha acesso ao <strong>Informativo e Clube de Vantagens</strong> com um toque na tela inicial do seu celular, em tela cheia e sem precisar da loja de aplicativos.
                </p>
              </div>

              {/* Instructions based on platform */}
              {isIOS ? (
                /* iOS Safari instructions */
                <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                  <p className="font-black text-[11px] uppercase text-blue-900 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    Como instalar no iPhone / iPad:
                  </p>
                  
                  <div className="space-y-2.5 text-[11px]">
                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-black flex items-center justify-center shrink-0 text-[10px]">
                        1
                      </span>
                      <p>
                        Toque no botão <strong>Compartilhar</strong> na barra do Safari (ícone de quadrado com uma seta para cima <Share className="w-3.5 h-3.5 inline text-blue-600" />).
                      </p>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-black flex items-center justify-center shrink-0 text-[10px]">
                        2
                      </span>
                      <p>
                        Role as opções para baixo e selecione <strong>&quot;Adicionar à Tela de Início&quot;</strong> (<PlusSquare className="w-3.5 h-3.5 inline text-slate-700" />).
                      </p>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-black flex items-center justify-center shrink-0 text-[10px]">
                        3
                      </span>
                      <p>
                        Confirme tocando em <strong>&quot;Adicionar&quot;</strong> no canto superior direito. Pronto!
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Android / Chrome instructions */
                <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                  <p className="font-black text-[11px] uppercase text-emerald-900 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    Instalação Rápida no Android:
                  </p>

                  <div className="space-y-2 text-[11px]">
                    <p>
                      Clique no botão abaixo para adicionar automaticamente o ícone do condomínio à tela inicial do seu celular.
                    </p>

                    {deferredPrompt && (
                      <button
                        onClick={handleInstallClick}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Instalar Agora</span>
                      </button>
                    )}

                    {!deferredPrompt && (
                      <p className="text-[10.5px] text-slate-500 pt-1">
                        Se o botão automático não aparecer, toque nos <strong>3 pontinhos</strong> do navegador Chrome e selecione <strong>&quot;Instalar aplicativo&quot;</strong> ou <strong>&quot;Adicionar à tela inicial&quot;</strong>.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Benefits checklist */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  Vantagens do PWA:
                </span>
                <div className="flex items-center gap-2 text-[10.5px] text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Não ocupa memória nem espaço no celular</span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px] text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Acesso direto sem digitar o endereço web</span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px] text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Atualizações automáticas em tempo real</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={handleCloseModal}
                className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

