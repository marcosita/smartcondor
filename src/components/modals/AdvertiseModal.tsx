'use client';

import React, { useState, useEffect } from 'react';
import { useTenant } from '../common/ThemeProvider';
import { BANNER_SPEC } from '@/config/tenants';
import {
  AdPlanPriceEntry,
  AdSubmissionOccurrence,
  AdvantagePartner,
  AdvantageSubcategory,
  FolderCategory,
  PartnerContactOption,
  PaymentMethod,
} from '@/types/tenant';
import {
  X,
  User,
  Building,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Megaphone,
  ImagePlus,
  CreditCard,
  QrCode,
  Phone,
  MessageCircle,
  Mail,
  Globe,
  FileText,
  AlertCircle,
  Sparkles,
  Copy,
  RefreshCw,
} from 'lucide-react';

interface AdvertiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BENEFICIO_SUBS: { id: AdvantageSubcategory; label: string; folder: FolderCategory }[] = [
  { id: 'desconto', label: 'Desconto', folder: 'ofertas' },
  { id: 'brinde', label: 'Brinde', folder: 'brindes' },
  { id: 'home_service', label: 'Atendimento Home', folder: 'ofertas' },
  { id: 'sorteio', label: 'Sorteio', folder: 'sorteios' },
  { id: 'cashback', label: 'Cashback', folder: 'cashback' },
  { id: 'fidelidade', label: 'Fidelidade', folder: 'cashback' },
];

const INDICACAO_SUBS: { id: AdvantageSubcategory; label: string; folder: FolderCategory }[] = [
  { id: 'empresa', label: 'Empresa', folder: 'servicos' },
  { id: 'profissional', label: 'Profissional', folder: 'indicador_morador' },
];

