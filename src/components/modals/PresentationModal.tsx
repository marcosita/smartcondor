'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTenant } from '../common/ThemeProvider';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Coins,
  Users,
  Eye,
  Camera,
  MessageCircle,
  Award,
  Layers,
  ArrowRight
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
      badge: 'Proposta Institucional',
      title: 'Informativo Digital & Clube de Vantagens',
      subtitle: `Exclusivo para o ${tenant.name}`,
      icon: Award,
      color: 'from-[#002D5A] to-[#004B8D]',
      highlight: 'Aumentar a participação, transparência, aproximação e sentimento de pertencimento do morador.',
      bullets: [
        {
          title: 'Não concorre com o App da Portaria/Boleto',
          desc: 'Os moradores já usam o app burocrático por obrigação. O Informativo Storne é o canal leve e positivo da comunidade.',
        },
        {
          title: 'Acesso Ultrarrápido e Sem Burocracia',
          desc: 'Abre direto no navegador do celular via link ou QR Code (PWA), sem exigir download pesado de lojas de aplicativos.',
        },
        {
          title: 'White-Label Personalizado',
          desc: 'Identidade visual própria com o nome e as cores oficiais do condomínio.',
        },
      ],
    },
    {
      id: 'slide-2',
      badge: 'Transparência em Ação',
      title: 'Prestação de Contas Visual: O Antes e o Depois',
      subtitle: 'Comprovado, documentado e transparente',
      icon: Camera,
      color: 'from-emerald-600 to-teal-700',
      highlight: 'O morador vê exatamente onde cada centavo da taxa condominial foi investido.',
      bullets: [
        {
          title: 'Calendário Interativo em 2 Cores',
          desc: '🟢 EVENTOS (festas, cursos, lazer) e 🔵 PATRIMÔNIO (obras, manutenções e compras de bens).',
        },
        {
          title: 'Galeria Visual de Obras',
          desc: 'Comparativo interativo de Antes e Depois, relatório de investimento, fornecedor homologado e prazo de entrega.',
        },
        {
          title: 'Arquivo Permanente de Aquisições',
          desc: 'Registro de novos equipamentos (trator, câmeras, bicicletas) com número de nota fiscal e valor.',
        },
      ],
    },
    {
      id: 'slide-3',
      badge: 'Engajamento & Economia',
      title: 'Clube de Vantagens & Apoio ao Morador',
      subtitle: 'Benefícios reais na rotina de quem mora aqui',
      icon: Users,
      color: 'from-purple-700 to-indigo-800',
      highlight: 'Economia financeira para as famílias e valorização dos profissionais do próprio condomínio.',
      bullets: [
        {
          title: 'Anúncio 100% Gratuito para o Morador',
          desc: 'Espaço exclusivo na pasta Indicação para condôminos divulgarem sua profissão, comércio e serviços aos vizinhos.',
        },
        {
          title: 'Ofertas & Descontos no Comércio Local',
          desc: 'Restaurantes, estética, pet shop e clínicas de Araraquara com vantagens exclusivas para o condomínio.',
        },
        {
          title: 'Área VIP & Home Service',
          desc: 'Sorteios mensais, cashback, brindes e prestadores com atendimento a domicílio.',
        },
      ],
    },
    {
      id: 'slide-4',
      badge: 'Modelo de Parceria',
      title: 'Divisão de Responsabilidades Clara',
      subtitle: 'Como funciona no dia a dia',
      icon: ShieldCheck,
      color: 'from-blue-700 to-slate-900',
      highlight: 'A Storne cuida de todo o trabalho pesado de captação e tecnologia para o condomínio.',
      bullets: [
        {
          title: 'Responsabilidade do Síndico / Diretoria',
          desc: 'Apenas fornecer ou validar os dados de eventos e fotos de obras para publicação no canal oficial.',
        },
        {
          title: 'Responsabilidade da Storne',
          desc: 'Gestão da plataforma, suporte técnico aos moradores, atendimento ao síndico e captação de anunciantes.',
        },
        {
          title: 'Sustentabilidade Financeira',
          desc: 'Monetização através de patrocinadores locais (banners), gerando valor sem onerar o caixa da associação.',
        },
      ],
    },
    {
      id: 'slide-5',
      badge: 'Efeito de Rede Regional',
      title: 'Complexo Residencial Damha',
      subtitle: '4 Condomínios Vizinhos Integrados',
      icon: Layers,
      color: 'from-[#002D5A] to-sky-800',
      highlight: 'Potencial total de 1.440 casas e ~4.680 moradores de altíssimo poder aquisitivo conectados na mesma rede de benefícios.',
      bullets: [
        {
          title: 'Damha 1 como Referência Pioneira',
          desc: 'O Residencial Damha 1 (460 casas / 1.500 moradores) lidera a inovação como o condomínio âncora do projeto na cidade.',
        },
        {
          title: 'Expansão Village Damha 1, 2 e 3',
          desc: 'Os três condomínios vizinhos somam mais 980 casas e 3.180 pessoas, multiplicando a força comercial da rede.',
        },
        {
          title: 'Poder de Negociação com Grandes Marcas',
          desc: 'Uma rede com 4.600+ pessoas atrai concessões exclusivas de grandes concessionárias, seguradoras, colégios e hospitais.',
        },
      ],
    },
    {
      id: 'slide-6',
      badge: 'Próximos Passos',
      title: 'Implantação Ágil & Imediata',
      subtitle: 'Pronto para uso dos condôminos',
      icon: TrendingUp,
      color: 'from-[#002D5A] to-emerald-700',
      highlight: 'O sistema já está no ar em storne.com.br pronto para ser homologado pelo conselho.',
      bullets: [
        {
          title: 'Passo 1: Aprovação do Conselho',
          desc: 'Validação da identidade visual, contatos oficiais e regras de veiculação.',
        },
        {
          title: 'Passo 2: Distribuição do Link Oficial',
          desc: 'Envio pelo WhatsApp oficial, e-mail da administração e cartazes informativos na portaria.',
        },
        {
          title: 'Passo 3: Lançamento do Clube',
          desc: 'Abertura para os primeiros moradores cadastrarem seus serviços e empresas gratuitamente.',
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
        <div className={`p-4 text-white bg-gradient-to-r ${slide.color} flex items-center justify-between transition-colors duration-300`}>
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
          <span>Slide {currentSlide + 1} de {slides.length}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? 'w-5 bg-[#0084D1]'
                    : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Slide Content */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Slide Title */}
          <div>
            <h2 className="text-base font-black text-slate-900 leading-tight uppercase">
              {slide.title}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {slide.subtitle}
            </p>
          </div>

          {/* Highlight Callout */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] font-bold text-slate-800 leading-relaxed">
            💡 {slide.highlight}
          </div>

          {/* Bullets List */}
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
