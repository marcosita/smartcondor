'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTenant } from '@/components/common/ThemeProvider';
import {
  Printer,
  Copy,
  Check,
  ArrowLeft,
  QrCode,
  Sparkles,
  MessageCircle,
  Share2,
  Building2,
  ShieldCheck,
  Gift,
  Camera,
  Smartphone,
  Download,
  Calendar,
  Layers,
  Star,
  ExternalLink
} from 'lucide-react';
import { TENANTS } from '@/config/tenants';

export default function DivulgacaoPage() {
  const { tenant, setTenantSlug, availableTenants } = useTenant();

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=600x600&margin=12&data=https%3A%2F%2Fstorne.com.br`;

  const handlePrint = () => {
    window.print();
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://storne.com.br');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // WhatsApp Messages Templates
  const whatsappMessages = [
    {
      title: '1. Mensagem Oficial de Lançamento (Síndico & Diretoria)',
      desc: 'Ideal para envio no grupo oficial do condomínio e comunicado por e-mail da administração.',
      text: `📢 *COMUNICADO OFICIAL: NOVO INFORMATIVO DIGITAL & CLUBE DE VANTAGENS* 🏛️✨

Prezados moradores do *${tenant.name}*,

É com grande satisfação que a Diretoria e a Administração apresentam o nosso novo canal oficial de comunicação, transparência e economia familiar: o *Informativo Interno Digital & Clube de Vantagens Storne*!

📲 *Acesse agora pelo celular:*
👉 https://storne.com.br

💡 *O que você encontra no nosso canal:*
🟢 *Acontecimentos & Calendário:* Acompanhe todos os eventos, manutenções e reuniões do condomínio.
🔵 *Transparência Patrimonial:* Prestação de contas visual com fotos de "Antes e Depois" de todas as obras e aquisições realizadas.
🎁 *Clube de Vantagens Exclusivo:* Descontos reais em restaurantes, academias, pet shops, seguros e comércio de Araraquara.
⭐ *Espaço Morador 100% Gratuito:* Você que é profissional liberal ou empresário pode divulgar sua profissão ou negócio diretamente para os seus vizinhos sem pagar nada!

🚀 *Sem ocupar espaço no celular:*
Não precisa baixar nada pesado na loja de aplicativos! Ao abrir o link, basta tocar em *"Adicionar à Tela de Início"* para salvar o ícone como um aplicativo oficial.

Contamos com a participação de todos os condôminos! 🏡🤝

_Gestão & Diretoria — ${tenant.name}_
_Tecnologia & Compliance: Storne Condomínios_`,
    },
    {
      title: '2. Mensagem Curta & Direta (Acesso Rápido)',
      desc: 'Para lembretes rápidos de final de semana ou divulgação em avisos gerais.',
      text: `📲 *INFORMATIVO DIGITAL & CLUBE DE VANTAGENS — ${tenant.name.toUpperCase()}* 🏡

Vizinho, já conferiu o nosso canal oficial?
👉 https://storne.com.br

✅ Calendário atualizado de eventos e manutenções
✅ Fotos e prestação de contas de melhorias e obras
✅ Descontos exclusivos no comércio local para moradores
✅ Espaço gratuito para divulgar seus serviços aos vizinhos

Abra no seu navegador e adicione o ícone na tela inicial do seu celular! 🌟`,
    },
    {
      title: '3. Convite Especial para Moradores Anunciarem seus Serviços (Grátis)',
      desc: 'Para engajar advogados, médicos, dentistas, arquitetos, psicólogos e comércios de condôminos.',
      text: `💼 *ATENÇÃO MORADORES PROFISSIONAIS & EMPREENDEDORES DO ${tenant.name.toUpperCase()}* 📣

Você sabia que pode divulgar o seu trabalho, consultório, comércio ou prestação de serviços *gratuitamente* para mais de ${tenant.residentCount.toLocaleString('pt-BR')} moradores do condomínio?

No nosso novo *Clube de Vantagens*, criamos o *Indicador Profissional Morador*, um espaço de apoio mútuo entre vizinhos com selo de morador verificado!

👉 *Para cadastrar seu anúncio gratuito:*
1. Acesse https://storne.com.br
2. Vá até a aba *Clube de Vantagens*
3. Toque no botão verde *WHATSAPP ANUNCIAR* ou fale diretamente com a equipe Storne.

Vamos valorizar quem mora e constrói a nossa comunidade! 🤝🏡`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans print:bg-white print:p-0">
      {/* Top Navigation Bar (Hidden in Print) */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Painel</span>
            </Link>

            <div className="border-l border-slate-200 pl-3">
              <h1 className="font-black text-sm uppercase text-[#002D5A] leading-tight">
                Kit de Divulgação & Cartaz de Portaria
              </h1>
              <p className="text-[11px] text-slate-500 font-semibold">
                Mockup realista de celular, QR Code de alta resolução e textos para WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Condominium Selector */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl text-xs">
              <Building2 className="w-3.5 h-3.5 text-blue-600" />
              <select
                value={tenant.slug}
                onChange={(e) => setTenantSlug(e.target.value)}
                className="bg-transparent font-bold text-xs text-slate-800 focus:outline-hidden cursor-pointer"
              >
                {availableTenants.map((t) => (
                  <option key={t.id} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleCopyLink}
              className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copiar link do portal"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copiedLink ? 'Copiado!' : 'Copiar Link'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="py-2 px-4 rounded-xl bg-[#0084D1] hover:bg-[#002D5A] text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Cartaz A4</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-8 print:p-0 print:max-w-none">
        {/* =================================================================== */}
        {/* SECTION 1: VISUAL MARKETING POSTER (A4 PRINT READY)                 */}
        {/* =================================================================== */}
        <section className="space-y-3">
          <div className="flex items-center justify-between print:hidden">
            <div>
              <h2 className="text-base font-black text-[#002D5A] uppercase tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Cartaz Visual com Mockup de Celular (Formato A4)</span>
              </h2>
              <p className="text-xs text-slate-500">
                Arte profissional para impressão em elevadores, quadros de avisos, portaria social e áreas de lazer
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/images/divulgacao/mockup-damha.jpg"
                download="mockup-celular-damha.jpg"
                className="text-xs font-bold text-slate-600 hover:text-blue-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar Mockup (JPG)</span>
              </a>

              <button
                onClick={handlePrint}
                className="text-xs font-black text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Gerar PDF</span>
              </button>
            </div>
          </div>

          {/* Printable A4 Poster Wrapper */}
          <div className="bg-white mx-auto rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-10 max-w-[820px] text-center print:border-none print:shadow-none print:rounded-none print:p-6 print:max-w-full print:m-0 print:h-auto">
            
            {/* Top Institutional Header */}
            <div className="flex items-center justify-between border-b-2 border-slate-100 pb-5 mb-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/brand/storne-logo-cropped.png"
                  alt="Storne Logo"
                  width={150}
                  height={55}
                  className="object-contain h-10 sm:h-12 w-auto"
                  priority
                />
              </div>

              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0084D1] block">
                  CANAL OFICIAL DIGITAL
                </span>
                <h3 className="text-lg sm:text-xl font-black uppercase text-[#002D5A] leading-tight tracking-tight">
                  {tenant.name}
                </h3>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  {tenant.city} - {tenant.state} • {tenant.residentCount.toLocaleString('pt-BR')} Moradores
                </span>
              </div>
            </div>

            {/* 3D Visual Badge & Main Headline */}
            <div className="flex flex-col items-center justify-center mb-5">
              <div className="relative mb-3 transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/brand/badge-informativo-clube.png"
                  alt="Informativo Interno + Clube de Vantagens"
                  width={340}
                  height={130}
                  className="object-contain h-20 sm:h-24 w-auto drop-shadow-md"
                  priority
                />
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-[#002D5A] uppercase leading-tight tracking-tight">
                O Seu Condomínio na Palma da Mão
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-xl mx-auto mt-1 leading-snug">
                Eventos em tempo real, prestação de contas visual e benefícios exclusivos para a sua família.
              </p>
            </div>

            {/* REALISTIC SMARTPHONE MOCKUP (Center Visual Highlight) */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 mb-6 bg-gradient-to-b from-slate-50 to-slate-100">
              <Image
                src="/images/divulgacao/mockup-damha.jpg"
                alt="Mockup do Celular com Informativo e Clube de Vantagens"
                width={1024}
                height={572}
                className="w-full h-auto object-cover rounded-2xl shadow-inner"
                priority
              />

              {/* Floating Benefit Pills on Top of the Mockup Image */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-slate-200 flex items-center gap-1.5 text-[11px] font-black text-[#002D5A] uppercase tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>100% no Navegador • Sem Download Pesado</span>
              </div>

              <div className="absolute bottom-3 right-3 bg-[#002D5A]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md text-white flex items-center gap-1.5 text-[11px] font-bold">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>Exclusivo para Moradores</span>
              </div>
            </div>

            {/* Bottom Section: QR Code (Left) + 4 Pillars (Right) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-6 text-left">
              
              {/* QR Code Callout (5 cols) */}
              <div className="md:col-span-5 bg-gradient-to-br from-blue-50/80 via-slate-50 to-sky-50 rounded-2xl border-2 border-blue-200/90 p-4 sm:p-5 text-center shadow-xs">
                <span className="inline-block bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full mb-2">
                  Acesso Instantâneo
                </span>

                <div className="bg-white p-3 rounded-2xl shadow-sm inline-block mx-auto border border-slate-200">
                  <img
                    src={qrCodeUrl}
                    alt="QR Code de Acesso"
                    className="w-36 h-36 sm:w-40 sm:h-40 object-contain mx-auto"
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-black uppercase text-[#002D5A] tracking-wider">
                  <Smartphone className="w-4 h-4 text-[#0084D1]" />
                  <span>Aponte a câmera do celular</span>
                </div>

                <div className="mt-1 font-mono text-xs font-extrabold text-blue-700 bg-blue-100/60 py-1 px-2 rounded-lg inline-block">
                  storne.com.br
                </div>
              </div>

              {/* 4 Feature Highlights (7 cols) */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Pillar 1 */}
                <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200/90">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-[#00B050] text-white flex items-center justify-center font-black text-xs">
                      🟢
                    </span>
                    <h4 className="font-black text-xs uppercase text-slate-900 leading-tight">
                      Eventos & Calendário
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Campeonatos, festas, reuniões e assembleias com datas atualizadas em tempo real.
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-200/90">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-[#0084D1] text-white flex items-center justify-center font-black text-xs">
                      🔵
                    </span>
                    <h4 className="font-black text-xs uppercase text-slate-900 leading-tight">
                      Obras Antes & Depois
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Transparência patrimonial com fotos comprovando cada melhoria entregue no Damha.
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200/90">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-[#F37023] text-white flex items-center justify-center font-black text-xs">
                      🎁
                    </span>
                    <h4 className="font-black text-xs uppercase text-slate-900 leading-tight">
                      Clube de Vantagens
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Descontos reais em restaurantes nobres, estética automotiva, seguros e pets.
                  </p>
                </div>

                {/* Pillar 4 */}
                <div className="p-3 bg-purple-50/70 rounded-xl border border-purple-200/90">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-purple-700 text-white flex items-center justify-center font-black text-xs">
                      ⭐
                    </span>
                    <h4 className="font-black text-xs uppercase text-slate-900 leading-tight">
                      Morador Anuncia Grátis
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Divulgue seu consultório, escritório ou serviços para mais de 1.500 vizinhos sem pagar nada.
                  </p>
                </div>
              </div>
            </div>

            {/* Institutional Footer Bar */}
            <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-slate-700">
                  Tecnologia e Compliance: Storne Condomínios
                </span>
                <span className="hidden sm:inline">•</span>
                <span>Canal Oficial Seguro & PWA</span>
              </div>
              
              <span className="font-black text-[#002D5A] uppercase tracking-wide">
                Associação dos Moradores do {tenant.name}
              </span>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 2: READY-TO-USE WHATSAPP BROADCAST MESSAGES                  */}
        {/* =================================================================== */}
        <section className="space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#002D5A] uppercase tracking-tight flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span>Textos Prontos para Disparo no WhatsApp</span>
              </h2>
              <p className="text-xs text-slate-500">
                Copie com 1 clique e envie nos grupos de moradores ou lista de transmissão da administração
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {whatsappMessages.map((msg, idx) => {
              const isCopied = copiedIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 leading-tight">
                        {msg.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                        {msg.desc}
                      </p>
                    </div>

                    <button
                      onClick={() => copyToClipboard(msg.text, idx)}
                      className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Copiado com Sucesso!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-emerald-600" />
                          <span>Copiar Texto</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Pre-formatted Message Bubble */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-mono whitespace-pre-wrap text-slate-800 leading-relaxed max-h-60 overflow-y-auto selection:bg-emerald-200">
                    {msg.text}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