function formatDateBR(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function addMonths(date: Date, months: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export const AdvertiseModal: React.FC<AdvertiseModalProps> = ({ isOpen, onClose }) => {
  const {
    tenant,
    availableTenants,
    adPricing,
    addAdOccurrence,
    userSession,
  } = useTenant();

  // Wizard Step (1..5)
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Step 1: Identificação
  const [profile, setProfile] = useState<'morador' | 'anunciante'>('morador');
  const [targetTenantSlug, setTargetTenantSlug] = useState<string>(tenant.slug);
  const [advertiserName, setAdvertiserName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [residentStreet, setResidentStreet] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [documentCpfCnpj, setDocumentCpfCnpj] = useState('');

  // Step 2: Escolha do pacote e prazo
  const [adType, setAdType] = useState<'gratis' | 'pago'>('gratis');
  const [adFormat, setAdFormat] = useState<'beneficio' | 'indicacao' | 'banner'>('beneficio');
  const [subcategory, setSubcategory] = useState<AdvantageSubcategory>('desconto');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');

  // Step 3: Arte & Canais de Contato
  const [discountBadge, setDiscountBadge] = useState('');
  const [description, setDescription] = useState('');
  const [artPreviewUrl, setArtPreviewUrl] = useState<string>('');
  const [artFileName, setArtFileName] = useState<string>('');
  const [artDimensions, setArtDimensions] = useState<string>('');
  const [artError, setArtError] = useState<string>('');
  const [artWarning, setArtWarning] = useState<string>('');

  const [usePhone, setUsePhone] = useState(true);
  const [chanPhone, setChanPhone] = useState('');
  const [useWhatsapp, setUseWhatsapp] = useState(false);
  const [chanWhatsapp, setChanWhatsapp] = useState('');
  const [useEmail, setUseEmail] = useState(false);
  const [chanEmail, setChanEmail] = useState('');
  const [useMenuLink, setUseMenuLink] = useState(false);
  const [chanMenuLabel, setChanMenuLabel] = useState('Ver Cardápio / Site');
  const [chanMenuUrl, setChanMenuUrl] = useState('');
  const [useFlyer, setUseFlyer] = useState(false);
  const [chanFlyerLabel, setChanFlyerLabel] = useState('Jornal de Ofertas / Folheto');
  const [chanFlyerUrl, setChanFlyerUrl] = useState('');
  const [chanFlyerFileName, setChanFlyerFileName] = useState('');
  const [chanFlyerMime, setChanFlyerMime] = useState('');

  // Step 4: Pagamento
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [pixCopied, setPixCopied] = useState(false);
  const [cardHolder, setCardHolder] = useState('');
  const [cardLast4, setCardLast4] = useState('');

  // Step 5: Pós-venda / Ocorrência gerada
  const [lastOccurrence, setLastOccurrence] = useState<AdSubmissionOccurrence | null>(null);
  const [stepError, setStepError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStepError('');
    setTargetTenantSlug(tenant.slug);
    if (userSession) {
      if (!advertiserName) setAdvertiserName(userSession.name || '');
      if (!residentStreet && userSession.unit) setResidentStreet(userSession.unit);
      if (!contactPhone && userSession.phone) {
        setContactPhone(userSession.phone);
        setChanPhone(userSession.phone);
        setChanWhatsapp(userSession.phone);
      }
      if (!contactEmail && userSession.email) {
        setContactEmail(userSession.email);
        setChanEmail(userSession.email);
      }
    }
  }, [isOpen, tenant.slug, userSession]);

  // Keep valid selectedPlanId when adFormat changes
  const activePlans: AdPlanPriceEntry[] =
    adFormat === 'banner'
      ? adPricing.bannerPlans.filter((p) => p.active)
      : adPricing.clubPlans.filter((p) => p.active);

  useEffect(() => {
    if (activePlans.length > 0 && !activePlans.some((p) => p.id === selectedPlanId)) {
      setSelectedPlanId(activePlans[0].id);
    }
  }, [adFormat, activePlans, selectedPlanId]);

  if (!isOpen) return null;

  const isFree = profile === 'morador' && adType === 'gratis' && adFormat !== 'banner';
  const selectedPlan = activePlans.find((p) => p.id === selectedPlanId) || activePlans[0];
  const totalAmount = isFree ? 0 : selectedPlan?.price ?? 0;
  const planMonths = isFree ? 12 : selectedPlan?.months ?? 3;
  const planLabel = isFree ? 'Gratuito (12 meses renováveis)' : selectedPlan?.label || '3 meses';
  const targetTenant = availableTenants.find((t) => t.slug === targetTenantSlug) || tenant;

  const handleProfileSwitch = (nextProfile: 'morador' | 'anunciante') => {
    setProfile(nextProfile);
    setStepError('');
    if (nextProfile === 'morador') {
      setTargetTenantSlug(tenant.slug);
      setAdType('gratis');
      setAdFormat('beneficio');
      setSubcategory('desconto');
    } else {
      setAdType('pago');
      setAdFormat('beneficio');
      setSubcategory('desconto');
    }
  };

  const handleArtFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setArtError('');
    setArtWarning('');
    if (!file) return;

    if (adFormat === 'banner') {
      if (!BANNER_SPEC.acceptedFormats.includes(file.type)) {
        setArtError(`Formato inválido. Envie apenas ${BANNER_SPEC.acceptedLabel}.`);
        return;
      }
      if (file.size > BANNER_SPEC.maxSizeBytes) {
        setArtError(
          `Arquivo excede ${BANNER_SPEC.maxSizeLabel} (${Math.round(file.size / 1024)} KB).`
        );
        return;
      }
    } else {
      if (file.size > 2 * 1024 * 1024) {
        setArtError('Arquivo muito grande (máximo 2 MB).');
        return;
      }
    }

    // Read local dimensions for validation warning
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (file.type.startsWith('image/')) {
        const img = new window.Image();
        img.onload = () => {
          setArtDimensions(`${img.naturalWidth}×${img.naturalHeight} px`);
          if (
            adFormat === 'banner' &&
            (img.naturalWidth !== BANNER_SPEC.width || img.naturalHeight !== BANNER_SPEC.height)
          ) {
            setArtWarning(
              `Dimensão enviada: ${img.naturalWidth}×${img.naturalHeight} px. O padrão recomendado é ${BANNER_SPEC.width}×${BANNER_SPEC.height} px (3:1 reto).`
            );
          }
        };
        img.src = dataUrl;
      }
      setArtPreviewUrl((prev) => prev || dataUrl);
    };
    reader.readAsDataURL(file);

    // Upload permanently to server disk
    setIsUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', adFormat === 'banner' ? 'banner' : 'partner');
      const res = await fetch('/api/uploads', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) {
        setArtError(data.error || 'Erro ao enviar arquivo para o servidor.');
      } else {
        setArtPreviewUrl(data.url);
        setArtFileName(data.fileName || file.name);
      }
    } catch {
      setArtError('Falha ao enviar arte para o servidor.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFlyerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setStepError('O folheto/panfleto deve ter no máximo 5 MB.');
      return;
    }

    setIsUploading(true);
    setStepError('');
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'flyer');
      const res = await fetch('/api/uploads', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) {
        setStepError(data.error || 'Erro ao enviar folheto.');
      } else {
        setChanFlyerUrl(data.url);
        setChanFlyerFileName(data.fileName || file.name);
        setChanFlyerMime(data.mimeType || file.type || 'application/octet-stream');
      }
    } catch {
      setStepError('Falha ao enviar folheto para o servidor.');
    } finally {
      setIsUploading(false);
    }
  };

  const buildContactOptions = (): PartnerContactOption[] => {
    const list: PartnerContactOption[] = [];
    if (usePhone && (chanPhone || contactPhone).trim()) {
      list.push({
        type: 'phone',
        label: 'Telefone',
        value: (chanPhone || contactPhone).trim(),
      });
    }
    if (useWhatsapp && (chanWhatsapp || contactPhone).trim()) {
      list.push({
        type: 'whatsapp',
        label: 'WhatsApp',
        value: (chanWhatsapp || contactPhone).trim(),
      });
    }
    if (useEmail && (chanEmail || contactEmail).trim()) {
      list.push({
        type: 'email',
        label: 'E-mail',
        value: (chanEmail || contactEmail).trim(),
      });
    }
    if (useMenuLink && chanMenuUrl.trim()) {
      list.push({
        type: 'menu_link',
        label: chanMenuLabel.trim() || 'Ver Cardápio / Site',
        value: chanMenuUrl.trim(),
      });
    }
    if (useFlyer && chanFlyerUrl.trim()) {
      list.push({
        type: 'flyer_file',
        label: chanFlyerLabel.trim() || 'Jornal / Folheto',
        value: chanFlyerUrl.trim(),
        fileName: chanFlyerFileName || undefined,
        mimeType:
          chanFlyerMime ||
          (chanFlyerUrl.toLowerCase().includes('.pdf') ? 'application/pdf' : 'image/jpeg'),
      });
    }
    return list;
  };

  const validateAndNext = () => {
    setStepError('');
    if (step === 1) {
      if (!advertiserName.trim() || !businessName.trim()) {
        setStepError('Preencha seu nome e empresa/profissão.');
        return;
      }
      if (profile === 'morador' && !residentStreet.trim()) {
        setStepError('Informe sua alameda/rua e lote no condomínio.');
        return;
      }
      if (!contactPhone.trim() && !contactEmail.trim()) {
        setStepError('Informe pelo menos um telefone ou e-mail de contato.');
        return;
      }
      if (!chanPhone && contactPhone) setChanPhone(contactPhone);
      if (!chanEmail && contactEmail) setChanEmail(contactEmail);
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!isFree && !selectedPlan) {
        setStepError('Nenhum plano ativo configurado para esta modalidade.');
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (artError) {
        setStepError(artError);
        return;
      }
      const contacts = buildContactOptions();
      if (contacts.length === 0) {
        setStepError('Escolha e preencha ao menos 1 canal de contato (telefone, e-mail, cardápio, folheto ou WhatsApp).');
        return;
      }
      if (adFormat !== 'banner' && !description.trim()) {
        setStepError('Descreva brevemente o benefício ou serviço oferecido.');
        return;
      }
      setStep(4);
    }
  };

  const handleFinalizeSubmission = async () => {
    setStepError('');
    if (!isFree && (paymentMethod === 'credito' || paymentMethod === 'debito')) {
      if (!cardHolder.trim() || cardLast4.trim().length < 4) {
        setStepError('Informe os dados de demonstração do cartão (nome e 4 últimos dígitos).');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const now = new Date();
      const expires = addMonths(now, planMonths);
      const protocol = `STR-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const contacts = buildContactOptions();

      const occurrence: AdSubmissionOccurrence & { discountBadge?: string } = {
        id: `occ-${Date.now()}`,
        protocol,
        createdAt: formatDateBR(now),
        expiresAt: formatDateBR(expires),
        status: 'ativo',
        profile,
        tenantSlug: targetTenant.slug,
        tenantName: targetTenant.name,
        adFormat,
        subcategory: adFormat === 'banner' ? 'banner' : subcategory,
        planLabel,
        months: planMonths,
        amount: totalAmount,
        paymentMethod: isFree ? 'gratis' : paymentMethod,
        advertiserName: advertiserName.trim(),
        businessName: businessName.trim(),
        documentCpfCnpj: documentCpfCnpj.trim() || undefined,
        residentStreet: profile === 'morador' ? residentStreet.trim() : undefined,
        contactOptions: contacts,
        description: description.trim() || undefined,
        artFileName: artFileName || undefined,
        artPreviewUrl: artPreviewUrl || undefined,
        discountBadge: discountBadge.trim() || undefined,
      };

      const saved = await addAdOccurrence(occurrence);
      setLastOccurrence(saved);
      setStep(5);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinueAdvertising = () => {
    setLastOccurrence(null);
    setDiscountBadge('');
    setDescription('');
    setArtPreviewUrl('');
    setArtFileName('');
    setArtDimensions('');
    setArtError('');
    setArtWarning('');
    setStepError('');
    setStep(2);
  };

  const handleResetAndClose = () => {
    setLastOccurrence(null);
    setStepError('');
    setStep(1);
    onClose();
  };

  const stepsMeta = [
    { n: 1, label: 'Identificação' },
    { n: 2, label: 'Pacote' },
    { n: 3, label: 'Arte & Contato' },
    { n: 4, label: 'Pagamento' },
    { n: 5, label: 'Confirmação' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#002D5A] to-[#004B8D] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-sm uppercase leading-tight">
                Anunciar no Aplicativo
              </h3>
              <p className="text-[10.5px] text-blue-100 font-medium">
                Autoatendimento • {targetTenant.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="px-3 py-2.5 bg-slate-50 border-b border-slate-100 grid grid-cols-5 gap-1 shrink-0">
          {stepsMeta.map((s) => {
            const active = step === s.n;
            const done = step > s.n;
            return (
              <div key={s.n} className="text-center">
                <div
                  className={`h-1.5 rounded-full mb-1 transition-all ${
                    done ? 'bg-emerald-500' : active ? 'bg-[#0084D1]' : 'bg-slate-200'
                  }`}
                />
                <span
                  className={`text-[9px] font-extrabold uppercase tracking-tight block truncate ${
                    active ? 'text-[#002D5A]' : done ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  {s.n}. {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
          {/* STEP 1: IDENTIFICAÇÃO */}
          {step === 1 && (
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-500 block mb-1">
                  Como você deseja entrar?
                </label>
                <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl text-xs font-black">
                  <button
                    type="button"
                    onClick={() => handleProfileSwitch('morador')}
                    className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      profile === 'morador'
                        ? 'bg-[#002D5A] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Morador</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleProfileSwitch('anunciante')}
                    className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      profile === 'anunciante'
                        ? 'bg-[#0084D1] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Building className="w-3.5 h-3.5" />
                    <span>Anunciante</span>
                  </button>
                </div>
              </div>

              {profile === 'anunciante' ? (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Qual Condomínio deseja anunciar?
                  </label>
                  <select
                    value={targetTenantSlug}
                    onChange={(e) => setTargetTenantSlug(e.target.value)}
                    className="w-full text-xs font-bold p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none"
                  >
                    {availableTenants.map((t) => (
                      <option key={t.id} value={t.slug}>
                        {t.name} — {t.city} ({t.residentCount.toLocaleString('pt-BR')} moradores)
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-900">
                  Condomínio identificado: {tenant.name} ({tenant.city})
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Nome do Responsável *
                  </label>
                  <input
                    type="text"
                    value={advertiserName}
                    onChange={(e) => setAdvertiserName(e.target.value)}
                    placeholder="Ex: Carlos Silva"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Empresa ou Profissão *
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ex: Silva Seguros / Dentista"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              {profile === 'morador' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Alameda / Rua e Lote *
                  </label>
                  <input
                    type="text"
                    value={residentStreet}
                    onChange={(e) => setResidentStreet(e.target.value)}
                    placeholder="Ex: Alameda das Magnólias, Lote 14"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    Telefone / Celular
                  </label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="(16) 99777-1234"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="contato@empresa.com.br"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  CPF ou CNPJ (Opcional — para controle e Nota Fiscal)
                </label>
                <input
                  type="text"
                  value={documentCpfCnpj}
                  onChange={(e) => setDocumentCpfCnpj(e.target.value)}
                  placeholder="000.000.000-00 ou 00.000.000/0001-00"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 2: ESCOLHA DO PACOTE E PRAZO */}
          {step === 2 && (
            <div className="space-y-3.5">
              {profile === 'morador' && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAdType('gratis');
                      if (adFormat === 'banner') setAdFormat('beneficio');
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      adType === 'gratis'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase font-black text-emerald-700">
                        ANÚNCIO GRÁTIS
                      </span>
                      {adType === 'gratis' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </div>
                    <p className="text-[9.5px] text-slate-500 mt-0.5">Benefício ou Indicação</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAdType('pago');
                      setAdFormat('banner');
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      adType === 'pago'
                        ? 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-500/20'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase font-black text-amber-700">
                        ANÚNCIO PAGO
                      </span>
                      {adType === 'pago' && <Check className="w-3.5 h-3.5 text-amber-600" />}
                    </div>
                    <p className="text-[9.5px] text-slate-500 mt-0.5">Banner Rotativo</p>
                  </button>
                </div>
              )}

              {/* Format selection */}
              {profile === 'anunciante' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1.5">
                    Onde deseja anunciar?
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'beneficio', label: 'Benefício' },
                        { id: 'indicacao', label: 'Indicação' },
                        { id: 'banner', label: 'Banner' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setAdFormat(opt.id);
                          if (opt.id === 'beneficio') setSubcategory('desconto');
                          if (opt.id === 'indicacao') setSubcategory('empresa');
                        }}
                        className={`py-2 px-2 rounded-xl border text-xs font-black transition-all cursor-pointer ${
                          adFormat === opt.id
                            ? 'bg-[#002D5A] text-white border-[#002D5A] shadow-xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {profile === 'morador' && adType === 'gratis' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1.5">
                    Pasta do Clube:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAdFormat('beneficio');
                        setSubcategory('desconto');
                      }}
                      className={`py-2 px-3 rounded-xl border text-xs font-black cursor-pointer ${
                        adFormat === 'beneficio'
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      Benefício
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdFormat('indicacao');
                        setSubcategory('profissional');
                      }}
                      className={`py-2 px-3 rounded-xl border text-xs font-black cursor-pointer ${
                        adFormat === 'indicacao'
                          ? 'bg-purple-700 text-white border-purple-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      Indicação
                    </button>
                  </div>
                </div>
              )}

              {/* Subcategory */}
              {adFormat !== 'banner' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1.5">
                    Categoria em {adFormat === 'beneficio' ? 'Benefício' : 'Indicação'}:
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(adFormat === 'beneficio' ? BENEFICIO_SUBS : INDICACAO_SUBS).map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSubcategory(sub.id)}
                        className={`py-1.5 px-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                          subcategory === sub.id
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Plan / Period Selector */}
              {!isFree ? (
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1.5">
                    Escolha o Período Pré-definido:
                  </label>
                  <div className="space-y-2">
                    {activePlans.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                          selectedPlan?.id === plan.id
                            ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-500/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-left">
                          <span className="font-black text-xs text-slate-900 block">
                            {adFormat === 'banner' ? 'Banner Rotativo' : 'Clube de Vantagens'} —{' '}
                            {plan.label}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            Vigência de {plan.months} {plan.months === 1 ? 'mês' : 'meses'} em{' '}
                            {targetTenant.shortName}
                          </span>
                        </div>
                        <span className="font-black text-sm text-[#002D5A]">
                          R$ {plan.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                  <p className="font-black uppercase text-[11px] text-emerald-800">
                    Gratuidade para Morador Identificado
                  </p>
                  <p className="text-[11px] mt-0.5">
                    Prazo padrão de exibição: <strong>12 meses</strong> (renovável) sem custo em{' '}
                    {targetTenant.name}.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: ARTE & CANAIS DE CONTATO */}
          {step === 3 && (
            <div className="space-y-3.5">
              {adFormat === 'banner' ? (
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase text-[#002D5A] flex items-center gap-1.5">
                      <ImagePlus className="w-4 h-4 text-[#0084D1]" />
                      Arte do Banner (Formato Reto)
                    </span>
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md">
                      {BANNER_SPEC.width}×{BANNER_SPEC.height} px
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-600 leading-relaxed">
                    Padronização visual: formato reto sem bordas arredondadas ({BANNER_SPEC.aspectRatio}),{' '}
                    <strong>{BANNER_SPEC.width}×{BANNER_SPEC.height} px</strong>,{' '}
                    {BANNER_SPEC.acceptedLabel}, tamanho máximo de{' '}
                    <strong>{BANNER_SPEC.maxSizeLabel}</strong>.
                  </p>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleArtFileUpload}
                    className="w-full text-[11px] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#002D5A] file:text-white hover:file:bg-[#004285] cursor-pointer"
                  />

                  {artError && (
                    <div className="p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-700 font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{artError}</span>
                    </div>
                  )}

                  {artWarning && !artError && (
                    <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[10.5px] text-amber-800 font-semibold">
                      {artWarning}
                    </div>
                  )}

                  {artPreviewUrl && (
                    <div className="space-y-1">
                      <div className="w-full aspect-[3/1] rounded-none overflow-hidden border border-slate-300 bg-white">
                        <img
                          src={artPreviewUrl}
                          alt="Preview do Banner"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[10px] text-slate-500">
                        {artFileName} {artDimensions ? `• ${artDimensions}` : ''}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Destaque / Benefício (ex: 15% OFF ou Consultoria Cortesia)
                    </label>
                    <input
                      type="text"
                      value={discountBadge}
                      onChange={(e) => setDiscountBadge(e.target.value)}
                      placeholder="Ex: 15% OFF para moradores"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Descrição do Anúncio *
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Descreva os serviços, produtos ou condições exclusivas..."
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Foto / Logotipo para o Card (Opcional)
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleArtFileUpload}
                      className="w-full text-[11px] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-white cursor-pointer"
                    />
                    {artFileName && (
                      <p className="text-[10px] text-emerald-700 font-semibold mt-1">
                        Arquivo selecionado: {artFileName}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Flexible Contact Channels */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-[11px] font-black uppercase text-slate-700">
                  Canal de Contato no Anúncio (Você escolhe)
                </p>
                <p className="text-[10px] text-slate-500">
                  Não é obrigatório usar WhatsApp. Escolha fone, e-mail, cardápio/site ou folheto/jornal.
                </p>

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usePhone}
                    onChange={(e) => setUsePhone(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <Phone className="w-3.5 h-3.5 text-sky-600" />
                  <span>Telefone</span>
                </label>
                {usePhone && (
                  <input
                    type="text"
                    value={chanPhone}
                    onChange={(e) => setChanPhone(e.target.value)}
                    placeholder="(16) 3333-0000"
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                  />
                )}

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useWhatsapp}
                    onChange={(e) => setUseWhatsapp(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp</span>
                </label>
                {useWhatsapp && (
                  <input
                    type="text"
                    value={chanWhatsapp}
                    onChange={(e) => setChanWhatsapp(e.target.value)}
                    placeholder="(16) 99999-0000"
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                  />
                )}

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useEmail}
                    onChange={(e) => setUseEmail(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <Mail className="w-3.5 h-3.5 text-indigo-600" />
                  <span>E-mail</span>
                </label>
                {useEmail && (
                  <input
                    type="email"
                    value={chanEmail}
                    onChange={(e) => setChanEmail(e.target.value)}
                    placeholder="contato@empresa.com.br"
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                  />
                )}

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useMenuLink}
                    onChange={(e) => setUseMenuLink(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  <span>Cardápio Digital / App de Cardápio / Site</span>
                </label>
                {useMenuLink && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      value={chanMenuLabel}
                      onChange={(e) => setChanMenuLabel(e.target.value)}
                      placeholder="Rótulo do botão"
                      className="text-xs p-2 rounded-lg border border-slate-200 bg-white"
                    />
                    <input
                      type="url"
                      value={chanMenuUrl}
                      onChange={(e) => setChanMenuUrl(e.target.value)}
                      placeholder="https://..."
                      className="text-xs p-2 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                )}

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useFlyer}
                    onChange={(e) => setUseFlyer(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                  <span>Jornal de Ofertas / Panfleto (PDF ou JPG)</span>
                </label>
                {useFlyer && (
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={chanFlyerLabel}
                      onChange={(e) => setChanFlyerLabel(e.target.value)}
                      placeholder="Ex: Jornal de Ofertas da Semana"
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                    />
                    <input
                      type="file"
                      accept="application/pdf,image/jpeg,image/png"
                      onChange={handleFlyerUpload}
                      className="w-full text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-amber-500 file:text-slate-950 cursor-pointer"
                    />
                    {chanFlyerFileName && (
                      <p className="text-[10px] text-emerald-700 font-semibold">
                        Folheto anexado: {chanFlyerFileName}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: PAGAMENTO */}
          {step === 4 && (
            <div className="space-y-3.5">
              {/* Summary Box */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Condomínio:</span>
                  <strong className="text-slate-900">{targetTenant.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Modalidade:</span>
                  <strong className="text-slate-900 uppercase">
                    {adFormat} ({planLabel})
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Anunciante:</span>
                  <strong className="text-slate-900">{businessName}</strong>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                  <span className="font-bold text-slate-700">Total:</span>
                  <strong className="font-black text-emerald-700">
                    {isFree
                      ? 'R$ 0,00 (Grátis Morador)'
                      : `R$ ${totalAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  </strong>
                </div>
              </div>

              {!isFree ? (
                <div className="space-y-3">
                  <label className="text-[11px] font-black uppercase text-slate-700 block">
                    Forma de Pagamento:
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'pix', label: 'PIX', icon: QrCode },
                        { id: 'credito', label: 'Crédito', icon: CreditCard },
                        { id: 'debito', label: 'Débito', icon: CreditCard },
                      ] as const
                    ).map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-xs font-black transition-all cursor-pointer ${
                            paymentMethod === m.id
                              ? 'border-[#002D5A] bg-blue-50 text-[#002D5A] ring-2 ring-blue-500/20'
                              : 'border-slate-200 bg-white text-slate-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{m.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'pix' ? (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-center">
                      <p className="text-[11px] font-bold text-emerald-900">
                        Chave PIX Copia e Cola (Demonstração Fase 1)
                      </p>
                      <div className="p-2 bg-white rounded-xl border border-emerald-200 font-mono text-[10px] text-slate-700 break-all">
                        00020126580014BR.GOV.BCB.PIX0114STORNECONDOMINIOS520400005303986
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(
                            '00020126580014BR.GOV.BCB.PIX0114STORNECONDOMINIOS520400005303986'
                          );
                          setPixCopied(true);
                          setTimeout(() => setPixCopied(false), 2000);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-800 hover:underline cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{pixCopied ? 'Código PIX copiado!' : 'Copiar código PIX'}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <p className="text-[10.5px] font-bold text-slate-700">
                        Cartão de {paymentMethod === 'credito' ? 'Crédito' : 'Débito'} (Ambiente de Demonstração)
                      </p>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="Nome impresso no cartão"
                        className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                      />
                      <input
                        type="text"
                        maxLength={4}
                        value={cardLast4}
                        onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ''))}
                        placeholder="4 últimos dígitos (ex: 4242)"
                        className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  )}

                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Nota Fiscal: dados fiscais complementares poderão ser ajustados após alinhamento contábil.
                  </p>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                  <p className="font-black text-emerald-800">Sem cobrança necessária</p>
                  <p className="text-[11px] mt-0.5">
                    Ao confirmar, seu anúncio ficará ativo no Clube de Vantagens e uma ocorrência interna será registrada para controle da Storne.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: PÓS-VENDA / COMUNICADO DE OCORRÊNCIA */}
          {step === 5 && lastOccurrence && (
            <div className="space-y-3.5 text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                  Ocorrência Registrada • {lastOccurrence.protocol}
                </span>
                <h4 className="font-black text-base text-slate-900 mt-1.5">
                  Anúncio Publicado e Comunicado Enviado!
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  A Storne recebeu o comunicado interno de controle com todos os dados do anúncio.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <strong className="text-emerald-700 uppercase">Anúncio Ativo</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Condomínio:</span>
                  <strong className="text-slate-900">{lastOccurrence.tenantName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Período:</span>
                  <strong className="text-slate-900">
                    {lastOccurrence.createdAt} até {lastOccurrence.expiresAt}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Valor / Forma:</span>
                  <strong className="text-slate-900 uppercase">
                    {lastOccurrence.amount === 0
                      ? 'Grátis (Morador)'
                      : `R$ ${lastOccurrence.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} • ${lastOccurrence.paymentMethod}`}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleContinueAdvertising}
                  className="py-2.5 px-3 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Continuar anunciando</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="py-2.5 px-3 rounded-xl bg-[#002D5A] hover:bg-[#004285] text-white font-black text-xs cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            </div>
          )}

          {stepError && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[11px] font-bold text-red-700 text-center">
              {stepError}
            </div>
          )}
        </div>

        {/* Footer Navigation (Steps 1..4) */}
        {step < 5 && (
          <div className="p-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setStepError('');
                  setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5);
                }}
                className="py-2.5 px-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </button>
            ) : (
              <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                100% no App
              </span>
            )}

            {step < 4 ? (
              <button
                type="button"
                disabled={isUploading}
                onClick={validateAndNext}
                className="py-2.5 px-5 rounded-xl bg-[#002D5A] hover:bg-[#004285] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span>{isUploading ? 'Enviando arquivo...' : 'Avançar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleFinalizeSubmission}
                className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? 'Publicando...'
                    : isFree
                      ? 'Publicar Anúncio'
                      : 'Confirmar & Publicar'}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
