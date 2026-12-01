'use client';

import React, { useState } from 'react';
import { AdvantagePartner, PartnerContactOption } from '@/types/tenant';
import {
  MessageCircle,
  Star,
  ShieldCheck,
  Tag,
  ExternalLink,
  Phone,
  Home,
  Mail,
  FileText,
  X,
} from 'lucide-react';

interface PartnerCardProps {
  partner: AdvantagePartner;
}

export const PartnerCard: React.FC<PartnerCardProps> = ({ partner }) => {
  const [flyerPreview, setFlyerPreview] = useState<PartnerContactOption | null>(null);

  const effectiveContacts: PartnerContactOption[] =
    partner.contactOptions && partner.contactOptions.length > 0
      ? partner.contactOptions
      : partner.phone
      ? [{ type: 'whatsapp', label: 'Chamar no WhatsApp', value: partner.phone }]
      : [];

  const handleAction = (opt: PartnerContactOption) => {
    switch (opt.type) {
      case 'whatsapp': {
        const cleanPhone = opt.value.replace(/\D/g, '');
        const phoneWithCountry = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
        const msg =
          partner.whatsappMessage ||
          `Olá! Sou morador do condomínio e vi o anúncio de ${partner.name} no Clube de Vantagens.`;
        window.open(
          `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(msg)}`,
          '_blank',
          'noopener,noreferrer'
        );
        break;
      }
      case 'phone': {
        const cleanPhone = opt.value.replace(/\D/g, '');
        window.location.href = `tel:${cleanPhone}`;
        break;
      }
      case 'email': {
        const subject = encodeURIComponent(`Contato via Clube de Vantagens — ${partner.name}`);
        window.location.href = `mailto:${opt.value}?subject=${subject}`;
        break;
      }
      case 'menu_link': {
        const url = opt.value.startsWith('http') ? opt.value : `https://${opt.value}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        break;
      }
      case 'flyer_file': {
        setFlyerPreview(opt);
        break;
      }
    }
  };

  const renderActionButton = (opt: PartnerContactOption, idx: number, fullWidth: boolean) => {
    const base = `py-2 px-3 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer ${
      fullWidth ? 'w-full' : 'flex-1 min-w-[46%]'
    }`;

    switch (opt.type) {
      case 'whatsapp':
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleAction(opt)}
            className={`${base} bg-emerald-600 hover:bg-emerald-700 text-white`}
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
            <span className="truncate">{opt.label || 'WhatsApp'}</span>
          </button>
        );
      case 'phone':
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleAction(opt)}
            className={`${base} bg-sky-600 hover:bg-sky-700 text-white`}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{opt.label || opt.value}</span>
          </button>
        );
      case 'email':
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleAction(opt)}
            className={`${base} bg-indigo-600 hover:bg-indigo-700 text-white`}
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{opt.label || 'E-mail'}</span>
          </button>
        );
      case 'menu_link':
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleAction(opt)}
            className={`${base} bg-[#002D5A] hover:bg-[#004285] text-white`}
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{opt.label || 'Cardápio / Link'}</span>
          </button>
        );
      case 'flyer_file':
        return (
          <button
            key={idx}
            type="button"
            onClick={() => handleAction(opt)}
            className={`${base} bg-amber-500 hover:bg-amber-600 text-slate-950`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{opt.label || 'Ver Folheto'}</span>
          </button>
        );
    }
  };

  const isPdfFlyer =
    flyerPreview &&
    (flyerPreview.mimeType === 'application/pdf' ||
      flyerPreview.value.toLowerCase().includes('.pdf') ||
      flyerPreview.value.startsWith('data:application/pdf'));

  return (
    <>
      <div className="w-full bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div>
          {/* Top Badges */}
          <div className="flex items-center justify-between gap-1 mb-2">
            {partner.discountBadge ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200">
                <Tag className="w-3 h-3" />
                {partner.discountBadge}
              </span>
            ) : (
              <span />
            )}

            {partner.isResident && (
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase px-2 py-0.5 bg-purple-100 text-purple-800 rounded-full border border-purple-200">
                <ShieldCheck className="w-3 h-3 text-purple-600" />
                Morador Verificado
              </span>
            )}
          </div>

          {/* Image & Title Info */}
          <div className="flex gap-3 mb-2.5">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
              <img
                src={partner.imageUrl}
                alt={partner.name}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80';
                }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-extrabold text-xs text-slate-900 leading-tight truncate">
                {partner.name}
              </h4>
              <p className="text-[10px] font-semibold text-slate-500 truncate mt-0.5">
                {partner.businessName}
              </p>

              {partner.rating && (
                <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-600">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{partner.rating.toFixed(1)}</span>
                  <span className="text-slate-400 text-[9px] font-normal">• Excelente</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-[11px] text-slate-600 leading-relaxed mb-2.5 line-clamp-2">
            {partner.description}
          </p>

          {/* Resident Location */}
          {partner.residentLot && (
            <div className="flex items-center gap-1.5 text-[10px] text-purple-900 bg-purple-50 p-1.5 rounded-lg mb-2.5 font-medium">
              <Home className="w-3 h-3 text-purple-600 shrink-0" />
              <span className="truncate">Residência: {partner.residentLot}</span>
            </div>
          )}
        </div>

        {/* Flexible Contact / Action Buttons */}
        {effectiveContacts.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {effectiveContacts.map((opt, idx) =>
              renderActionButton(opt, idx, effectiveContacts.length === 1)
            )}
          </div>
        )}
      </div>

      {/* In-App Flyer / Catalog / Newspaper Viewer Modal */}
      {flyerPreview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl w-full max-w-md max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-3.5 bg-[#002D5A] text-white flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-amber-300 block">
                  {flyerPreview.label || 'Material Promocional'}
                </span>
                <h4 className="font-black text-xs truncate">{partner.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => setFlyerPreview(null)}
                className="p-1 rounded-full hover:bg-white/20 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 overflow-y-auto flex-1 bg-slate-100 flex items-center justify-center">
              {isPdfFlyer ? (
                <iframe
                  src={flyerPreview.value}
                  title={flyerPreview.fileName || partner.name}
                  className="w-full h-[60vh] rounded-xl bg-white border border-slate-200"
                />
              ) : (
                <img
                  src={flyerPreview.value}
                  alt={flyerPreview.fileName || partner.name}
                  className="w-full h-auto max-h-[65vh] object-contain rounded-xl bg-white"
                />
              )}
            </div>

            <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
              <a
                href={flyerPreview.value}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir em nova aba</span>
              </a>
              <button
                type="button"
                onClick={() => setFlyerPreview(null)}
                className="py-2 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer"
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
