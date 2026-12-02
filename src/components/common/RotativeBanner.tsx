'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ExternalLink, Megaphone } from 'lucide-react';
import { useTenant } from './ThemeProvider';
import { trackAdEvent } from '@/lib/metricsClient';

interface RotativeBannerProps {
  onOpenAdvertise?: () => void;
  className?: string;
}

export const RotativeBanner: React.FC<RotativeBannerProps> = ({
  onOpenAdvertise,
  className = '',
}) => {
  const { tenant, banners } = useTenant();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisibleOnScreen, setIsVisibleOnScreen] = useState(false);

  const visibleBanners = banners.filter(
    (b) => b.active && (b.tenantSlug === tenant.slug || b.tenantSlug === 'damha1' || b.id === 'banner-anuncie')
  );
  const activeList = visibleBanners.length > 0 ? visibleBanners : banners;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (currentIndex >= activeList.length) {
      setCurrentIndex(0);
    }
  }, [activeList.length, currentIndex]);

  useEffect(() => {
    if (isHovered || activeList.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeList.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, activeList.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsVisibleOnScreen(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const currentBanner = activeList[currentIndex] || activeList[0];

  useEffect(() => {
    if (!isVisibleOnScreen || !currentBanner) return;
    trackAdEvent({
      tenantSlug: tenant.slug,
      adType: 'banner',
      adId: currentBanner.id,
      eventType: 'impression',
    });
  }, [isVisibleOnScreen, currentBanner, tenant.slug]);

  if (!currentBanner) return null;

  const handleBannerClick = () => {
    trackAdEvent({
      tenantSlug: tenant.slug,
      adType: 'banner',
      adId: currentBanner.id,
      eventType: 'click_banner',
    });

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
      ref={containerRef}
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
                {currentBanner.badge || 'Patrocinador Oficial'}
              </span>
              <span className="text-[10px] text-white/70 font-semibold">
                ({currentIndex + 1} de {activeList.length})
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
          {activeList.map((_, idx) => (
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
