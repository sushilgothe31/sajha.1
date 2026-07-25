import React, { useState } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Code2, 
  Layers, 
  Building2, 
  CheckCircle2, 
  Coins, 
  Users, 
  Copy, 
  Check,
  ExternalLink,
  ChevronRight,
  Globe,
  Landmark,
  TrendingUp,
  Camera,
  Lock,
  HelpCircle,
  Shield
} from 'lucide-react';

export const ReadmeViewerModal: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullReadmeMarkdown = `# Sajha (साझा) — Bridging Nepal's Local Budgets to Blockchain-Verified Accountability

> **"Turning unverified ward promises into tamper-evident on-chain milestones."**

---

## About Sajha (साझा)

**Sajha** is a civic transparency platform that connects Local Government budget allocations across Nepal directly to Solana smart contracts. Ward-level construction and development work is verified through IPFS-anchored geotagged photo proof — before public funds are released.

---

## The Problem

Nepal's federal government approved a total national budget of **NPR 1.964 trillion for fiscal year 2025/26** (a 5.6% increase over the previous year), with **NPR 407 billion earmarked specifically for capital expenditure** — the infrastructure, roads, water systems, and public works that flow down to municipal and ward levels. 

Yet a persistent gap exists between funds allocated on paper in Singha Durbar and work actually completed on the ground in wards across the country. Citizens have historically had no direct way to confirm that a budgeted school renovation, road repair, or drainage project was genuinely finished — or finished to spec — before the next tranche of funding was disbursed.

---

## How Sajha Works

1. **Budget Ingestion** — Local Government budgets (drawn from federal transfers, provincial allocations, and local revenue) are logged on-chain as milestone-based smart contracts, each tied to a specific public work.
2. **Escrowed Release** — Funds sit in a Solana smart contract rather than being disbursed in a lump sum, released only when verification conditions are met.
3. **Citizen Verification** — Local residents photograph completed work using the Sajha app. Photos are geotagged and pinned to IPFS, creating a tamper-resistant, timestamped, location-verified record.
4. **Consensus-based Release** — Once enough independent citizen verifications confirm the work matches the contract milestone, the smart contract automatically releases the next tranche to the contractor or ward office.
5. **Public Audit Trail** — Every budget line, geotagged photo, and disbursement is publicly queryable — by journalists, watchdog groups, or any citizen — creating a permanent, falsification-resistant record of how public money was spent.

---

## Why It Matters

With trillions of rupees moving through Nepal's federal, provincial, and Local Government budget layers each year, even a small percentage of leakage or delay at the ward level represents real harm to communities waiting on schools, roads, and water infrastructure. 

Sajha doesn't attempt to audit the national budget itself — it targets the **last, most locally visible mile**: *did the ward actually get what it was promised, and can the people who live there prove it?*

By putting verification in the hands of citizens rather than intermediaries, and anchoring proof immutably on Solana and IPFS, Sajha turns budget transparency from a bureaucratic promise into a cryptographically verifiable fact.

---

## Technical Stack & Program ID

- **Solana Devnet Program ID**: \`Sajha11111111111111111111111111111111111111\`
- **Anchor Framework**: Custom Anchor program with Program Derived Addresses (\`ward\`, \`project\`, \`milestone\`, \`attestation\`, \`attestor_badge\`).
- **Token-2022 Extensions**: Implements Non-Transferable (Soulbound) Citizen Badges to prevent Sybil voting manipulation.
- **Decentralized Storage**: Geotagged photo proof pinned to IPFS & Arweave.

*Built with ❤️ for Solana Civic Innovation in Nepal & South Asia.*
`;

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(fullReadmeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Sajha (साझा) About & Architecture
            </span>
            <span className="text-xs font-mono text-slate-400">Solana Devnet Civic Program</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Bridging Nepal's Local Budgets to Blockchain-Verified Accountability
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
            Verifiable ward-level construction and development work backed by IPFS geotagged photo proof and Solana smart contract escrows.
          </p>
        </div>

        <button
          onClick={handleCopyReadme}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-600/30 transition-all flex items-center gap-2.5 shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Full Readme' : 'Copy README.md'}</span>
        </button>
      </div>

      {/* Key Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>National FY 2025/26</span>
            <Landmark className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-black text-white">NPR 1.964 Trillion</div>
          <p className="text-[11px] text-slate-400">Approved national budget allocation</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Capital Expenditure</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-xl font-black text-teal-300">NPR 407 Billion</div>
          <p className="text-[11px] text-slate-400">Targeted for infrastructure & works</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Civic Verification</span>
            <Camera className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-black text-purple-300">Geotagged IPFS</div>
          <p className="text-[11px] text-slate-400">Location & timestamp anchored</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Solana Escrow</span>
            <Lock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-black text-amber-300">Smart Release</div>
          <p className="text-[11px] text-slate-400">Disbursed on citizen consensus</p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols): Story & Mechanics */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* About & Problem Section */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-black text-white flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <Building2 className="w-5 h-5 text-emerald-400" />
              <span>The Problem in Local Civic Expenditure</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Nepal's federal government approved a total national budget of <strong>NPR 1.964 trillion for fiscal year 2025/26</strong>, a 5.6% increase over the previous year, with <strong>NPR 407 billion earmarked specifically for capital expenditure</strong> — the infrastructure, roads, water systems, and public works that flow down to municipal and ward levels.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Yet a persistent gap exists between funds allocated on paper in Singha Durbar and work actually completed on the ground in wards across the country. Citizens have historically had no direct way to confirm that a budgeted school renovation, road repair, or drainage project was genuinely finished — or finished to spec — before the next tranche of funding was disbursed.
            </p>
          </div>

          {/* How Sajha Works Step-by-Step */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-black text-white flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <Layers className="w-5 h-5 text-teal-400" />
              <span>How Sajha Operates</span>
            </h2>

            <div className="space-y-4">
              {[
                {
                  step: '1. Budget Ingestion',
                  desc: 'Local Government budgets (drawn from federal transfers, provincial allocations, and local revenue) are logged on-chain as milestone-based smart contracts, each tied to a specific public work.',
                  badge: 'On-Chain Ledger'
                },
                {
                  step: '2. Escrowed Release',
                  desc: 'Funds sit in a Solana smart contract program address rather than being disbursed in a lump sum, released only when verification conditions are met.',
                  badge: 'Smart Contract Escrow'
                },
                {
                  step: '3. Citizen Verification',
                  desc: 'Local residents photograph completed work using the Sajha app. Photos are geotagged and pinned to IPFS, creating a tamper-resistant, timestamped, location-verified record.',
                  badge: 'IPFS + GPS Proof'
                },
                {
                  step: '4. Consensus-Based Release',
                  desc: 'Once enough independent citizen verifications confirm the work matches the contract milestone, the smart contract automatically releases the next tranche to the contractor or ward office.',
                  badge: 'N-of-M Consensus'
                },
                {
                  step: '5. Public Audit Trail',
                  desc: 'Every budget line, geotagged photo, and disbursement is publicly queryable — by journalists, watchdog groups, or any citizen — creating a permanent, falsification-resistant record of how public money was spent.',
                  badge: 'Zero-Wallet Audit'
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300">{item.step}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why It Matters */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-black text-white flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Why It Matters</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              With trillions of rupees moving through Nepal's federal, provincial, and Local Government budget layers each year, even a small percentage of leakage or delay at the ward level represents real harm to communities waiting on schools, roads, and water infrastructure.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sajha doesn't attempt to audit the national budget itself — it targets the <strong>last, most locally visible mile</strong>: <em>did the ward actually get what it was promised, and can the people who live there prove it?</em>
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold text-emerald-300">
              By putting verification in the hands of citizens rather than intermediaries, and anchoring proof immutably on Solana and IPFS, Sajha turns budget transparency from a bureaucratic promise into a cryptographically verifiable fact.
            </p>
          </div>

        </div>

        {/* Right Column (4 cols): Technical Architecture & Scope */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Solana Technical Stack Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Solana Anchor Stack</span>
            </h3>

            <div className="space-y-3 text-xs font-mono">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">PROGRAM ID</div>
                <div className="text-emerald-300 font-bold truncate">Sajha11111111111111111111111111111111111111</div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-slate-400 text-[10px]">TOKEN EXTENSION MINT</div>
                <div className="text-amber-300 font-bold truncate">BadgeExt11111111111111111111111111111111111</div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 text-[10px]">ANCHOR PDAS</div>
                <div className="text-slate-300 text-[11px]">• WardAccount: ["ward", ward_id]</div>
                <div className="text-slate-300 text-[11px]">• ProjectPDA: ["project", ward, id]</div>
                <div className="text-slate-300 text-[11px]">• MilestonePDA: ["milestone", proj, idx]</div>
                <div className="text-slate-300 text-[11px]">• AttestationPDA: ["attest", m_pda, user]</div>
              </div>
            </div>
          </div>

          {/* Scope & Context Note */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>Accuracy & Scope Note</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The federal FY 2025/26 budget figures (NPR 1.964T total / NPR 407B capital) serve as national macroeconomic context.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sajha's operational scope focuses specifically on municipal and ward-level budgets across Local Governments.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
