'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTenant } from '@/components/common/ThemeProvider';
import {
  ShieldCheck,
  Building2,
  Calendar,
  ImagePlus,
  Users,
  BarChart3,
  LogOut,
  ArrowLeft,
  ExternalLink,
  Plus,
  Tag,
  CheckCircle2,
  Clock,
  Sparkles,
  DollarSign,
  TrendingUp,
  Sliders,
  ChevronRight,
  Eye,
  Megaphone,
  Edit3,
  Trash2,
  MapPin,
  Store,
  Phone,
  MessageCircle,
  Gift,
  Home,
  QrCode
} from 'lucide-react';
import { EventFormModal } from '@/components/admin/EventFormModal';
import { BeforeAfterFormModal } from '@/components/admin/BeforeAfterFormModal';
import { PartnerFormModal } from '@/components/admin/PartnerFormModal';
import { MOCK_EVENTS, MOCK_BEFORE_AFTER, MOCK_PARTNERS, MOCK_BANNERS } from '@/data/mockData';
import { CalendarEvent, BeforeAfterItem, AdvantagePartner } from '@/types/tenant';
import { TENANTS } from '@/config/tenants';

export default function AdminPage() {
  const router = useRouter();
  const { tenant, setTenantSlug, availableTenants } = useTenant();

  const [authRole, setAuthRole] = useState<'sindico' | 'storne_master'>('sindico');
  const [activeTab, setActiveTab] = useState<'eventos' | 'arquivos' | 'clube' | 'metricas'>('eventos');

  // Dynamic Lists State
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [beforeAfterItems, setBeforeAfterItems] = useState<BeforeAfterItem[]>(MOCK_BEFORE_AFTER);
  const [partners, setPartners] = useState<AdvantagePartner[]>(MOCK_PARTNERS);

  // Partner filter
  const [partnerFilter, setPartnerFilter] = useState<string>('todos');

  // Edit states for Modals
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const [isBeforeAfterModalOpen, setIsBeforeAfterModalOpen] = useState(false);
  const [editingBeforeAfter, setEditingBeforeAfter] = useState<BeforeAfterItem | null>(null);

  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<AdvantagePartner | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedRole = localStorage.getItem('smartcondo_auth_role');
      if (savedRole === 'storne_master' || savedRole === 'sindico') {
        setAuthRole(savedRole);
      }
      const savedTenant = localStorage.getItem('smartcondo_auth_tenant');
      if (savedTenant && TENANTS[savedTenant]) {
        setTenantSlug(savedTenant);
      }
    }
  }, [setTenantSlug]);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('smartcondo_auth_role');
      localStorage.removeItem('smartcondo_auth_tenant');
    }
    router.push('/login');
  };

  // Event handlers
  const handleOpenNewEvent = () => {
    setEditingEvent(null);
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (ev: CalendarEvent) => {
    setEditingEvent(ev);
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = (savedEvent: CalendarEvent) => {
    setEvents((prev) => {
      const exists = prev.some((e) => e.id === savedEvent.id);
      if (exists) {
        return prev.map((e) => (e.id === savedEvent.id ? savedEvent : e));
      } else {
        return [savedEvent, ...prev];
      }
    });
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Before & After handlers
  const handleOpenNewBeforeAfter = () => {
    setEditingBeforeAfter(null);
    setIsBeforeAfterModalOpen(true);
  };

  const handleOpenEditBeforeAfter = (item: BeforeAfterItem) => {
    setEditingBeforeAfter(item);
    setIsBeforeAfterModalOpen(true);
  };

  const handleSaveBeforeAfter = (savedItem: BeforeAfterItem) => {
    setBeforeAfterItems((prev) => {
      const exists = prev.some((b) => b.id === savedItem.id);
      if (exists) {
        return prev.map((b) => (b.id === savedItem.id ? savedItem : b));
      } else {
        return [savedItem, ...prev];
      }
    });
  };

  const handleDeleteBeforeAfter = (id: string) => {
    setBeforeAfterItems((prev) => prev.filter((b) => b.id !== id));
  };

  // Partner handlers (CRUD)
  const handleOpenNewPartner = () => {
    setEditingPartner(null);
    setIsPartnerModalOpen(true);
  };

  const handleOpenEditPartner = (p: AdvantagePartner) => {
    setEditingPartner(p);
    setIsPartnerModalOpen(true);
  };

  const handleSavePartner = (savedPartner: AdvantagePartner) => {
    setPartners((prev) => {
      const exists = prev.some((p) => p.id === savedPartner.id);
      if (exists) {
        return prev.map((p) => (p.id === savedPartner.id ? savedPartner : p));
      } else {
        return [savedPartner, ...prev];
      }
    });
  };

  const handleDeletePartner = (id: string) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
  };

  // Filtered partners
  const filteredPartners = partners.filter((p) => {
    if (partnerFilter === 'todos') return true;
    if (partnerFilter === 'morador') return p.isResident;
    if (partnerFilter === 'ofertas') return p.folderCategory === 'ofertas';
    if (partnerFilter === 'brindes') return p.folderCategory === 'brindes';
    if (partnerFilter === 'sorteios') return p.folderCategory === 'sorteios';
    if (partnerFilter === 'servicos') return p.folderCategory === 'servicos';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      {/* Top Admin Navbar (Clean White Style matching Frontend) */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Left: Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/brand/storne-logo-cropped.png"
                alt="Storne"
                width={80}
                height={32}
                className="object-contain h-7 w-auto"
                priority
              />
            </Link>

            <div className="border-l border-slate-200 pl-3">
              <div className="flex items-center gap-2">
                <h1 className="font-black text-sm uppercase tracking-tight text-[#002D5A] leading-tight">
                  Painel de Gestão
                </h1>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-extrabold px-2 py-0.5 rounded-full border border-blue-200">
                  {authRole === 'storne_master' ? 'Storne Master' : 'Síndico Oficial'}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-semibold block">
                {tenant.name} • {tenant.city} - {tenant.state}
              </span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/divulgacao"
              className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-800 transition-colors flex items-center gap-1.5 border border-emerald-200 cursor-pointer shadow-xs"
            >
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">Kit Divulgação (Cartaz & Zap)</span>
              <span className="sm:hidden">Cartaz</span>
            </Link>

            <Link
              href="/"
              className="py-2 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-xs font-bold text-blue-700 transition-colors flex items-center gap-1.5 border border-blue-200 cursor-pointer shadow-xs"
            >
              <Eye className="w-4 h-4 text-blue-600" />
              <span className="hidden sm:inline">Ver Portal do Morador</span>
              <span className="sm:hidden">Ver App</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors border border-slate-200 cursor-pointer"
              title="Encerrar sessão"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sub-Header: Condominium Selector */}
        <div className="bg-[#002D5A] text-white py-2 px-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-[11px] text-slate-200">Condomínio Ativo:</span>
              <select
                value={tenant.slug}
                onChange={(e) => setTenantSlug(e.target.value)}
                className="bg-white/10 border border-white/20 text-white font-black text-xs rounded-lg px-2 py-1 focus:outline-hidden focus:ring-1 focus:ring-amber-400 cursor-pointer"
              >
                {availableTenants.map((t) => (
                  <option key={t.id} value={t.slug} className="text-slate-900 bg-white">
                    {t.name} ({t.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[11px] text-blue-200 font-medium">
              <span>{tenant.residentCount} moradores</span>
              <span>•</span>
              <span>{tenant.unitCount} casas</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto w-full p-4 sm:p-6 flex-1 space-y-5">
        {/* KPI Cards (Clean White Style) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase font-bold mb-1">
              <span>Moradores Ativos</span>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900">{tenant.residentCount.toLocaleString('pt-BR')}</div>
            <div className="text-[11px] text-emerald-600 font-bold mt-0.5">
              {tenant.unitCount} casas conectadas
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase font-bold mb-1">
              <span>Taxa de Abertura</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-600">94.8%</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
              Canal leve e sem barreiras
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase font-bold mb-1">
              <span>Cupons & Ofertas</span>
              <Tag className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-slate-900">{partners.length}</div>
            <div className="text-[11px] text-amber-600 font-bold mt-0.5">
              {partners.filter(p => p.isResident).length} anúncios de moradores
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase font-bold mb-1">
              <span>Rede Damha</span>
              <Sparkles className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-2xl font-black text-indigo-600">4.680</div>
            <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
              Damha 1 + Villages 1, 2 e 3
            </div>
          </div>
        </div>

        {/* Tab Controls (Clean White Style) */}
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveTab('eventos')}
            className={`py-2 px-4 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === 'eventos'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Calendário & Obras ({events.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('arquivos')}
            className={`py-2 px-4 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === 'arquivos'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Central Antes & Depois ({beforeAfterItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('clube')}
            className={`py-2 px-4 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === 'clube'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>Anunciantes & Banners ({partners.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('metricas')}
            className={`py-2 px-4 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
              activeTab === 'metricas'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Métricas & Auditoria</span>
          </button>
        </div>

        {/* Tab 1: Eventos & Obras */}
        {activeTab === 'eventos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-black text-base text-[#002D5A] leading-tight">
                  Acontecimentos no Calendário
                </h3>
                <p className="text-xs text-slate-500">
                  Edite qualquer evento ou cadastre um novo em 🟢 Evento ou 🔵 Patrimônio
                </p>
              </div>

              <button
                onClick={handleOpenNewEvent}
                className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Novo Evento / Obra</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {events.map((ev) => {
                const isEvento = ev.type === 'evento';
                return (
                  <div
                    key={ev.id}
                    className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                            isEvento
                              ? 'bg-emerald-50 text-[#00B050] border-emerald-200'
                              : 'bg-blue-50 text-[#0084D1] border-blue-200'
                          }`}
                        >
                          {isEvento ? '🟢 EVENTO' : '🔵 PATRIMÔNIO'}
                        </span>

                        <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {ev.date}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h4 className="font-extrabold text-sm text-slate-900 leading-tight mb-1">
                        {ev.title}
                      </h4>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">
                        {ev.description}
                      </p>

                      {/* Location & Organizer */}
                      <div className="text-[11px] text-slate-500 space-y-0.5 mb-3">
                        {ev.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{ev.location}</span>
                          </div>
                        )}
                        {ev.organizer && (
                          <div className="text-[10.5px] text-slate-400">
                            Responsável: {ev.organizer}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons: EDIT & DELETE */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleDeleteEvent(ev.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir este evento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleOpenEditEvent(ev)}
                        className="py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-blue-200/70"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Central Antes & Depois */}
        {activeTab === 'arquivos' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-black text-base text-[#002D5A] leading-tight">
                  Central de Arquivos (Antes & Depois)
                </h3>
                <p className="text-xs text-slate-500">
                  Transparência de obras realizadas com comparativo visual e valores investidos
                </p>
              </div>

              <button
                onClick={handleOpenNewBeforeAfter}
                className="py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Nova Obra / Aquisição</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {beforeAfterItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <span className="font-black text-sm text-emerald-600">
                        R$ {item.investmentValue.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-sm text-slate-900 leading-tight mb-1">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {item.description}
                    </p>

                    <div className="text-[11px] text-slate-500 space-y-0.5 mb-3 bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <div>Fornecedor: <strong className="text-slate-700">{item.supplierName}</strong></div>
                      <div>Duração: {item.durationDays} dias • Concluído em {item.completionDate}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleDeleteBeforeAfter(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Excluir esta obra"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleOpenEditBeforeAfter(item)}
                      className="py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-blue-200/70"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Anunciantes & Banners (FULL CRUD) */}
        {activeTab === 'clube' && (
          <div className="space-y-4">
            {/* Top Bar with Add Button */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-black text-base text-[#002D5A] leading-tight">
                  Patrocinadores & Parceiros do Clube ({partners.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Gerencie anunciantes, ofertas, brindes e profissionais cadastrados
                </p>
              </div>

              <button
                onClick={handleOpenNewPartner}
                className="py-2.5 px-4 bg-[#F37023] hover:bg-[#d95d13] active:scale-95 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Novo Parceiro / Anunciante</span>
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button
                onClick={() => setPartnerFilter('todos')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'todos'
                    ? 'bg-[#002D5A] text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Todos ({partners.length})
              </button>
              <button
                onClick={() => setPartnerFilter('ofertas')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'ofertas'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Ofertas & Descontos ({partners.filter(p => p.folderCategory === 'ofertas').length})
              </button>
              <button
                onClick={() => setPartnerFilter('morador')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'morador'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Moradores Verificados ({partners.filter(p => p.isResident).length})
              </button>
              <button
                onClick={() => setPartnerFilter('brindes')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'brindes'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Brindes ({partners.filter(p => p.folderCategory === 'brindes').length})
              </button>
              <button
                onClick={() => setPartnerFilter('sorteios')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'sorteios'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Sorteios ({partners.filter(p => p.folderCategory === 'sorteios').length})
              </button>
              <button
                onClick={() => setPartnerFilter('servicos')}
                className={`py-1.5 px-3 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                  partnerFilter === 'servicos'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                Serviços ({partners.filter(p => p.folderCategory === 'servicos').length})
              </button>
            </div>

            {/* List of Partners with Full CRUD */}
            <div className="space-y-3">
              {filteredPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200 relative">
                      <img
                        src={partner.imageUrl}
                        alt={partner.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80';
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-900 leading-tight">
                          {partner.name}
                        </span>
                        {partner.isResident && (
                          <span className="text-[9.5px] bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-purple-600" />
                            Morador Verificado
                          </span>
                        )}
                        <span className="text-[10px] uppercase font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                          {partner.folderCategory}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          {partner.discountBadge || 'Benefício Exclusivo'}
                        </span>
                        {partner.phone && (
                          <span className="text-slate-500 text-[11px] flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            {partner.phone}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-1 max-w-lg">
                        {partner.description}
                      </p>

                      {partner.residentLot && (
                        <div className="text-[10.5px] text-purple-900 font-semibold flex items-center gap-1">
                          <Home className="w-3 h-3 text-purple-600" />
                          <span>Residência: {partner.residentLot}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions: EDIT & DELETE */}
                  <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 flex items-center justify-end gap-2 shrink-0">
                    <button
                      onClick={() => handleDeletePartner(partner.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                      title="Excluir este parceiro"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleOpenEditPartner(partner)}
                      className="py-1.5 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-blue-200/80"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Métricas */}
        {activeTab === 'metricas' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-black text-base text-[#002D5A] leading-tight">
                Auditoria & Conformidade Storne
              </h3>
              <p className="text-xs text-slate-500">
                Relatório de engajamento comunitário e infraestrutura
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Status do Domínio Oficial</span>
                <span className="font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  https://storne.com.br (Ativo)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-slate-100">
                <span className="font-bold text-slate-700">Certificado SSL / Criptografia</span>
                <span className="text-emerald-700 font-bold">TLS 1.3 / HSTS Ativo</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-slate-100">
                <span className="font-bold text-slate-700">Conformidade LGPD</span>
                <span className="text-blue-700 font-bold">Protegido • Sem Cookies Invasivos</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-slate-100">
                <span className="font-bold text-slate-700">Modo White-Label</span>
                <span className="text-amber-700 font-bold">Personalizado por Condomínio</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals for Adding & Editing */}
      <EventFormModal
        isOpen={isEventModalOpen}
        onClose={() => {
          setIsEventModalOpen(false);
          setEditingEvent(null);
        }}
        onSaveEvent={handleSaveEvent}
        onDeleteEvent={handleDeleteEvent}
        eventToEdit={editingEvent}
      />

      <BeforeAfterFormModal
        isOpen={isBeforeAfterModalOpen}
        onClose={() => {
          setIsBeforeAfterModalOpen(false);
          setEditingBeforeAfter(null);
        }}
        onSaveBeforeAfter={handleSaveBeforeAfter}
        onDeleteBeforeAfter={handleDeleteBeforeAfter}
        itemToEdit={editingBeforeAfter}
      />

      <PartnerFormModal
        isOpen={isPartnerModalOpen}
        onClose={() => {
          setIsPartnerModalOpen(false);
          setEditingPartner(null);
        }}
        onSavePartner={handleSavePartner}
        onDeletePartner={handleDeletePartner}
        partnerToEdit={editingPartner}
      />
    </div>
  );
}
