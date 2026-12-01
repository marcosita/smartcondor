'use client';

import React, { useState, useEffect } from 'react';
import { CalendarEvent, EventType, EventSubcategory, PatrimonioSubcategory } from '@/types/tenant';
import { X, Calendar, Plus, Clock, MapPin, Tag, Edit3, Trash2, CheckCircle2 } from 'lucide-react';

interface EventFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveEvent?: (event: CalendarEvent) => void;
  onAddEvent?: (event: CalendarEvent) => void;
  onDeleteEvent?: (id: string) => void;
  eventToEdit?: CalendarEvent | null;
}

export const EventFormModal: React.FC<EventFormModalProps> = ({
  isOpen,
  onClose,
  onSaveEvent,
  onAddEvent,
  onDeleteEvent,
  eventToEdit,
}) => {
  const isEditing = !!eventToEdit;

  const [title, setTitle] = useState('');
  const [type, setType] = useState<EventType>('evento');
  const [subcategory, setSubcategory] = useState<string>('comemorativo');
  const [date, setDate] = useState('2026-11-20');
  const [time, setTime] = useState('19:00');
  const [location, setLocation] = useState('Salão Social / Clube Central');
  const [organizer, setOrganizer] = useState('Diretoria Social & Esportes');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'agendado' | 'em_andamento' | 'concluido'>('agendado');

  useEffect(() => {
    if (eventToEdit) {
      setTitle(eventToEdit.title || '');
      setType(eventToEdit.type || 'evento');
      setSubcategory(eventToEdit.subcategory || (eventToEdit.type === 'evento' ? 'comemorativo' : 'reforma'));
      setDate(eventToEdit.date || '2026-11-20');
      setTime(eventToEdit.time || '');
      setLocation(eventToEdit.location || '');
      setOrganizer(eventToEdit.organizer || '');
      setDescription(eventToEdit.description || '');
      setStatus(eventToEdit.status || 'agendado');
    } else {
      setTitle('');
      setType('evento');
      setSubcategory('comemorativo');
      setDate('2026-11-20');
      setTime('19:00');
      setLocation('Salão Social / Clube Central');
      setOrganizer('Diretoria Social & Esportes');
      setDescription('');
      setStatus('agendado');
    }
  }, [eventToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventData: CalendarEvent = {
      id: eventToEdit ? eventToEdit.id : `ev-${Date.now()}`,
      tenantId: eventToEdit ? eventToEdit.tenantId : 'damha-1-araraquara',
      title,
      type,
      subcategory: subcategory as any,
      date,
      time,
      location,
      organizer,
      description,
      status,
      imageUrl: eventToEdit?.imageUrl,
    };

    if (onSaveEvent) onSaveEvent(eventData);
    if (onAddEvent) onAddEvent(eventData);
    onClose();
  };

  const handleDelete = () => {
    if (!eventToEdit || !onDeleteEvent) return;
    if (confirm(`Deseja realmente excluir o acontecimento "${eventToEdit.title}"?`)) {
      onDeleteEvent(eventToEdit.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shadow-xs ${
                type === 'evento' ? 'bg-[#00B050]' : 'bg-[#0084D1]'
              }`}
            >
              {isEditing ? <Edit3 className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 leading-tight">
                {isEditing ? 'Editar Acontecimento' : 'Novo Acontecimento / Obra'}
              </h3>
              <p className="text-xs text-slate-500">
                {type === 'evento' ? '🟢 Categoria Evento' : '🔵 Categoria Patrimônio'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Main Category Selection (2 Official Client Colors) */}
          <div>
            <label className="text-[11px] font-black uppercase text-slate-600 tracking-wider block mb-1.5">
              Classificação Oficial (2 Cores)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setType('evento');
                  setSubcategory('comemorativo');
                }}
                className={`py-2.5 px-3 rounded-xl border text-xs font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  type === 'evento'
                    ? 'border-[#00B050] bg-emerald-50 text-[#00B050] ring-2 ring-[#00B050]/20 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>🟢 EVENTO</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setType('patrimonio');
                  setSubcategory('reforma');
                }}
                className={`py-2.5 px-3 rounded-xl border text-xs font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  type === 'patrimonio'
                    ? 'border-[#0084D1] bg-blue-50 text-[#0084D1] ring-2 ring-[#0084D1]/20 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>🔵 PATRIMÔNIO</span>
              </button>
            </div>
          </div>

          {/* Subcategory */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Subcategoria
            </label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-semibold text-slate-800"
            >
              {type === 'evento' ? (
                <>
                  <option value="comemorativo">Comemoração / Festivo</option>
                  <option value="gastronomico">Gastronômico</option>
                  <option value="beneficente">Beneficente / Social</option>
                  <option value="assembleia">Assembleia</option>
                  <option value="esportivo">Esportivo / Torneio</option>
                  <option value="cultural">Cultural & Recreativo</option>
                  <option value="treinamento">Cursos / Treinamentos</option>
                </>
              ) : (
                <>
                  <option value="reforma">Reforma / Revitalização</option>
                  <option value="manutencao">Manutenção Preventiva</option>
                  <option value="construcao">Nova Construção</option>
                  <option value="aquisicao">Aquisição de Bens</option>
                </>
              )}
            </select>
          </div>

          {/* Title */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Título do Acontecimento / Obra
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Torneio de Beach Tennis / Modernização da Iluminação"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Data
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Horário
              </label>
              <input
                type="text"
                placeholder="Ex: 09:00 às 17:00"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>
          </div>

          {/* Location & Status */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Localização
              </label>
              <input
                type="text"
                placeholder="Ex: Quadras / Alameda Central"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              >
                <option value="agendado">Agendado</option>
                <option value="em_andamento">Em Andamento</option>
                <option value="concluido">Concluído</option>
              </select>
            </div>
          </div>

          {/* Organizer */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Responsável / Comissão Organizadora
            </label>
            <input
              type="text"
              placeholder="Ex: Diretoria de Obras / Síndico Geral"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Descrição & Informações aos Moradores
            </label>
            <textarea
              rows={3}
              required
              placeholder="Descreva detalhes, orientações para as famílias ou impacto no trânsito interno..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Buttons: Save & Delete */}
          <div className="pt-2 flex items-center gap-2">
            {isEditing && onDeleteEvent && (
              <button
                type="button"
                onClick={handleDelete}
                className="py-3 px-4 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Excluir</span>
              </button>
            )}

            <button
              type="submit"
              className={`flex-1 py-3 px-4 rounded-xl text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                type === 'evento'
                  ? 'bg-[#00B050] hover:bg-[#009644]'
                  : 'bg-[#0084D1] hover:bg-[#006cae]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isEditing ? 'Salvar Alterações' : 'Publicar no Calendário'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
