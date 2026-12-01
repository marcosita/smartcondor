'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, Megaphone } from 'lucide-react';
import { useTenant } from './ThemeProvider';
import { BANNER_SPEC } from '@/config/tenants';

interface BannerItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  linkUrl?: string;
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
      linkUrl: 'https://storne.com.br',
      badge: 'Patrocinador Oficial',
    },
    {
      id: 'banner-tijuca',
      title: 'Tijuca Parrilla & Gastronomia Nobre',
      subtitle: '15% de desconto no cardápio de carnes nobres + sobremesa cortesia para famílias do condomínio.',
      imageUrl: '',
      linkUrl: 'https://storne.com.br',
      badge: 'Gastronomia Nobre',
      badgeColor: 'bg-orange-500 text-white',
      bgGradient: 'from-amber-950 via-stone-900 to-orange-950',
    },
    {
      id: 'banner-morador',
      title: 'Guia de Profissionais Moradores',
      subtitle: 'Contrate médicos, dentistas, arquitetos e advogados que moram no seu condomínio com benefícios.',
      imageUrl: '',
      badge: 'Comunidade & Apoio',
      badgeColor: 'bg-purple-600 text-white',
      bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
    },
    {
      id: 'banner-anuncie',
      title: 'Anuncie sua Empresa ou Serviço Aqui!',
      subtitle: `Formato reto ${BANNER_SPEC.width}×${BANNER_SPEC.height} px • Alcance ${tenant.residentCount.toLocaleString('pt-BR')} moradores.`,
      imageUrl: '',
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
    if (currentBanner.linkUrl) {
      window.open(currentBanner.linkUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (onOpenAdvertise) {
      onOpenAdvertise();
    }
  };

  return (
    <div
      className={`w-full mb-4 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Straight rectangular banner (no rounded corners) matching 1200x400 / 3:1 spec */}
      <div
        onClick={handleBannerClick}
        className={`relative w-full aspect-[3/1] rounded-none overflow-hidden shadow-xs border border-slate-200 cursor-pointer group bg-gradient-to-r ${
          currentBanner.bgGradient || 'from-slate-900 to-[#002D5A]'
        }`}
      >
        {currentBanner.imageUrl ? (
          <div className="relative w-full h-full bg-white">
            <Image
              src={currentBanner.imageUrl}
              alt={currentBanner.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <div className="w-full h-full px-4 py-3 flex flex-col justify-between text-white relative">
            <div className="flex items-center justify-between">
              <span
                className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                  currentBanner.badgeColor || 'bg-amber-400 text-slate-950'
                }`}
              >
                {currentBanner.badge}
              </span>
              <span className="text-[10px] text-white/70 font-semibold">
                ({currentIndex + 1} de {banners.length})
              </span>
            </div>

            <div>
              <h4 className="font-black text-sm uppercase leading-tight text-white group-hover:text-amber-300 transition-colors">
                {currentBanner.title}
              </h4>
              <p className="text-[10.5px] text-slate-200 line-clamp-2 mt-0.5 leading-snug">
                {currentBanner.subtitle}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-bold text-amber-300">
              <span className="flex items-center gap-1">
                <Megaphone className="w-3 h-3 text-emerald-400" />
                {currentBanner.id === 'banner-anuncie'
                  ? 'Anuncie diretamente no app'
                  : 'Toque para saber mais'}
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
              className={`h-1 transition-all ${
                idx === currentIndex ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
