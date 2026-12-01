'use client';

import React, { useMemo, useState } from 'react';
import { AdvantagePartner } from '@/types/tenant';
import { PartnerCard } from './PartnerCard';
import {
  HeartPulse,
  Home,
  Megaphone,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

interface ClubSectionProps {
  partners: AdvantagePartner[];
  tenantName: string;
  onOpenAdvertise: () => void;
}

type CatalogCategory = 'todos' | 'gastronomia' | 'servicos' | 'saude' | 'casa';

const CATEGORY_FILTERS: Array<{
  id: CatalogCategory;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'todos', label: 'Todos', icon: Sparkles },
  { id: 'gastronomia', label: 'Gastronomia', icon: Utensils },
  { id: 'servicos', label: 'Serviços', icon: Wrench },
  { id: 'saude', label: 'Saúde', icon: HeartPulse },
  { id: 'casa', label: 'Casa', icon: Home },
];

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');

const includesAny = (value: string, terms: string[]) =>
  terms.some((term) => value.includes(term));

export const getPartnerCatalogCategory = (
  partner: AdvantagePartner
): Exclude<CatalogCategory, 'todos'> => {
  const searchable = normalizeText(
    [partner.name, partner.businessName, partner.description, partner.subcategory, partner.folderCategory]
      .filter(Boolean)
      .join(' ')
  );

  if (
    includesAny(searchable, [
      'restaurante',
      'gastronomia',
      'parrilla',
      'padaria',
      'bistro',
      'cafeteria',
      'gelato',
      'gelateria',
      'adega',
      'vinho',
      'queijo',
      'frios',
      'cardapio',
    ])
  ) {
    return 'gastronomia';
  }

  if (
    includesAny(searchable, [
      'saude',
      'farmacia',
      'medicamento',
      'hospital',
      'veterin',
      'dentista',
      'odontolog',
      'nutri',
      'clinica',
      'consulta',
    ])
  ) {
    return 'saude';
  }

  if (
    partner.subcategory === 'home_service' ||
    includesAny(searchable, [
      'casa',
      'residencial',
      'arquitet',
      'engenharia',
      'piscina',
      'solar',
      'automacao',
      'estofado',
      'higienizacao',
      'reforma',
    ])
  ) {
    return 'casa';
  }

  return 'servicos';
};

export const ClubSection: React.FC<ClubSectionProps> = ({
  partners,
  tenantName,
  onOpenAdvertise,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('todos');

  const filteredPartners = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());

    return partners.filter((partner) => {
      const matchesCategory =
        activeCategory === 'todos' || getPartnerCatalogCategory(partner) === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchable = normalizeText(
        [
          partner.name,
          partner.businessName,
          partner.description,
          partner.discountBadge,
          partner.address,
          getPartnerCatalogCategory(partner),
        ]
          .filter(Boolean)
          .join(' ')
      );

      return searchable.includes(normalizedQuery);
    });
  }, [activeCategory, partners, query]);

  const hasActiveFilters = activeCategory !== 'todos' || query.trim().length > 0;

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('todos');
  };

  return (
    <section className="w-full pb-2" aria-labelledby="vantagens-title">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-emerald-50/70 px-4 py-5">
        <div
          className="pointer-events-none absolute -right-7 -top-8 h-28 w-28 rounded-full border-[18px] border-emerald-100/80"
          aria-hidden="true"
        />
        <div className="relative max-w-[19rem]">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Clube de Vantagens
          </div>
          <h2 id="vantagens-title" className="text-2xl font-black tracking-tight text-[#06254A]">
            Vantagens para você
          </h2>
          <p className="mt-1.5 text-sm leading-5 text-slate-700">
            Descontos e condições especiais com parceiros selecionados para os moradores do{' '}
            {tenantName}.
          </p>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="partner-search" className="sr-only">
          Buscar parceiro, categoria ou benefício
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            id="partner-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar parceiro, categoria ou benefício..."
            className="h-12 w-full rounded-2xl border border-slate-300 bg-white pl-11 pr-4 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-500 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" aria-label="Filtrar vantagens por categoria">
        {CATEGORY_FILTERS.map(({ id, label, icon: Icon }) => {
          const isActive = activeCategory === id;

          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(id)}
              className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 active:scale-[0.98] motion-reduce:transform-none ${
                isActive
                  ? 'border border-emerald-700 bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-700" aria-live="polite" aria-atomic="true">
          {filteredPartners.length}{' '}
          {filteredPartners.length === 1 ? 'vantagem encontrada' : 'vantagens encontradas'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-11 rounded-xl px-2 text-sm font-bold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {filteredPartners.length > 0 ? (
        <div className="mt-2.5 grid grid-cols-1 gap-3">
          {filteredPartners.map((partner) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              categoryLabel={
                CATEGORY_FILTERS.find((item) => item.id === getPartnerCatalogCategory(partner))
                  ?.label
              }
            />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm">
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-base font-black text-slate-900">Nenhuma vantagem encontrada</h3>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            Tente outro termo ou visualize todas as categorias disponíveis.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-11 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200"
          >
            Ver todas as vantagens
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onOpenAdvertise}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#0B3A67] bg-white px-5 text-sm font-black text-[#0B3A67] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 active:scale-[0.99] motion-reduce:transform-none"
      >
        <Megaphone className="h-5 w-5" aria-hidden="true" />
        Anunciar no Clube de Vantagens
      </button>
    </section>
  );
};
