'use client';

import React, { useState, useEffect } from 'react';
import { BeforeAfterItem } from '@/types/tenant';
import { X, ImagePlus, Plus, DollarSign, Building, Edit3, Trash2, CheckCircle2 } from 'lucide-react';

interface BeforeAfterFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveBeforeAfter?: (item: BeforeAfterItem) => void;
  onAddBeforeAfter?: (item: BeforeAfterItem) => void;
  onDeleteBeforeAfter?: (id: string) => void;
  itemToEdit?: BeforeAfterItem | null;
}

export const BeforeAfterFormModal: React.FC<BeforeAfterFormModalProps> = ({
  isOpen,
  onClose,
  onSaveBeforeAfter,
  onAddBeforeAfter,
  onDeleteBeforeAfter,
  itemToEdit,
}) => {
  const isEditing = !!itemToEdit;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Áreas de Lazer');
  const [description, setDescription] = useState('');
  const [beforeImageUrl, setBeforeImageUrl] = useState('https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80');
  const [afterImageUrl, setAfterImageUrl] = useState('https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=800&q=80');
  const [investmentValue, setInvestmentValue] = useState(48500);
  const [supplierName, setSupplierName] = useState('Paulista Engenharia & Reformas');
  const [durationDays, setDurationDays] = useState(14);
  const [completionDate, setCompletionDate] = useState('Novembro de 2026');

  useEffect(() => {
    if (itemToEdit) {
      setTitle(itemToEdit.title || '');
      setCategory(itemToEdit.category || 'Áreas de Lazer');
      setDescription(itemToEdit.description || '');
      setBeforeImageUrl(itemToEdit.beforeImageUrl || '');
      setAfterImageUrl(itemToEdit.afterImageUrl || '');
      setInvestmentValue(itemToEdit.investmentValue || 0);
      setSupplierName(itemToEdit.supplierName || '');
      setDurationDays(itemToEdit.durationDays || 10);
      setCompletionDate(itemToEdit.completionDate || 'Novembro de 2026');
    } else {
      setTitle('');
      setCategory('Áreas de Lazer');
      setDescription('');
      setBeforeImageUrl('https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80');
      setAfterImageUrl('https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=800&q=80');
      setInvestmentValue(48500);
      setSupplierName('Paulista Engenharia & Reformas');
      setDurationDays(14);
      setCompletionDate('Novembro de 2026');
    }
  }, [itemToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const itemData: BeforeAfterItem = {
      id: itemToEdit ? itemToEdit.id : `ba-${Date.now()}`,
      tenantId: itemToEdit ? itemToEdit.tenantId : 'damha-1-araraquara',
      title,
      category,
      description,
      beforeImageUrl,
      afterImageUrl,
      completionDate,
      investmentValue: Number(investmentValue),
      supplierName,
      durationDays: Number(durationDays),
      benefitsList: itemToEdit?.benefitsList || [
        'Melhoria estética e valorização patrimonial',
        'Execução auditada com garantia homologada',
        'Aprovado pelo conselho e diretoria',
      ],
    };

    if (onSaveBeforeAfter) onSaveBeforeAfter(itemData);
    if (onAddBeforeAfter) onAddBeforeAfter(itemData);
    onClose();
  };

  const handleDelete = () => {
    if (!itemToEdit || !onDeleteBeforeAfter) return;
    if (confirm(`Deseja realmente excluir a obra "${itemToEdit.title}"?`)) {
      onDeleteBeforeAfter(itemToEdit.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
              {isEditing ? <Edit3 className="w-5 h-5" /> : <ImagePlus className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 leading-tight">
                {isEditing ? 'Editar Obra / Benfeitoria' : 'Nova Obra (Antes & Depois)'}
              </h3>
              <p className="text-xs text-slate-500">
                Central de Prestação de Contas Visual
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
          {/* Title */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Título da Benfeitoria / Obra
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Revitalização do Playground & Piso Emborrachado"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
            />
          </div>

          {/* Category & Date */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Setor / Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-800"
              >
                <option value="Áreas de Lazer">Áreas de Lazer</option>
                <option value="Infraestrutura & Obras">Infraestrutura & Obras</option>
                <option value="Portaria & Segurança">Portaria & Segurança</option>
                <option value="Vias Internas & Asfalto">Vias Internas & Asfalto</option>
                <option value="Aquisições de Bens">Aquisições de Bens</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Data de Conclusão
              </label>
              <input
                type="text"
                placeholder="Ex: 28/10/2026"
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>
          </div>

          {/* Investment & Duration */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Valor do Investimento (R$)
              </label>
              <input
                type="number"
                required
                value={investmentValue}
                onChange={(e) => setInvestmentValue(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold text-emerald-700"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Prazo de Execução (Dias)
              </label>
              <input
                type="number"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>
          </div>

          {/* Supplier Name */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Empresa / Fornecedor Homologado
            </label>
            <input
              type="text"
              required
              placeholder="Ex: PlayTech Pisos & Brinquedos Ltda"
              value={supplierName}
              onChange={(e) => setSupplierName(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Before & After Image URLs */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                URL Foto ANTES
              </label>
              <input
                type="text"
                value={beforeImageUrl}
                onChange={(e) => setBeforeImageUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 truncate"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                URL Foto DEPOIS
              </label>
              <input
                type="text"
                value={afterImageUrl}
                onChange={(e) => setAfterImageUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 truncate"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Descrição Detalhada & Relatório da Obra
            </label>
            <textarea
              rows={3}
              required
              placeholder="Detalhes sobre a necessidade da obra, economia gerada e conformidade técnica..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-2">
            {isEditing && onDeleteBeforeAfter && (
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
              className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isEditing ? 'Salvar Alterações' : 'Cadastrar na Central'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
