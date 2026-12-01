'use client';

import React, { useState } from 'react';
import { useTenant } from '../common/ThemeProvider';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Users,
  Award,
  Smartphone,
  Target,
  FolderOpen,
  Gift,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreApp?: () => void;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({
  isOpen,
  onClose,
  onExploreApp,
}) => {
  const { tenant } = useTenant();
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      id: 'slide-1',
      badge: '01 / 08 • Capa Executiva',
      title: 'Residencial SEU CONDOMÍNIO',
      subtitle: `${tenant.name} — ${tenant.city} - ${tenant.state}`,
      icon: Award,
      color: 'from-[#002D5A] to-[#004B8D]',
      highlight:
        'Uma nova experiência em informação interna, com prestação de contas, arquivo e vantagem exclusiva.',
      bullets: [
        {
          title: 'Informativo Interno Digital + Clube de Vantagens',
          desc: 'Comunicação • Integração • Valorização em um canal leve, moderno e exclusivo para os moradores.',
        },
        {
          title: 'Identidade do Condomínio',
          desc: 'Portal exclusivo com nome, diretoria, contatos e cores do seu residencial.',
        },
        {
          title: 'Complementar e Positivo',
          desc: 'Não concorre com sistemas burocráticos de portaria/boleto: foca em transparência e benefícios.',
        },
      ],
    },
    {
      id: 'slide-2',
      badge: '02 / 08 • Tecnologia e Acessibilidade',
      title: 'Acesso simples, seguro e multiplataforma',
      subtitle: 'Facilidades na sua mão, para acompanhar a rotina do SEU CONDOMÍNIO',
      icon: Smartphone,
      color: 'from-[#002D5A] to-sky-700',
      highlight:
        'Possibilidade: se desejar, pode transformar o link em um aplicativo no seu celular (ícone direto na tela inicial).',
      bullets: [
        {
          title: 'Portal web condominial exclusivo',
          desc: 'Compatibilidade completa com celulares e computadores, sem exigir instalação pesada.',
        },
        {
          title: 'Acesso individual por login e senha',
          desc: 'Identificação segura para moradores, síndico, conselho e anunciantes.',
        },
        {
          title: 'Infraestrutura em nuvem segura',
          desc: 'Interface responsiva, navegação rápida e disponibilidade contínua com proteção de dados.',
        },
      ],
    },
    {
      id: 'slide-3',
      badge: '03 / 08 • Objetivo',
      title: 'Informação, com vantagem, facilitada, ágil e acessível a todos',
      subtitle: 'Um espaço exclusivo para divulgar acontecimentos e melhorias, engajar e oferecer informações relevantes',
      icon: Target,
      color: 'from-emerald-700 to-teal-800',
      highlight:
        'Oferece Informações Adicionais: Cidade, Temperatura, Dólar e Indicadores Financeiros.',
      bullets: [
        {
          title: 'Transparência e Integração',
          desc: 'Aumentar a transparência e integrar administração e moradores em tempo real.',
        },
        {
          title: 'Participação e Pertencimento',
          desc: 'Estimular a participação de todos e fortalecer o sentimento de pertencimento.',
        },
        {
          title: 'Valorização do Condomínio',
          desc: 'Gerar orgulho e valorização por ser morador com comunicação organizada.',
        },
      ],
    },
    {
      id: 'slide-4',
      badge: '04 / 08 • Informativo Interno',
      title: 'Calendário e Arquivos',
      subtitle: 'A memória catalogada e organizada em um só lugar',
      icon: FolderOpen,
      color: 'from-[#0084D1] to-[#004B8D]',
      highlight:
        'Prestação de contas: possibilidade do Antes e Depois (Texto • Foto • Vídeo) com consulta no calendário e nos arquivos.',
      bullets: [
        {
          title: '🟢 EVENTO (Pasta & Calendário)',
          desc: 'Comemoração • Gastronômico • Beneficente • Assembleia • Esportivo • Cultural.',
        },
        {
          title: '🔵 PATRIMÔNIO (Pasta & Calendário)',
          desc: 'Manutenção • Reforma • Construção • Aquisição de novos bens e equipamentos.',
        },
        {
          title: 'Calendário Digital Interativo',
          desc: 'Navegação mensal com datas clicáveis, horário, local, descrição e categoria por cores.',
        },
      ],
    },
    {
      id: 'slide-5',
      badge: '05 / 08 • Painel do Síndico',
      title: 'Gestão ágil e facilitada',
      subtitle: 'Administração de conteúdo com acesso restrito e fluxo organizado de publicação',
      icon: ShieldCheck,
      color: 'from-slate-800 to-[#002D5A]',
      highlight:
        'Administração centralizada, com autonomia, controle e rapidez.',
      bullets: [
        {
          title: 'Acesso Seguro',
          desc: 'Acesso administrativo restrito por token seguro para síndico e conselho.',
        },
        {
          title: 'Cadastros & Assuntos',
          desc: 'Alimentação e edição rápida do Calendário e dos Arquivos (EVENTO e PATRIMÔNIO).',
        },
        {
          title: 'Apoio Contínuo Storne',
          desc: 'Oferecemos treinamento, apoio operacional e suporte técnico dedicado.',
        },
      ],
    },
    {
      id: 'slide-6',
      badge: '06 / 08 • Clube de Vantagens',
      title: 'Exclusivas para quem mora no SEU CONDOMÍNIO',
      subtitle: 'Uma central de oportunidades que conecta moradores a produtos, empresas e profissionais',
      icon: Gift,
      color: 'from-[#F37023] to-purple-800',
      highlight:
        'Modalidades BENEFÍCIO e INDICAÇÃO sem custo de publicação para moradores devidamente identificados.',
      bullets: [
        {
          title: 'Pasta BENEFÍCIO',
          desc: 'Desconto • Brinde • Home • Sorteio • Cashback • Fidelidade.',
        },
        {
          title: 'Pasta INDICAÇÃO',
          desc: 'Empresa • Profissional (conectando moradores verificados e fornecedores selecionados).',
        },
        {
          title: 'Espaços Comerciais Sustentáveis',
          desc: 'Espaços comerciais nas pastas Benefício e Indicação + Banners Rotativos.',
        },
      ],
    },
    {
      id: 'slide-7',
      badge: '07 / 08 • Parceria com Responsabilidades',
      title: 'Papéis claros para manter a plataforma ativa',
      subtitle: 'A colaboração entre a administração do residencial e a STORNE sustenta a qualidade do conteúdo',
      icon: Users,
      color: 'from-blue-800 to-emerald-800',
      highlight:
        'Divisão equilibrada: o condomínio foca na comunicação interna e a Storne cuida de toda a tecnologia e do Clube.',
      bullets: [
        {
          title: 'Síndico / Administrador',
          desc: 'Conteúdo do Informativo e distribuição; alimentar Calendário e Arquivo; encaminhar ou postar fotos, vídeos e textos revisados; divulgar link aos condôminos.',
        },
        {
          title: 'Storne',
          desc: 'Administrar o Clube de Vantagens; manter plataforma e funcionalidades; oferecer treinamento e suporte; buscar anunciantes e parceiros; zelar pela segurança.',
        },
        {
          title: 'Trabalho em Parceria',
          desc: 'Atuação conjunta entre Condomínio e Storne para manter o canal vivo e relevante.',
        },
      ],
    },
    {
      id: 'slide-8',
      badge: '08 / 08 • Fechamento',
      title: 'Um condômino mais conectado, informado e valorizado',
      subtitle: 'A tecnologia como ferramenta de transparência, integração e participação',
      icon: TrendingUp,
      color: 'from-[#002D5A] to-emerald-700',
      highlight:
        'O Informativo Interno fortalece a comunicação, o Clube aproxima oportunidades e a memória das melhorias valoriza todo o residencial.',
      bullets: [
        {
          title: 'Boas-vindas com mensagem de engajamento',
          desc: 'Comunicação clara desde o primeiro acesso do morador.',
        },
        {
          title: 'Contatos, Diretoria e Expediente',
          desc: 'Acesso organizado no menu lateral, sem poluir a tela principal.',
        },
        {
          title: 'Acesso e saída da plataforma',
          desc: 'STORNE — Comunicação, Compliance e Provedor de Soluções.',
        },
      ],
    },
  ];

  const slide = slides[currentSlide];
  const IconComponent = slide.icon;

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[92vh]">
        {/* Top Bar */}
        <div
          className={`p-4 text-white bg-gradient-to-r ${slide.color} flex items-center justify-between transition-colors duration-300`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shadow-xs">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                {slide.badge}
              </span>
              <h3 className="font-black text-xs text-white uppercase tracking-tight">
                Apresentação ao Conselho
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Progress Indicator */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-500">
          <span>
            Slide {currentSlide + 1} de {slides.length}
          </span>
          <div className="flex items-center gap-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? 'w-5 bg-[#0084D1]'
                    : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Slide Content */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          <div>
            <h2 className="text-base font-black text-slate-900 leading-tight uppercase">
              {slide.title}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {slide.subtitle}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] font-bold text-slate-800 leading-relaxed flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{slide.highlight}</span>
          </div>

          <div className="space-y-3">
            {slide.bullets.map((b, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 leading-tight">
                    {b.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center gap-1 transition-all ${
              currentSlide === 0
                ? 'opacity-40 border-slate-200 text-slate-400 cursor-not-allowed'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          {currentSlide === slides.length - 1 ? (
            <button
              onClick={() => {
                onClose();
                if (onExploreApp) onExploreApp();
              }}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ver App ao Vivo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={nextSlide}
              className="py-2.5 px-4 rounded-xl bg-[#002D5A] hover:bg-[#004B8D] text-white font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Próximo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
