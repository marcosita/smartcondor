'use client';

import React, { useState, useEffect } from 'react';
import {
  AdvantagePartner,
  AdvantageSubcategory,
  FolderCategory,
  PartnerContactOption,
} from '@/types/tenant';
import {
  X,
  Store,
  Edit3,
  Trash2,
  CheckCircle2,
  Tag,
  Phone,
  MessageCircle,
  Globe,
  Mail,
  FileText,
  MapPin,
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
  const [subcategory, setSubcategory] = useState<AdvantageSubcategory>('desconto');
  const [discountBadge, setDiscountBadge] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80'
  );
  const [address, setAddress] = useState('');
  const [instagram, setInstagram] = useState('');
  const [isResident, setIsResident] = useState(false);
  const [residentLot, setResidentLot] = useState('');
  const [validUntil, setValidUntil] = useState('31/12/2026');

  // Flexible contact channels (WhatsApp is optional)
  const [useWhatsapp, setUseWhatsapp] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState('(16) 99999-0000');
  const [whatsappMessage, setWhatsappMessage] = useState('');

  const [usePhone, setUsePhone] = useState(false);
  const [phone, setPhone] = useState('');

  const [useEmail, setUseEmail] = useState(false);
  const [email, setEmail] = useState('');

  const [useMenuLink, setUseMenuLink] = useState(false);
  const [menuLabel, setMenuLabel] = useState('Ver Cardápio / Site');
  const [menuUrl, setMenuUrl] = useState('');

  const [useFlyer, setUseFlyer] = useState(false);
  const [flyerLabel, setFlyerLabel] = useState('Jornal de Ofertas / Folheto');
  const [flyerUrl, setFlyerUrl] = useState('');

  useEffect(() => {
    if (partnerToEdit) {
      setName(partnerToEdit.name || '');
      setBusinessName(partnerToEdit.businessName || '');
      setFolderCategory(partnerToEdit.folderCategory || 'ofertas');
      setSubcategory(partnerToEdit.subcategory || 'desconto');
      setDiscountBadge(partnerToEdit.discountBadge || '');
      setDescription(partnerToEdit.description || '');
      setImageUrl(partnerToEdit.imageUrl || '');
      setAddress(partnerToEdit.address || '');
      setInstagram(partnerToEdit.instagram || '');
      setIsResident(!!partnerToEdit.isResident);
      setResidentLot(partnerToEdit.residentLot || '');
      setValidUntil(partnerToEdit.validUntil || '31/12/2026');
      setWhatsappMessage(partnerToEdit.whatsappMessage || '');

      const opts = partnerToEdit.contactOptions || [];
      const wa = opts.find((o) => o.type === 'whatsapp');
      const ph = opts.find((o) => o.type === 'phone');
      const em = opts.find((o) => o.type === 'email');
      const ml = opts.find((o) => o.type === 'menu_link');
      const fl = opts.find((o) => o.type === 'flyer_file');

      setUseWhatsapp(opts.length === 0 ? !!partnerToEdit.phone : !!wa);
      setWhatsappNumber(wa?.value || partnerToEdit.phone || '');

      setUsePhone(!!ph);
      setPhone(ph?.value || partnerToEdit.phone || '');

      setUseEmail(!!em);
      setEmail(em?.value || partnerToEdit.email || '');

      setUseMenuLink(!!ml);
      setMenuLabel(ml?.label || 'Ver Cardápio / Site');
      setMenuUrl(ml?.value || partnerToEdit.website || '');

      setUseFlyer(!!fl);
      setFlyerLabel(fl?.label || 'Jornal de Ofertas / Folheto');
      setFlyerUrl(fl?.value || '');
    } else {
      setName('');
      setBusinessName('');
      setFolderCategory('ofertas');
      setSubcategory('desconto');
      setDiscountBadge('15% OFF');
      setDescription('');
      setImageUrl(
        'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80'
      );
      setAddress('');
      setInstagram('');
      setIsResident(false);
      setResidentLot('');
      setValidUntil('31/12/2026');
      setUseWhatsapp(true);
      setWhatsappNumber('(16) 99999-0000');
      setWhatsappMessage('Olá! Sou morador do condomínio e vi o benefício no Clube de Vantagens.');
      setUsePhone(false);
      setPhone('');
      setUseEmail(false);
      setEmail('');
      setUseMenuLink(false);
      setMenuLabel('Ver Cardápio / Site');
      setMenuUrl('');
      setUseFlyer(false);
      setFlyerLabel('Jornal de Ofertas / Folheto');
      setFlyerUrl('');
    }
  }, [partnerToEdit, isOpen]);

  if (!isOpen) return null;

  const handleCategorySelect = (value: string) => {
    switch (value) {
      case 'desconto':
        setFolderCategory('ofertas');
        setSubcategory('desconto');
        break;
      case 'brinde':
        setFolderCategory('brindes');
        setSubcategory('brinde');
        break;
      case 'home_service':
        setFolderCategory('ofertas');
        setSubcategory('home_service');
        break;
      case 'sorteio':
        setFolderCategory('sorteios');
        setSubcategory('sorteio');
        break;
      case 'cashback':
        setFolderCategory('cashback');
        setSubcategory('cashback');
        break;
      case 'fidelidade':
        setFolderCategory('cashback');
        setSubcategory('fidelidade');
        break;
      case 'empresa':
        setFolderCategory('servicos');
        setSubcategory('empresa');
        break;
      case 'profissional':
        setFolderCategory('indicador_morador');
        setSubcategory('profissional');
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const contactOptions: PartnerContactOption[] = [];
    if (useWhatsapp && whatsappNumber.trim()) {
      contactOptions.push({
        type: 'whatsapp',
        label: 'WhatsApp',
        value: whatsappNumber.trim(),
      });
    }
    if (usePhone && phone.trim()) {
      contactOptions.push({
        type: 'phone',
        label: 'Telefone',
        value: phone.trim(),
      });
    }
    if (useEmail && email.trim()) {
      contactOptions.push({
        type: 'email',
        label: 'E-mail',
        value: email.trim(),
      });
    }
    if (useMenuLink && menuUrl.trim()) {
      contactOptions.push({
        type: 'menu_link',
        label: menuLabel.trim() || 'Cardápio / Site',
        value: menuUrl.trim(),
      });
    }
    if (useFlyer && flyerUrl.trim()) {
      contactOptions.push({
        type: 'flyer_file',
        label: flyerLabel.trim() || 'Ver Folheto',
        value: flyerUrl.trim(),
        mimeType: flyerUrl.toLowerCase().includes('.pdf') ? 'application/pdf' : 'image/jpeg',
      });
    }

    const partnerData: AdvantagePartner = {
      id: partnerToEdit ? partnerToEdit.id : `part-${Date.now()}`,
      tenantId: partnerToEdit ? partnerToEdit.tenantId : 'damha-1-araraquara',
      name,
      businessName: businessName || name,
      folderCategory,
      mainCategory:
        folderCategory === 'indicador_morador' || folderCategory === 'servicos'
          ? 'indicacao'
          : 'beneficio',
      subcategory,
      discountBadge,
      phone: phone.trim() || whatsappNumber.trim(),
      email: email.trim() || undefined,
      whatsappMessage:
        whatsappMessage ||
        `Olá! Sou morador do condomínio e vi a oferta de ${name} no Clube de Vantagens.`,
      contactOptions,
      description,
      imageUrl:
        imageUrl ||
        'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
      address,
      instagram,
      website: menuUrl.trim() || undefined,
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
                Benefícios, indicações e canais de contato escolhidos pelo anunciante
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
          {/* Category Selection */}
          <div>
            <label className="text-[11px] font-black uppercase text-slate-600 tracking-wider block mb-1">
              Pasta & Subcategoria no Clube
            </label>
            <select
              value={subcategory}
              onChange={(e) => handleCategorySelect(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-bold text-slate-900"
            >
              <optgroup label="Pasta [ BENEFÍCIO ]">
                <option value="desconto">Desconto</option>
                <option value="brinde">Brinde</option>
                <option value="home_service">Atendimento Home</option>
                <option value="sorteio">Sorteio</option>
                <option value="cashback">Cashback</option>
                <option value="fidelidade">Fidelidade</option>
              </optgroup>
              <optgroup label="Pasta [ INDICAÇÃO ]">
                <option value="empresa">Empresa</option>
                <option value="profissional">Profissional</option>
              </optgroup>
            </select>
          </div>

          {/* Name & Business Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Nome Comercial / Profissional
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Tijuca Parrilla / Dra. Camila"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                Subtítulo / Segmento
              </label>
              <input
                type="text"
                placeholder="Ex: Gastronomia Nobre / Odontologia"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium text-slate-900"
              />
            </div>
          </div>

          {/* Discount Badge & Validity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Tag className="w-3 h-3 text-emerald-600" />
                <span>Selo de Destaque / Desconto</span>
              </label>
              <input
                type="text"
                placeholder="Ex: 15% OFF / 20% OFF"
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
            <label className="text-xs font-black text-purple-900 flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isResident}
                onChange={(e) => setIsResident(e.target.checked)}
                className="rounded text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer"
              />
              <span>É Morador do Condomínio (Selo Verificado)</span>
            </label>

            {isResident && (
              <input
                type="text"
                placeholder="Ex: Alameda das Acácias, Lote 142"
                value={residentLot}
                onChange={(e) => setResidentLot(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-hidden text-slate-900 font-medium"
              />
            )}
          </div>

          {/* Flexible Contact Channels */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
            <p className="text-[11px] font-black uppercase text-slate-700">
              Canais de Contato no Card (Escolha livre)
            </p>

            {/* WhatsApp */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useWhatsapp}
                  onChange={(e) => setUseWhatsapp(e.target.checked)}
                  className="rounded text-emerald-600 w-4 h-4"
                />
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp (Opcional)</span>
              </label>
              {useWhatsapp && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-6">
                  <input
                    type="text"
                    placeholder="(16) 99999-0000"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Mensagem automática..."
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usePhone}
                  onChange={(e) => setUsePhone(e.target.checked)}
                  className="rounded text-sky-600 w-4 h-4"
                />
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Telefone Fixo / Celular</span>
              </label>
              {usePhone && (
                <div className="pl-6">
                  <input
                    type="text"
                    placeholder="(16) 3333-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useEmail}
                  onChange={(e) => setUseEmail(e.target.checked)}
                  className="rounded text-indigo-600 w-4 h-4"
                />
                <Mail className="w-3.5 h-3.5 text-indigo-600" />
                <span>E-mail</span>
              </label>
              {useEmail && (
                <div className="pl-6">
                  <input
                    type="email"
                    placeholder="contato@empresa.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Menu / App / Site Link */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useMenuLink}
                  onChange={(e) => setUseMenuLink(e.target.checked)}
                  className="rounded text-blue-600 w-4 h-4"
                />
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>Link (Cardápio, App de Cardápio ou Site)</span>
              </label>
              {useMenuLink && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-6">
                  <input
                    type="text"
                    placeholder="Rótulo (ex: Ver Cardápio)"
                    value={menuLabel}
                    onChange={(e) => setMenuLabel(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="url"
                    placeholder="https://..."
                    value={menuUrl}
                    onChange={(e) => setMenuUrl(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Flyer / PDF / JPG */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useFlyer}
                  onChange={(e) => setUseFlyer(e.target.checked)}
                  className="rounded text-amber-600 w-4 h-4"
                />
                <FileText className="w-3.5 h-3.5 text-amber-600" />
                <span>Folheto / Jornal de Ofertas (PDF ou JPG)</span>
              </label>
              {useFlyer && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-6">
                  <input
                    type="text"
                    placeholder="Rótulo (ex: Jornal de Ofertas)"
                    value={flyerLabel}
                    onChange={(e) => setFlyerLabel(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="URL do PDF ou Imagem JPG"
                    value={flyerUrl}
                    onChange={(e) => setFlyerUrl(e.target.value)}
                    className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Address & Image URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>Endereço (Opcional)</span>
              </label>
              <input
                type="text"
                placeholder="Ex: Av. Bento de Abreu, 1420"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                URL da Foto / Logotipo
              </label>
              <input
                type="text"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-slate-800 font-medium truncate"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">
              Descrição da Oferta / Serviço
            </label>
            <textarea
              rows={3}
              required
              placeholder="Descreva as condições da promoção ou os diferenciais do atendimento..."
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
