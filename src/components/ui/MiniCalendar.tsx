'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CalendarEvent } from '@/types/tenant';

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export function MiniCalendar({
  events,
  selectedDate,
  onSelectDate,
}: {
  events: CalendarEvent[];
  selectedDate?: string | null;
  onSelectDate?: (isoDate: string | null) => void;
}) {
  const initialDate = useMemo(() => {
    if (events.length > 0 && events[0].date) {
      const [y, m] = events[0].date.split('-').map(Number);
      if (y && m) return new Date(y, m - 1, 1);
    }
    return new Date();
  }, [events]);

  const [viewDate, setViewDate] = useState<Date>(initialDate);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const eventMap = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const ev of events) {
      const list = map.get(ev.date) || [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [events]);

  const cells = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const list: { day: number; iso: string; currentMonth: boolean }[] = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const prevM = month === 0 ? 11 : month - 1;
      const prevY = month === 0 ? year - 1 : year;
      list.push({
        day: d,
        iso: `${prevY}-${String(prevM + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        currentMonth: false,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      list.push({
        day: d,
        iso: `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        currentMonth: true,
      });
    }

    const remaining = 42 - list.length;
    for (let d = 1; d <= remaining; d++) {
      const nextM = month === 11 ? 0 : month + 1;
      const nextY = month === 11 ? year + 1 : year;
      list.push({
        day: d,
        iso: `${nextY}-${String(nextM + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        currentMonth: false,
      });
    }

    return list;
  }, [year, month]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          aria-label="Mês anterior"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <h3 className="text-sm font-extrabold text-slate-900">
          {MONTHS_PT[month]} {year}
        </h3>
        <button
          type="button"
          aria-label="Próximo mês"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="text-[11px] font-bold text-slate-500 py-1">
            {wd}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {cells.map((cell) => {
          const dayEvents = eventMap.get(cell.iso) || [];
          const hasEvents = dayEvents.length > 0;
          const isSelected = selectedDate === cell.iso;

          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => {
                if (!onSelectDate) return;
                onSelectDate(isSelected ? null : cell.iso);
              }}
              aria-label={`${cell.day} de ${MONTHS_PT[month]}${
                hasEvents ? `, ${dayEvents.length} registro(s)` : ''
              }`}
              className={`relative h-9 rounded-lg text-xs font-semibold flex flex-col items-center justify-center transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#108a4e] text-white font-bold shadow-xs'
                  : hasEvents && cell.currentMonth
                  ? 'bg-emerald-50 text-emerald-900 font-bold hover:bg-emerald-100'
                  : cell.currentMonth
                  ? 'text-slate-800 hover:bg-slate-100'
                  : 'text-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{cell.day}</span>
              {hasEvents && !isSelected && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#108a4e] absolute bottom-1"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {selectedDate && onSelectDate && (
        <button
          type="button"
          onClick={() => onSelectDate(null)}
          className="mt-3 w-full py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer"
        >
          Limpar filtro de data ({selectedDate.split('-').reverse().join('/')})
        </button>
      )}
    </div>
  );
}

