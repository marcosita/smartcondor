'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTenant } from '../common/ThemeProvider';
import {
  X,
  MessageCircle,
  Building,
  User,
  Phone,
  Tag,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';

interface AdvertiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvertiseModal: React.FC<AdvertiseModalProps> = ({ isOpen, onClose }) => {
  const { tenant } = useTenant();

  // Profile: Morador vs Anunciante (matches WhatsApp para Anunciar.pdf)
  const [profile, setProfile] = useState<'morador' | 'anunciante'>('morador');
  const [adType, setAdType] = useState<'gratis' | 'pago'>('gratis');
  const [adFormat, setAdFormat] = useState<'beneficio_indicacao' | 'banner'>('beneficio_indicacao');
  const [subType, setSubType] = useState('Desconto');
  const [period, setPeriod] = useState('3 meses');

  // Form Fields
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [street, setStreet] = useState(''); // Alameda / Rua do morador
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');

  if (!isOpen) return null;

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const isMorador = profile === 'morador';
    const isFree = isMorador && adType === 'gratis';

    const message = `*SOLICITAÇÃO DE ANÚNCIO — STORNE CONDOMÍNIOS*
📍 *Condomínio:* ${tenant.name} (${tenant.city})
------------------------------------------
👤 *Perfil:* ${isMorador ? 'Morador do Condomínio' : 'Anunciante Externo / Empresa'}
📋 *Modalidade:* ${isFree ? 'ANÚNCIO GRÁTIS (Morador)' : `ANÚNCIO PAGO (${period})`}
🎯 *Formato:* ${adFormat === 'banner' ? 'Banner Rotativo' : `Benefício / Indicação (${subType})`}
------------------------------------------
🏷️ *Responsável:* ${name}
🏢 *Empresa / Atividade:* ${businessName}
${isMorador ? `🏡 *Alameda / Rua:* ${street || 'Não informado'}\n` : ''}📱 *WhatsApp de Contato:* ${phone}
📝 *Detalhes do Anúncio:* ${details || 'Solicito contato para envio da arte/condições'}
------------------------------------------
Enviado via: www.storne.com.br`;

    const cleanNumber = tenant.emergencyContacts.whatsappComercial || '5516999991444';
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${cleanNumber}?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-md">
              <MessageCircle className="w-6 h-6 fill-white" />
            </div>
            <div>
              <h3 className="font-black text-sm uppercase text-slate-900 leading-tight">
                WhatsApp Para Anunciar
              </h3>
              <p className="text-[10.5px] text-slate-500 font-medium">
                {tenant.name} — {tenant.residentCount.toLocaleString('pt-BR')} moradores
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Switcher matching WhatsApp para Anunciar.pdf */}
        <div className="mb-4">
          <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
            Como você deseja entrar?
          </label>
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl text-xs font-black">
            <button
              type="button"
              onClick={() => {
                setProfile('morador');
                setAdType('gratis');
              }}
              className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                profile === 'morador'
                  ? 'bg-[#002D5A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Entrar como Morador</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setProfile('anunciante');
                setAdType('pago');
              }}
              className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                profile === 'anunciante'
                  ? 'bg-[#0084D1] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>Entrar como Anunciante</span>
            </button>
          </div>
        </div>

        {/* Format Selection (Matches PDF exactly) */}
        {profile === 'morador' ? (
          <div className="mb-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAdType('gratis')}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  adType === 'gratis'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-black ring-2 ring-emerald-500/20'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-black text-emerald-700">
                    ANÚNCIO GRÁTIS
                  </span>
                  {adType === 'gratis' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </div>
                <p className="text-[9.5px] text-slate-500 mt-0.5">
                  Benefício ou Indicação
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAdType('pago');
                  setAdFormat('banner');
                }}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  adType === 'pago'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-black ring-2 ring-amber-500/20'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-black text-amber-700">
                    ANÚNCIO PAGO
                  </span>
                  {adType === 'pago' && <Check className="w-3.5 h-3.5 text-amber-600" />}
                </div>
                <p className="text-[9.5px] text-slate-500 mt-0.5">
                  Banner Rotativo
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
            <p className="font-bold text-[11px] uppercase text-blue-800">
              Anúncio Comercial Externo
            </p>
            <p className="text-[10px] text-blue-700 mt-0.5">
              Escolha entre veiculação em Banner Rotativo ou Inclusão nas Pastas de Vantagens com planos de 3 meses, 6 meses ou 1 ano.
            </p>
          </div>
        )}

        {/* Options Selector based on PDF */}
        <div className="mb-4 space-y-2">
          {adType === 'gratis' ? (
            <div>
              <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                Selecione o Tipo de Anúncio Grátis:
              </label>
              <select
                value={subType}
                onChange={(e) => setSubType(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 outline-none"
              >
                <optgroup label="Benefício (Oferta ao Condomínio)">
                  <option value="Desconto">Desconto Exclusivo</option>
                  <option value="Brinde">Brinde / Compre & Ganhe</option>
                  <option value="Atendimento Home">Atendimento Home / Domicílio</option>
                  <option value="Sorteio">Sorteio de Produto/Serviço</option>
                  <option value="Cashback">Cashback</option>
                  <option value="Fidelidade">Programa de Fidelidade</option>
                </optgroup>
                <optgroup label="Indicação Profissional">
                  <option value="Profissional Liberal">Profissional Liberal / Autônomo</option>
                  <option value="Empresa do Morador">Empresa / Negócio Próprio</option>
                </optgroup>
              </select>
            </div>
          ) : (
            <div>
              <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                Plano de Duração do Anúncio:
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
                {['3 meses', '6 meses', '1 ano'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      period === p
                        ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSendToWhatsApp} className="space-y-3">
          <div>
            <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
              Nome do Responsável:
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Carlos Silva"
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
              Empresa, Profissão ou Segmento:
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Ex: Silva Seguros / Fisioterapeuta / Padaria Artesanal"
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
            />
          </div>

          {profile === 'morador' && (
            <div>
              <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                Alameda / Rua no Condomínio:
              </label>
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Ex: Alameda das Magnólias, Lote 14"
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
              />
            </div>
          )}

          <div>
            <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
              WhatsApp para Contato:
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: (16) 99777-1234"
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
              Descrição do Anúncio ou Mensagem:
            </label>
            <textarea
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Descreva o que deseja divulgar..."
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Enviar Pedido no WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};
