'use client';

import React from 'react';
import {
  Calendar,
  Layers,
  Users,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  Megaphone,
} from 'lucide-react';

export type StatusVariant =
  | 'evento'
  | 'patrimonio'
  | 'assembleia'
  | 'ativo'
  | 'em_revisao'
  | 'pendente'
  | 'inativo'
  | 'patrocinado'
  | 'neutro';

const VARIANT_STYLES: Record<
  StatusVariant,
  { bg: string; text: string; border: string; icon?: React.ReactNode }
> = {
  evento: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    icon: <Calendar className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />,
  },
  patrimonio: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
    icon: <Layers className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />,
  },
  assembleia: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    icon: <Users className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
  },
  ativo: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />,
  },
  em_revisao: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    icon: <Clock className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
  },
  pendente: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    icon: <AlertCircle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />,
  },
  inativo: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-200',
  },
  patrocinado: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-800',
    border: 'border-indigo-200',
    icon: <Megaphone className="w-3 h-3 text-indigo-700" aria-hidden="true" />,
  },
  neutro: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-200',
    icon: <Sparkles className="w-3 h-3 text-slate-600" aria-hidden="true" />,
  },
};

export function StatusBadge({
  variant = 'neutro',
  label,
  hideIcon = false,
}: {
  variant?: StatusVariant;
  label: string;
  hideIcon?: boolean;
}) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.neutro;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold leading-none whitespace-nowrap ${style.bg} ${style.text} ${style.border}`}
    >
      {!hideIcon && style.icon}
      <span>{label}</span>
    </span>
  );
}

