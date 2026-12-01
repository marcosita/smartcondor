'use client';

import React from 'react';
import { BoardMember } from '@/types/tenant';
import { useTenant } from '../common/ThemeProvider';
import { ShieldCheck, X, Phone, Mail } from 'lucide-react';

interface BoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  board: BoardMember[];
}

export const BoardModal: React.FC<BoardModalProps> = ({ isOpen, onClose, board }) => {
  const { tenant } = useTenant();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#002D5A] to-[#004B8D] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-200 block">
                {tenant.name}
              </span>
              <h3 className="font-black text-sm uppercase tracking-wide text-white">
                Diretoria & Conselho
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

        {/* Body */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          <p className="text-[11px] text-slate-500 font-medium px-1">
            Gestão & Representação Legal — {tenant.associationName}
          </p>

          {board.map((member) => {
            const isEmail = member.contact?.includes('@');
            return (
              <div
                key={member.id}
                className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-black text-[#002D5A] text-sm shrink-0">
                    {member.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-xs text-slate-900 leading-tight truncate">
                      {member.name}
                    </div>
                    <div className="text-[10px] font-semibold text-blue-700 mt-0.5">
                      {member.roleTitle}
                    </div>
                  </div>
                </div>

                {member.contact && (
                  <a
                    href={
                      isEmail
                        ? `mailto:${member.contact}`
                        : `tel:${member.contact.replace(/\D/g, '')}`
                    }
                    className="text-[10px] font-bold text-slate-600 hover:text-blue-700 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 flex items-center gap-1 shrink-0"
                  >
                    {isEmail ? (
                      <Mail className="w-3 h-3 text-blue-600" />
                    ) : (
                      <Phone className="w-3 h-3 text-emerald-600" />
                    )}
                    <span>{member.contact}</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-2 bg-[#002D5A] hover:bg-[#004B8D] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

