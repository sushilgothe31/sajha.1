import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  Layers, 
  Search, 
  ShieldCheck, 
  Cpu, 
  Key, 
  CheckCircle2, 
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { SAJHA_PROGRAM_ID, ANCHOR_IDL_SNIPPET, deriveProjectPDA, deriveMilestonePDA, deriveAttestationPDA } from '../lib/solanaSim';
import { SolanaLogEntry } from '../types';
import { PublicKey } from '@solana/web3.js';

interface SolanaInspectorProps {
  logs: SolanaLogEntry[];
}

export const SolanaInspector: React.FC<SolanaInspectorProps> = ({ logs }) => {
  const [activeTab, setActiveTab] = useState<'IDL' | 'PDA_CALC' | 'TOKEN_EXT' | 'LEDGER' | 'TRUST_MATRIX'>('TRUST_MATRIX');
  const [wardIdInput, setWardIdInput] = useState('ward-ktm-04');
  const [projIdInput, setProjIdInput] = useState('proj-ktm-01');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Compute test PDA
  let computedProjectPda = '';
  let computedBump = 0;
  try {
    const [pda, bump] = deriveProjectPDA(wardIdInput, projIdInput);
    computedProjectPda = pda.toBase58();
    computedBump = bump;
  } catch {
    computedProjectPda = 'Invalid inputs';
  }

  const handleCopy = (txt: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedText(txt);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Solana Devnet / Localnet Anchor Program
              </span>
              <span className="text-xs font-mono text-slate-400">Anchor v0.30</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Solana Architecture & Program Inspector</h2>
            <p className="text-xs text-slate-400">
              Program ID: <span className="font-mono text-emerald-300">{SAJHA_PROGRAM_ID.toBase58()}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              id="inspector-tab-trust"
              onClick={() => setActiveTab('TRUST_MATRIX')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'TRUST_MATRIX' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Trust & Architecture Matrix</span>
            </button>
            <button
              id="inspector-tab-idl"
              onClick={() => setActiveTab('IDL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'IDL' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Anchor IDL
            </button>
            <button
              id="inspector-tab-pda"
              onClick={() => setActiveTab('PDA_CALC')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'PDA_CALC' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              PDA Derivation
            </button>
            <button
              id="inspector-tab-tokenext"
              onClick={() => setActiveTab('TOKEN_EXT')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'TOKEN_EXT' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Token Extensions
            </button>
            <button
              id="inspector-tab-ledger"
              onClick={() => setActiveTab('LEDGER')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'LEDGER' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Logs ({logs.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab 0: Trust & Technical Architecture Matrix */}
      {activeTab === 'TRUST_MATRIX' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Core System Architecture & Trust Boundary Breakdown
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                How Sajha Connects On-Chain Guarantees to Physical Reality
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                A honest, technical representation of on-chain state machines, off-chain storage, fraud mitigations, and explicit trust boundaries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* 1. On-Chain (Solana) */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 uppercase font-mono">01. On-Chain (Solana)</span>
                  <Cpu className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="text-sm font-bold text-white">State Machine & Escrows</h4>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>Deterministic Anchor Program Derived Addresses (PDAs) for Wards, Projects, and Milestones.</li>
                  <li>Escrow vaults holding milestone funds prior to verification.</li>
                  <li>Automated tranche release upon reaching N-of-M citizen quorum.</li>
                  <li>Immutable transaction signatures and slot logs.</li>
                </ul>
              </div>

              {/* 2. Off-Chain Proof (IPFS & Arweave) */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-400 uppercase font-mono">02. Off-Chain Storage</span>
                  <Layers className="w-4 h-4 text-teal-400" />
                </div>
                <h4 className="text-sm font-bold text-white">Geotagged IPFS & Arweave</h4>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>High-res field photos pinned to IPFS content hashes (CIDs).</li>
                  <li>Embedded EXIF GPS coordinates & ISO timestamps.</li>
                  <li>Permanent Arweave metadata transaction IDs for historical archiving.</li>
                  <li>Zero gas overhead for large multimedia field proofs.</li>
                </ul>
              </div>

              {/* 3. Verification & Consensus */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-400 uppercase font-mono">03. Consensus Quorum</span>
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                </div>
                <h4 className="text-sm font-bold text-white">N-of-M Citizen Quorum</h4>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>Requires minimum threshold of verified ward resident attestations (e.g. 3 of 3).</li>
                  <li>Weighted voting based on citizen verification level and ward residency.</li>
                  <li>Real-time progress updates visible to all citizens.</li>
                  <li>Automatic dispute triggering if 2+ negative votes cast.</li>
                </ul>
              </div>

              {/* 4. Fraud Considerations Designed Early */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase font-mono">04. Early Fraud Mitigations</span>
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                </div>
                <h4 className="text-sm font-bold text-white">Sybil & Coordinate Defense</h4>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li><strong>Token-2022 Non-Transferable Badges:</strong> Prevents wallet trading or bot voting farms.</li>
                  <li><strong>Geofence Enforcement:</strong> Checks photo GPS coordinates against ward boundary polygons.</li>
                  <li><strong>Dispute Circuit Breaker:</strong> Freezes tranche disbursement if community disputes arise.</li>
                </ul>
              </div>

              {/* 5. Wallet Abstraction & Zero-Login Access */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-400 uppercase font-mono">05. Wallet Abstraction</span>
                  <Search className="w-4 h-4 text-purple-400" />
                </div>
                <h4 className="text-sm font-bold text-white">100% Zero-Login Public Portal</h4>
                <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>No wallet required for searching wards, projects, or reading full inspection trails.</li>
                  <li>Support for Phantom, Solflare, Backpack, MetaMask Snap, Trust Wallet & Nagarik ID when signing.</li>
                  <li>Gas-less read operations across all budget lines.</li>
                </ul>
              </div>

              {/* 6. Honest Trust Boundary Statement */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300 uppercase font-mono">06. Stated Honest Trust Boundary</span>
                  <Key className="w-4 h-4 text-emerald-300" />
                </div>
                <h4 className="text-sm font-bold text-white">On-Chain vs Physical Limits</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>What Blockchain Guarantees:</strong> Immutability of funds escrow, proof hashes, timestamps, signature validity, and automated non-discretionary fund release.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Physical Reality Limits:</strong> Smart contracts cannot measure concrete thickness or asphalt density directly; they enforce that verified human citizens stake their reputation to verify physical completion.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Anchor IDL Spec */}
      {activeTab === 'IDL' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Anchor Program Instructions & Accounts Specification</span>
            </h3>
            <button
              onClick={() => handleCopy(JSON.stringify(ANCHOR_IDL_SNIPPET, null, 2))}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5"
            >
              {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedText ? 'Copied IDL' : 'Copy IDL JSON'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANCHOR_IDL_SNIPPET.instructions.map((inst) => (
              <div key={inst.name} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-400">ix: {inst.name}()</span>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                    {inst.accounts.length} Accounts
                  </span>
                </div>

                <div className="text-[11px] font-mono text-slate-300 space-y-1 bg-slate-900 p-2.5 rounded-lg border border-slate-850">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Account Constraints:</div>
                  {inst.accounts.map((acc, i) => (
                    <div key={i} className="flex justify-between">
                      <span className="text-slate-300">{acc.name}</span>
                      <span className="text-slate-500">
                        {acc.isMut ? 'mut ' : ''}{acc.isSigner ? 'signer' : ''}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] font-mono text-slate-400 space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Args:</div>
                  {inst.args.map((a, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{a.name}</span>
                      <span className="text-emerald-400/80">{a.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: PDA Derivation Calculator */}
      {activeTab === 'PDA_CALC' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-emerald-400" />
              <span>Program Derived Address (PDA) Seed Calculator</span>
            </h3>
            <p className="text-xs text-slate-400">
              Verify deterministic account derivations using Solana Web3 <code className="text-emerald-300 font-mono">findProgramAddressSync</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Seed 1: Ward ID string</label>
              <input
                type="text"
                value={wardIdInput}
                onChange={(e) => setWardIdInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Seed 2: Project ID string</label>
              <input
                type="text"
                value={projIdInput}
                onChange={(e) => setProjIdInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-xs text-slate-400 font-medium">Calculated Project Account PDA:</div>
            <div className="text-sm font-mono font-bold text-emerald-400 break-all bg-slate-900 p-3 rounded-lg border border-slate-800">
              {computedProjectPda}
            </div>
            <div className="text-xs text-slate-500 font-mono">Canonical Bump Seed: {computedBump}</div>
          </div>
        </div>
      )}

      {/* Tab 3: Token Extensions Detail */}
      {activeTab === 'TOKEN_EXT' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Solana Token Extensions (Token2022) Architecture</span>
            </h3>
            <p className="text-xs text-slate-400">
              Sajha leverages native Solana Token Extensions for non-transferable soulbound attestor credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANCHOR_IDL_SNIPPET.tokenExtensions.extensions.map((ext, idx) => (
              <div key={idx} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amber-300">{ext.type}</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                    Active Extension
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{ext.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Live Ledger Log */}
      {activeTab === 'LEDGER' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Real-Time On-Chain Transaction Stream ({logs.length})</span>
            </h3>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {logs.map((log) => (
              <div key={log.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-emerald-400 font-bold uppercase">ix: {log.instruction}</span>
                  <span className="text-slate-500">Slot {log.slot} • {log.computeUnits} CUs</span>
                </div>
                <div className="text-slate-300 text-[11px]">{log.memo}</div>
                <div className="text-[10px] text-slate-500 truncate">
                  Sig: <span className="text-slate-400">{log.signature}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
