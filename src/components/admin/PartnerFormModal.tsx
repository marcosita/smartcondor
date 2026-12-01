'use client';

import React, { useState, useEffect } from 'react';
import { AdvantagePartner, FolderCategory } from '@/types/tenant';
import {
  X,
  Store,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  Tag,
  Phone,
  MessageCircle,
  Home,
  ShieldCheck,
  MapPin,
  Globe,
  Gift
} from 'lucide-react';

interface PartnerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSavePartner: (partner: AdvantagePartner) => void;
  onDeletePartner?: (id: string) => void;
  partnerToEdit?: AdvantagePartner | null;
}

export const PartnerFormModal: React.FC<PartnerFormModalProps> = ({
  isOpen,
  onClose,
  onSavePartner,
  onDeletePartner,
  partnerToEdit,
}) => {
  const isEditing = !!partnerToEdit;

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [folderCategory, setFolderCategory] = useState<FolderCategory>('ofertas');
  const [discountBadge, setDiscountBadge] = useState('');
  const [phone, setPhone] = useState('(16) 99999-0000');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80');
  const [address, setAddress] = useState('');
  const [instagram, setInstagram] = useState('');
  const [isResident, setIsResident] = useState(false);
  const [residentLot, setResidentLot] = useState('');
  const [validUntil, setValidUntil] = useState('31/12/2026');

  useEffect(() => {
    if (partnerToEdit) {
      setName(partnerToEdit.name || '');
      setBusinessName(partnerToEdit.businessName || '');
      setFolderCategory(partnerToEdit.folderCategory || 'ofertas');
      setDiscountBadge(partnerToEdit.discountBadge || '');
      setPhone(partnerToEdit.phone || '');
      setWhatsappMessage(partnerToEdit.whatsappMessage || '');
      setDescription(partnerToEdit.description || '');
      setImageUrl(partnerToEdit.imageUrl || '');
      setAddress(partnerToEdit.address || '');
      setInstagram(partnerToEdit.instagram || '');
      setIsResident(!!partnerToEdit.isResident);
      setResidentLot(partnerToEdit.residentLot || '');
      setValidUntil(partnerToEdit.validUntil || '31/12/2026');
    } else {
      setName('');
      setBusinessName('');
      setFolderCategory('ofertas');
      setDiscountBadge('15% OFF');
      setPhone('(16) 99999-0000');
      setWhatsappMessage('Olá! Sou morador do Damha e vi o benefício no Clube de Vantagens.');
      setDescription('');
      setImageUrl('https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80');
      setAddress('');
      setInstagram('');
      setIsResident(false);
      setResidentLot('');
      setValidUntil('31/12/2026');
    }
  }, [partnerToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const partnerData: AdvantagePartner = {
      id: partnerToEdit ? partnerToEdit.id : `part-${Date.now()}`,
      tenantId: partnerToEdit ? partnerToEdit.tenantId : 'damha-1-araraquara',
      name,
      businessName: businessName || name,
      folderCategory,
      discountBadge,
      phone,
      whatsappMessage: whatsappMessage || `Olá! Sou morador do condomínio e vi a oferta de ${name} no Clube de Vantagens.`,
      description,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
      address,
      instagram,
      isResident,
      residentLot: isResident ? residentLot : undefined,
      validUntil,
      rating: partnerToEdit?.rating || 5.0,
    };

    onSavePartner(partnerData);
    onClose();
  };

  const handleDelete = () => {
    if (!partnerToEdit || !onDeletePartner) return;
    if (confirm(`Deseja realmente excluir o parceiro "${partnerToEdit.name}"?`)) {
      onDeletePartner(partnerToEdit.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F37023] text-white flex items-center justify-center font-bold shadow-xs">
              {isEditing ? <Edit3 className="w-5 h-5" /> : <Store className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 leading-tight">
                {isEditing ? 'Editar Parceiro / Anunciante' : 'Novo Parceiro do Clube de Vantagens'}
              </h3>
              <p className="text-xs text-slate-500">
                Cadastro de benefícios, comércio e profissionais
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
          {/* Folder Category Selection */}
          <div>
            <label className="text-[11px] font-black uppercase text-slate-600 tracking-wider block mb-1">
              Pasta do Clube de Vantagens
            </label>
            <select
              value={folderCategory}
              onChange={(e) => setFolderCategory(e.target.value as FolderCategory)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold text-slate-900"
            >
              <optgroup label="Pasta [ BENEFÍCIO ]">
                <option value="ofertas">Ofertas & Descontos Exclusivos</option>
                <option value="brindes">Brindes (Compre e Ganhe)</option>
                <option value="sorteios">Sorteios Mensais / Área VIP</option>
                <option value="cashback">Cashback & Fidelidade</option>
              </optgroup>
              <optgroup label="Pasta [ INDICAÇÃO ]">
                <option value="indicador_morador">Indicador Profissional Morador (Grátis)</option>
                <option value="servicos">Serviços & Fornecedores Homologados</option>
              </optgroup>
            </select>
          </div>

          {/* Name & Business Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Nome Comercial / Fantasia
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Tijuca Parrilla / BZ Seguros"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Subtítulo / Ramo de Atuação
              </label>
              <input
                type="text"
                placeholder="Ex: Gastronomia Nobre / Seguros & Benefícios"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
              />
            </div>
          </div>

          {/* Discount Badge & Validity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1">
                <Tag className="w-3 h-3 text-emerald-600" />
                Selo de Destaque / Desconto
              </label>
              <input
                type="text"
                placeholder="Ex: 15% OFF + Sobremesa / 20% OFF"
                value={discountBadge}
                onChange={(e) => setDiscountBadge(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-extrabold text-emerald-700"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Válido Até
              </label>
              <input
                type="text"
                placeholder="Ex: 31/12/2026"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>
          </div>

          {/* Resident Checkbox & Lot */}
          <div className="p-3 bg-purple-50/70 border border-purple-200/80 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-purple-900 flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isResident}
                  onChange={(e) => setIsResident(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer"
                />
                <span>É Morador do Condomínio (Selo Verificado)</span>
              </label>
              <span className="text-[9.5px] bg-purple-200 text-purple-800 font-bold px-2 py-0.5 rounded-full">
                Anúncio Grátis
              </span>
            </div>

            {isResident && (
              <div>
                <label className="text-[10.5px] font-bold text-purple-800 block mb-1">
                  Localização / Lote no Condomínio
                </label>
                <input
                  type="text"
                  placeholder="Ex: Alameda das Acácias, Lote 142"
                  value={residentLot}
                  onChange={(e) => setResidentLot(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-hidden text-slate-900 font-medium"
                />
              </div>
            )}
          </div>

          {/* Phone & WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-400" />
                Telefone / WhatsApp Comercial
              </label>
              <input
                type="text"
                required
                placeholder="(16) 99777-1444"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1">
                <Globe className="w-3 h-3 text-pink-500" />
                Instagram (Opcional)
              </label>
              <input
                type="text"
                placeholder="@nomedaempresa"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>
          </div>

          {/* WhatsApp Direct Message */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1">
              <MessageCircle className="w-3 h-3 text-emerald-600" />
              Mensagem Pré-configurada ao Clicar no WhatsApp
            </label>
            <input
              type="text"
              placeholder="Ex: Olá! Sou morador do Damha 1 e vi o benefício no aplicativo..."
              value={whatsappMessage}
              onChange={(e) => setWhatsappMessage(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              Endereço Físico em Araraquara (Opcional)
            </label>
            <input
              type="text"
              placeholder="Ex: Av. Bento de Abreu, 1420 - Fonte Luminosa"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              URL da Foto / Logotipo
            </label>
            <input
              type="text"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium truncate"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Descrição da Oferta / Benefício aos Moradores
            </label>
            <textarea
              rows={3}
              required
              placeholder="Descreva as condições da promoção, como obter o desconto ou os diferenciais do atendimento..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-2">
            {isEditing && onDeletePartner && (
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
              className="flex-1 py-3 px-4 rounded-xl bg-[#F37023] hover:bg-[#d95d13] text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isEditing ? 'Salvar Alterações' : 'Cadastrar Parceiro'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
