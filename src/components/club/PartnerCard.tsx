'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AdvantagePartner, PartnerContactOption } from '@/types/tenant';
import { useTenant } from '../common/ThemeProvider';
import { trackAdEvent } from '@/lib/metricsClient';
import {
  ArrowRight,
  ExternalLink,
  FileText,
  Home,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';

interface PartnerCardProps {
  partner: AdvantagePartner;
  categoryLabel?: string;
}

const CONTACT_PRIORITY: Record<PartnerContactOption['type'], number> = {
  whatsapp: 0,
  phone: 1,
  menu_link: 2,
  flyer_file: 3,
  email: 4,
};

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner, categoryLabel }) => {
  const { tenant } = useTenant();
  const cardRef = useRef<HTMLElement | null>(null);
  const [flyerPreview, setFlyerPreview] = useState<PartnerContactOption | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let tracked = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!tracked && entries.some((entry) => entry.isIntersecting)) {
          tracked = true;
          trackAdEvent({
            tenantSlug: tenant.slug,
            adType: 'partner',
            adId: partner.id,
            eventType: 'impression',
          });
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [partner.id, tenant.slug]);

  const effectiveContacts = useMemo<PartnerContactOption[]>(
    () =>
      partner.contactOptions && partner.contactOptions.length > 0
        ? partner.contactOptions
        : partner.phone
          ? [{ type: 'whatsapp', label: 'Chamar no WhatsApp', value: partner.phone }]
          : [],
    [partner.contactOptions, partner.phone]
  );

  const primaryContact = useMemo(
    () =>
      [...effectiveContacts].sort(
        (first, second) => CONTACT_PRIORITY[first.type] - CONTACT_PRIORITY[second.type]
      )[0],
    [effectiveContacts]
  );

  const handleAction = (option: PartnerContactOption) => {
    const channelEventMap = {
      whatsapp: 'click_whatsapp',
      phone: 'click_phone',
      email: 'click_email',
      menu_link: 'click_menu',
      flyer_file: 'click_flyer',
    } as const;

    trackAdEvent({
      tenantSlug: tenant.slug,
      adType: 'partner',
      adId: partner.id,
      eventType: channelEventMap[option.type],
    });

    switch (option.type) {
      case 'whatsapp': {
        const cleanPhone = option.value.replace(/\D/g, '');
        const phoneWithCountry = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
        const message =
          partner.whatsappMessage ||
          `Olá! Sou morador do condomínio e vi o anúncio de ${partner.name} no Clube de Vantagens.`;
        window.open(
          `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(message)}`,
          '_blank',
          'noopener,noreferrer'
        );
        break;
      }
      case 'phone':
        window.location.href = `tel:${option.value.replace(/\D/g, '')}`;
        break;
      case 'email': {
        const subject = encodeURIComponent(`Contato via Clube de Vantagens — ${partner.name}`);
        window.location.href = `mailto:${option.value}?subject=${subject}`;
        break;
      }
      case 'menu_link': {
        const url = option.value.startsWith('http') ? option.value : `https://${option.value}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        break;
      }
      case 'flyer_file':
        setFlyerPreview(option);
        break;
    }
  };

  const isPdfFlyer =
    flyerPreview &&
    (flyerPreview.mimeType === 'application/pdf' ||
      flyerPreview.value.toLowerCase().includes('.pdf') ||
      flyerPreview.value.startsWith('data:application/pdf'));

  return (
    <>
      <article
        ref={cardRef}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md"
      >
        <div className="grid grid-cols-[7.25rem_minmax(0,1fr)] gap-3 p-3">
          <div className="relative min-h-28 overflow-hidden rounded-xl bg-slate-100">
            <img
              src={partner.imageUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src =
                  'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80';
              }}
            />
            {partner.discountBadge && (
              <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-black leading-tight text-emerald-900 shadow-sm ring-1 ring-emerald-200">
                {partner.discountBadge}
              </span>
            )}
          </div>

          <div className="min-w-0 py-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-bold text-slate-600">
                {categoryLabel || partner.businessName}
              </span>
              {partner.isResident && (
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-1.5 py-0.5 text-[10px] font-bold text-purple-800 ring-1 ring-purple-200">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  Morador
                </span>
              )}
            </div>

            <h3 className="mt-1 text-base font-black leading-5 text-[#06254A]">
              {partner.name}
            </h3>

            {partner.rating && (
              <div className="mt-1 flex items-center gap-1 text-xs font-bold text-amber-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>{partner.rating.toFixed(1)}</span>
              </div>
            )}

            <p className="mt-1.5 line-clamp-3 text-sm leading-5 text-slate-700">
              {partner.description}
            </p>

            {partner.residentLot && (
              <p className="mt-2 flex items-start gap-1.5 text-xs font-semibold leading-4 text-purple-800">
                <Home className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{partner.residentLot}</span>
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-slate-100 p-2.5">
          {effectiveContacts.length > 1 ? (
            <div className="flex flex-wrap gap-1.5">
              {effectiveContacts.map((option, idx) => {
                const label =
                  option.label ||
                  (option.type === 'whatsapp'
                    ? 'WhatsApp'
                    : option.type === 'phone'
                      ? 'Telefone'
                      : option.type === 'email'
                        ? 'E-mail'
                        : option.type === 'menu_link'
                          ? 'Cardápio / Site'
                          : 'Folheto');
                const Icon =
                  option.type === 'whatsapp'
                    ? MessageCircle
                    : option.type === 'phone'
                      ? Phone
                      : option.type === 'email'
                        ? Mail
                        : option.type === 'menu_link'
                          ? ExternalLink
                          : FileText;
                const colorClass =
                  option.type === 'whatsapp'
                    ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                    : option.type === 'phone'
                      ? 'bg-sky-700 hover:bg-sky-800 text-white'
                      : option.type === 'email'
                        ? 'bg-indigo-700 hover:bg-indigo-800 text-white'
                        : option.type === 'menu_link'
                          ? 'bg-[#002D5A] hover:bg-[#004285] text-white'
                          : 'bg-amber-400 hover:bg-amber-500 text-slate-950';
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAction(option)}
                    className={`flex min-h-10 flex-1 min-w-[46%] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-black transition cursor-pointer ${colorClass}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <button
              type="button"
              disabled={!primaryContact}
              onClick={() => primaryContact && handleAction(primaryContact)}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-black text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 motion-reduce:transform-none cursor-pointer"
            >
              {primaryContact ? primaryContact.label || 'Aproveitar vantagem' : 'Contato indisponível'}
              {primaryContact && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </button>
          )}
        </div>
      </article>

      {flyerPreview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`flyer-title-${partner.id}`}
        >
          <div className="flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#062F59] p-4 text-white">
              <div className="min-w-0">
                <span className="block text-xs font-bold text-emerald-200">
                  {flyerPreview.label || 'Material promocional'}
                </span>
                <h3 id={`flyer-title-${partner.id}`} className="truncate text-sm font-black">
                  {partner.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFlyerPreview(null)}
                aria-label="Fechar material promocional"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-y-auto bg-slate-100 p-3">
              {isPdfFlyer ? (
                <iframe
                  src={flyerPreview.value}
                  title={flyerPreview.fileName || partner.name}
                  className="h-[60vh] w-full rounded-xl border border-slate-200 bg-white"
                />
              ) : (
                <img
                  src={flyerPreview.value}
                  alt={flyerPreview.fileName || `Material promocional de ${partner.name}`}
                  className="h-auto max-h-[65vh] w-full rounded-xl bg-white object-contain"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-white p-3">
              <a
                href={flyerPreview.value}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1.5 rounded-xl bg-blue-50 px-3 text-sm font-bold text-blue-800 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Abrir em nova aba
              </a>
              <button
                type="button"
                onClick={() => setFlyerPreview(null)}
                className="min-h-11 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
