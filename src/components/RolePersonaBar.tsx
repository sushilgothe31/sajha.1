import React from 'react';
import { UserRole } from '../types';
import { User, ShieldCheck, Building2, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

interface RolePersonaBarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const RolePersonaBar: React.FC<RolePersonaBarProps> = ({
  currentRole,
  onRoleChange,
}) => {
  const roles: {
    id: UserRole;
    label: string;
    icon: React.ElementType;
    description: string;
    activeBadge: string;
    color: string;
  }[] = [
    {
      id: 'CITIZEN',
      label: 'Public Resident',
      icon: User,
      description: 'Explore municipal projects, view budgets & transparent allocations',
      activeBadge: 'Read & Monitor',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'WARD_OFFICIAL',
      label: 'Ward Official',
      icon: Building2,
      description: 'Post project line items & submit GPS-tagged photo proofs',
      activeBadge: 'Post & Upload',
      color: 'from-sky-500 to-blue-600',
    },
    {
      id: 'VERIFIED_ATTESTOR',
      label: 'Verified Attestor',
      icon: ShieldCheck,
      description: 'Attest photo proofs & trigger escrow milestone fund releases',
      activeBadge: 'Vote & Release',
      color: 'from-amber-500 to-orange-600',
    },
    {
      id: 'SOLANA_AUDITOR',
      label: 'Solana Auditor',
      icon: Terminal,
      description: 'Inspect raw on-chain state, program PDAs & cryptographic signatures',
      activeBadge: 'Audit Ledger',
      color: 'from-purple-500 to-indigo-600',
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Interactive User Mode Switcher
            </span>
            <span className="text-[11px] text-slate-400 block sm:inline sm:ml-2">
              (Switch persona anytime to test permissions & actions)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full w-fit">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Active Persona: <strong className="text-white uppercase">{currentRole.replace('_', ' ')}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = currentRole === r.id;

          return (
            <button
              key={r.id}
              onClick={() => onRoleChange(r.id)}
              className={`p-3 rounded-xl text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'bg-slate-950 border-emerald-500/80 ring-2 ring-emerald-500/30 shadow-lg'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg text-white bg-gradient-to-tr ${r.color} shadow-sm`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black text-white">{r.label}</span>
                  </div>
                  {isActive && (
                    <span className="text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-bold">
                      ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                  {r.description}
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px]">
                <span className="text-slate-500 font-mono">Ability:</span>
                <span className={`font-semibold ${isActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {r.activeBadge}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
