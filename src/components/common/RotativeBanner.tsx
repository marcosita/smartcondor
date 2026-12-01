'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { useTenant } from './ThemeProvider';

interface BannerItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  linkUrl?: string;
  whatsappMessage?: string;
  badge?: string;
  badgeColor?: string;
  bgGradient?: string;
}

interface RotativeBannerProps {
  onOpenAdvertise?: () => void;
  className?: string;
}

export const RotativeBanner: React.FC<RotativeBannerProps> = ({
  onOpenAdvertise,
  className = '',
}) => {
  const { tenant } = useTenant();

  const banners: BannerItem[] = [
    {
      id: 'banner-bz',
      title: 'BZ Seguros — Betioli e Zanella',
      subtitle: 'Seguros Residencial, Auto de Alto Padrão e Vida com até 20% OFF exclusivo para condôminos.',
      imageUrl: '/images/banners/bz-seguros.jpg',
      whatsappMessage: 'Olá BZ Seguros! Sou morador do Residencial Damha e vi o anúncio oficial no informativo.',
      badge: 'Patrocinador Oficial',
    },
    {
      id: 'banner-tijuca',
      title: 'Tijuca Parrilla & Gastronomia Nobre',
      subtitle: '15% de desconto no cardápio de carnes nobres + sobremesa cortesia para famílias do condomínio.',
      imageUrl: '',
      whatsappMessage: 'Olá Tijuca Parrilla! Sou morador do Damha e gostaria de reservar mesa pelo Clube de Vantagens.',
      badge: 'Gastronomia Nobre',
      badgeColor: 'bg-orange-500 text-white',
      bgGradient: 'from-amber-950 via-stone-900 to-orange-950',
    },
    {
      id: 'banner-morador',
      title: 'Guia de Profissionais Moradores',
      subtitle: 'Contrate médicos, dentistas, arquitetos e advogados que moram no seu condomínio com benefícios.',
      imageUrl: '',
      whatsappMessage: 'Olá! Gostaria de consultar os profissionais e serviços de moradores no Clube de Vantagens.',
      badge: 'Comunidade & Apoio',
      badgeColor: 'bg-purple-600 text-white',
      bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
    },
    {
      id: 'banner-anuncie',
      title: 'Anuncie sua Empresa ou Serviço Aqui!',
      subtitle: `Visibilidade direta para mais de ${tenant.residentCount.toLocaleString('pt-BR')} moradores qualificados.`,
      imageUrl: '',
      whatsappMessage: 'Olá! Gostaria de anunciar no informativo digital do condomínio.',
      badge: 'Espaço Publicitário',
      badgeColor: 'bg-emerald-500 text-white',
      bgGradient: 'from-[#002D5A] via-blue-900 to-slate-950',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, banners.length]);

  const currentBanner = banners[currentIndex];

  const handleBannerClick = () => {
    if (currentBanner.id === 'banner-anuncie' && onOpenAdvertise) {
      onOpenAdvertise();
      return;
    }
    // Open WhatsApp
    const phone = tenant.emergencyContacts.whatsappComercial || '5516999991444';
    const text = encodeURIComponent(currentBanner.whatsappMessage || 'Olá! Vi o banner no informativo.');
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div 
      className={`w-full mb-4 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        onClick={handleBannerClick}
        className={`relative w-full h-32 md:h-36 rounded-2xl overflow-hidden shadow-md border border-slate-200/80 cursor-pointer group bg-gradient-to-r ${currentBanner.bgGradient || 'from-slate-900 to-[#002D5A]'}`}
      >
        {currentBanner.imageUrl ? (
          <div className="relative w-full h-full bg-white">
            <Image
              src={currentBanner.imageUrl}
              alt={currentBanner.title}
              fill
              className="object-contain p-1"
              priority
            />
          </div>
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between text-white relative">
            {/* Top row */}
            <div className="flex items-center justify-between">
              <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${currentBanner.badgeColor || 'bg-amber-400 text-slate-950'}`}>
                {currentBanner.badge}
              </span>
              <span className="text-[10px] text-white/70 font-semibold">
                ({currentIndex + 1} de {banners.length})
              </span>
            </div>

            {/* Main banner text */}
            <div>
              <h4 className="font-black text-sm uppercase leading-tight text-white group-hover:text-amber-300 transition-colors">
                {currentBanner.title}
              </h4>
              <p className="text-[10.5px] text-slate-200 line-clamp-2 mt-0.5 leading-snug">
                {currentBanner.subtitle}
              </p>
            </div>

            {/* Bottom action indicator */}
            <div className="flex items-center justify-between text-[10px] font-bold text-amber-300">
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3 text-emerald-400" />
                Toque para falar no WhatsApp
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-white/70 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        )}

        {/* Carousel indicators */}
        <div className="absolute bottom-1.5 left-0 right-0 flex items-center justify-center gap-1.5 z-10 pointer-events-none">
          {banners.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentIndex
                  ? 'w-4 bg-amber-400'
                  : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
