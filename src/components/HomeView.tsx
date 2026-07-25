import React, { useState } from 'react';
import { 
  Building2, 
  Map, 
  Code2, 
  FileText, 
  Wallet, 
  Fingerprint, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  UserCheck, 
  Layers, 
  Lock, 
  Landmark, 
  TrendingUp, 
  Eye, 
  Award, 
  Zap, 
  Users, 
  ExternalLink, 
  Shield, 
  Activity,
  ChevronRight,
  Database,
  MapPin,
  CheckCircle,
  HelpCircle,
  LogOut,
  Sliders,
  Scale
} from 'lucide-react';
import { Project, UserRole, WalletState, Ward } from '../types';
import { SajhaLogo } from './SajhaLogo';

interface HomeViewProps {
  wallet: WalletState;
  onConnectWallet: () => void;
  onRoleChange: (role: UserRole) => void;
  onOpenCitizenVerification: () => void;
  onOpenBhaktapurBudget: () => void;
  onOpenBackupModal?: () => void;
  onNavigate: (tab: 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README') => void;
  projects: Project[];
  wards: Ward[];
  onSelectProject: (proj: Project) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  wallet,
  onConnectWallet,
  onRoleChange,
  onOpenCitizenVerification,
  onOpenBhaktapurBudget,
  onOpenBackupModal,
  onNavigate,
  projects,
  wards,
  onSelectProject,
}) => {
  const [selectedLoginRole, setSelectedLoginRole] = useState<UserRole>(wallet.role);
  const [isLoginSuccessBanner, setIsLoginSuccessBanner] = useState(false);

  // Quick Login Action Handler
  const handlePerformLogin = (role: UserRole) => {
    setSelectedLoginRole(role);
    onRoleChange(role);
    if (!wallet.isConnected) {
      onConnectWallet();
    }
    setIsLoginSuccessBanner(true);
    setTimeout(() => setIsLoginSuccessBanner(false), 4000);
  };

  // Highlights Data
  const highlights = [
    {
      icon: Lock,
      title: 'Solana Smart Escrows',
      subtitle: 'On-Chain Budget Lock',
      description: 'Municipal funds stay locked in Solana Program Derived Addresses (PDAs) and are disbursed only after verified public milestone approval.',
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400'
    },
    {
      icon: CameraIconCustom,
      title: 'Geotagged Field Proof',
      subtitle: 'IPFS & Arweave Storage',
      description: 'Ward engineers upload field photos with verified GPS coordinates and timestamps before claiming budget release.',
      color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400'
    },
    {
      icon: UserCheck,
      title: 'Citizen Attestation',
      subtitle: 'Verified Ward Residents',
      description: 'Local residents with verified Nagarik App KYC vote on project completion to prevent ghost contractors and budget leaks.',
      color: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30 text-purple-400'
    },
    {
      icon: Landmark,
      title: 'Municipal Transparency',
      subtitle: 'KMC & Bhaktapur Budgets',
      description: 'Direct visibility into ward allocations, contractor details, NPR/SOL conversions, and live fiscal progress across Nepal.',
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400'
    }
  ];

  // Key Statistics
  const totalAllocatedNpr = projects.reduce((acc, p) => acc + p.totalBudgetNpr, 0);
  const totalMilestones = projects.reduce((acc, p) => acc + p.milestones.length, 0);
  const completedMilestones = projects.reduce((acc, p) => acc + p.milestones.filter(m => m.status === 'Verified & Paid').length, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      
      {/* Login Confirmation Toast Notification */}
      {isLoginSuccessBanner && (
        <div className="fixed top-20 right-4 z-50 max-w-sm bg-emerald-950 border border-emerald-500/60 text-emerald-200 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
          <div className="text-xs">
            <div className="font-extrabold text-white">Login Persona Active!</div>
            <div>Switched to <span className="font-mono text-emerald-300 font-bold">{wallet.role.replace('_', ' ')}</span></div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        
        {/* Subtle Decorative Background Grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 relative z-10">
          
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Nepal Civic Blockchain Technology
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700">
              Transparent & Decentralized Civic Ledger
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Hero Title & Description (7 cols on lg) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight sm:leading-none">
                Verifiable Local <br className="hidden sm:inline" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  Civic Budgeting
                </span> <br />
                & Proof-of-Delivery
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                Sajha connects local government budget allocations directly with Solana smart contracts and IPFS geotagged photo proofs. Citizens verify ward work before public funds are released.
              </p>

              {/* Quick Action Badges / Shortcut CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('EXPLORE')}
                  className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-5 py-3 rounded-xl text-sm shadow-xl shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Building2 className="w-4 h-4" />
                  <span>Explore Ward Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('MAP')}
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-slate-200 font-semibold px-4 py-3 rounded-xl text-sm border border-slate-700 transition-all cursor-pointer"
                >
                  <Map className="w-4 h-4 text-emerald-400" />
                  <span>Geo Map View</span>
                </button>

                <button
                  onClick={onOpenBhaktapurBudget}
                  className="flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold px-4 py-3 rounded-xl text-sm border border-amber-500/30 transition-all cursor-pointer"
                >
                  <Landmark className="w-4 h-4 text-amber-400" />
                  <span>Municipal Budgets</span>
                </button>
              </div>

              {/* Quick Platform Stats Ribbon */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-slate-800/80 max-w-xl">
                <div>
                  <div className="text-slate-400 text-[11px] font-medium uppercase tracking-wider">Total Budgets</div>
                  <div className="text-base sm:text-lg font-black text-white">NPR {(totalAllocatedNpr / 1000000).toFixed(1)}M</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px] font-medium uppercase tracking-wider">Wards Covered</div>
                  <div className="text-base sm:text-lg font-black text-emerald-400">{wards.length} Wards</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px] font-medium uppercase tracking-wider">Milestones</div>
                  <div className="text-base sm:text-lg font-black text-teal-300">{completedMilestones}/{totalMilestones} Verified</div>
                </div>
              </div>

            </div>

            {/* Right Interactive Portal Login Card (5 cols on lg) */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                
                {/* Decorative Top Pill */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span className="font-bold text-sm text-white">Civic Access Portal</span>
                  </div>
                  <span className={`text-[11px] font-mono font-extrabold px-2.5 py-0.5 rounded-full ${
                    wallet.isConnected 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    {wallet.isConnected ? '● Connected' : '○ Not Logged In'}
                  </span>
                </div>

                {/* Logged In Status Banner if active */}
                {wallet.isConnected && wallet.civicIdentity ? (
                  <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-3.5 mb-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={wallet.civicIdentity.avatarUrl} 
                        alt={wallet.civicIdentity.citizenName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-emerald-400 shadow-md" 
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-white truncate">{wallet.civicIdentity.citizenName}</div>
                        <div className="text-[11px] font-mono text-emerald-400 truncate">{wallet.civicIdentity.civicHandle}</div>
                        <div className="text-[10px] text-slate-400 font-medium truncate">{wallet.civicIdentity.wardName}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80 font-mono">
                      <span className="text-slate-400">Current Role:</span>
                      <span className="text-emerald-300 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {wallet.role.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Quick Persona Selector / Login Options */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                    Select Your Login Role & Access
                  </label>

                  <div className="grid grid-cols-1 gap-2">
                    {[
                      {
                        role: 'VERIFIED_ATTESTOR' as UserRole,
                        title: 'Citizen Attestor Login',
                        desc: 'Vote on geotagged milestone proofs & earn badges',
                        icon: UserCheck,
                        badge: 'Nagarik Verified',
                        color: 'hover:border-emerald-500/60'
                      },
                      {
                        role: 'WARD_OFFICIAL' as UserRole,
                        title: 'Ward Official / Engineer Login',
                        desc: 'Create ward projects, post milestones & upload IPFS field proofs',
                        icon: Building2,
                        badge: 'Municipal Authority',
                        color: 'hover:border-blue-500/60'
                      },
                      {
                        role: 'SOLANA_AUDITOR' as UserRole,
                        title: 'Solana Auditor Login',
                        desc: 'Inspect PDA transaction logs & smart contract execution',
                        icon: Code2,
                        badge: 'Auditor Access',
                        color: 'hover:border-purple-500/60'
                      },
                      {
                        role: 'CITIZEN' as UserRole,
                        title: 'Public Resident (Read-Only)',
                        desc: 'Browse municipal budgets, maps, and progress reports',
                        icon: Users,
                        badge: 'Public Resident',
                        color: 'hover:border-amber-500/60'
                      },
                    ].map((item) => {
                      const isCurrent = wallet.role === item.role;
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.role}
                          onClick={() => handlePerformLogin(item.role)}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isCurrent
                              ? 'bg-slate-800/90 border-emerald-500 ring-1 ring-emerald-500/50 text-white'
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                          } ${item.color}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`p-2 rounded-lg shrink-0 ${isCurrent ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-400'}`}>
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white flex items-center gap-2 truncate">
                                <span>{item.title}</span>
                              </div>
                              <div className="text-[10px] text-slate-400 truncate">{item.desc}</div>
                            </div>
                          </div>

                          <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded shrink-0 font-mono ${
                            isCurrent ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-900 text-slate-400'
                          }`}>
                            {isCurrent ? 'ACTIVE' : item.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Wallet Connection & Verification Buttons */}
                  <div className="pt-3 flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={onConnectWallet}
                      className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs border border-slate-700 transition-all cursor-pointer"
                    >
                      <Wallet className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{wallet.isConnected ? 'Disconnect Wallet' : 'Connect Phantom Wallet'}</span>
                    </button>

                    <button
                      onClick={onOpenCitizenVerification}
                      className="flex items-center justify-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-extrabold py-2.5 px-3 rounded-xl text-xs transition-all cursor-pointer"
                    >
                      <Fingerprint className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verify KYC ID</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Main Highlights Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Key Architecture Highlights
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            How Sajha ensures zero-corruption civic budgeting through cryptographic proofs, citizen verification, and decentralized data storage.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => {
            const IconComp = h.icon;
            return (
              <div 
                key={i}
                className={`bg-slate-900/60 border rounded-2xl p-5 hover:p-5 transition-all duration-300 flex flex-col justify-between group ${h.color}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      0{i + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {h.title}
                    </h3>
                    <div className="text-[11px] font-mono text-slate-400 mb-2">{h.subtitle}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {h.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Verified On-Chain</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Comprehensive About Us Section */}
      <div id="about-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
        
        {/* About Header Badge */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> About Sajha (साझा)
              </span>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                Civic Transparency Platform
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Bridging Nepal's Local Budgets to <span className="text-emerald-400">Blockchain-Verified Accountability</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl font-medium">
              <strong>Sajha (साझा)</strong> is a civic transparency platform that connects Local Government budget allocations in all the Local Government directly to Solana smart contracts, with ward-level construction and development work verified through IPFS-anchored geotagged photo proof — before public funds are released.
            </p>
          </div>

          {/* Grid Layout: The Problem & Why It Matters */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* The Problem Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm uppercase tracking-wider border-b border-slate-800/80 pb-3">
                <Landmark className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>The Problem in Local Civic Expenditure</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Nepal's federal government approved a total national budget of <strong className="text-white">NPR 1.964 trillion for fiscal year 2025/26</strong>, a 5.6% increase over the previous year, with <strong className="text-emerald-300">NPR 407 billion earmarked specifically for capital expenditure</strong> — the infrastructure, roads, water systems, and public works that flow down to municipal and ward levels.
              </p>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Yet a persistent gap exists between funds allocated on paper in Singha Durbar and work actually completed on the ground in wards across the country. Citizens have historically had no direct way to confirm that a budgeted school renovation, road repair, or drainage project was genuinely finished — or finished to spec — before the next tranche of funding was disbursed.
              </p>
            </div>

            {/* Why It Matters Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-teal-400 font-bold text-sm uppercase tracking-wider border-b border-slate-800/80 pb-3">
                <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0" />
                <span>Why It Matters & The Last Mile</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                With trillions of rupees moving through Nepal's federal, provincial, and Local Government budget layers each year, even a small percentage of leakage or delay at the ward level represents real harm to communities waiting on schools, roads, and water infrastructure.
              </p>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Sajha doesn't attempt to audit the national budget itself — it targets the <strong className="text-white">last, most locally visible mile</strong>: <em>did the ward actually get what it was promised, and can the people who live there prove it?</em>
              </p>

              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs text-emerald-200 font-medium">
                By putting verification in the hands of citizens rather than intermediaries, and anchoring proof immutably on Solana and IPFS, Sajha turns budget transparency from a bureaucratic promise into a cryptographically verifiable fact.
              </div>
            </div>

          </div>

          {/* How Sajha Works - 5 Pillars */}
          <div className="space-y-4 pt-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <span>How Sajha Works (Five Core Pillars)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">01. Budget Ingestion</span>
                  <Database className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Local Government budgets (drawn from federal transfers, provincial allocations, and local revenue) are logged on-chain as milestone-based smart contracts, each tied to a specific public work.
                </p>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">02. Escrowed Release</span>
                  <Lock className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Funds sit in a Solana smart contract rather than being disbursed in a lump sum, released only when verification conditions are met.
                </p>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">03. Citizen Verification</span>
                  <UserCheck className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Local residents photograph completed work using the Sajha app. Photos are geotagged and pinned to IPFS, creating a tamper-resistant, timestamped, location-verified record.
                </p>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">04. Consensus-Based Release</span>
                  <Users className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Once enough independent citizen verifications confirm the work matches the contract milestone, the smart contract automatically releases the next tranche to the contractor or ward office.
                </p>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl space-y-2 md:col-span-2 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">05. Public Audit Trail</span>
                  <Scale className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every budget line, geotagged photo, and disbursement is publicly queryable — by journalists, watchdog groups, or any citizen — creating a permanent, falsification-resistant record of how public money was spent.
                </p>
              </div>

            </div>
          </div>

          {/* Notes on Accuracy and Scope Callout */}
          <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Notes on Accuracy and Scope</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
              <div className="space-y-1">
                <div className="font-bold text-white">1. Federal FY 2025/26 Context vs Ward Budgets</div>
                <p className="text-slate-400">
                  We use the federal FY 2025/26 budget since that's the current, verifiable national figure — but Sajha's actual scope is municipal/ward-level budgets, which are a much smaller subset drawn from federal transfers, provincial funds, and local revenue. Specific Local Government budgets should be pulled from official municipal sources for ward-level accuracy.
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-bold text-white">2. Verifiable Data Without Invented Statistics</div>
                <p className="text-slate-400">
                  We intentionally avoid inventing statistics about corruption rates, leakage percentages, or "millions saved". Unverified claims undermine credibility; Sajha relies solely on cryptographically verifiable facts and actual on-chain milestone records.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Featured Civic Projects Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-slate-800/80">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white">Featured Municipal Projects</h2>
            <p className="text-xs text-slate-400">Live projects monitored across Kathmandu and Bhaktapur Wards</p>
          </div>

          <button
            onClick={() => onNavigate('EXPLORE')}
            className="self-start sm:self-auto flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <span>View All {projects.length} Projects</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Responsive Horizontal / Grid Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((proj) => {
            const completedCount = proj.milestones.filter(m => m.status === 'Verified & Paid').length;
            const progressPercent = Math.round((completedCount / (proj.milestones.length || 1)) * 100);

            return (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-5 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {proj.wardName}
                    </span>
                    <span className="text-xs font-bold text-slate-200 font-mono">
                      NPR {(proj.totalBudgetNpr / 100000).toFixed(1)} Lakhs
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-1 pt-2">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-emerald-400 font-bold">{progressPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono text-[11px]">
                    Contractor: <span className="text-slate-200">{proj.contractorOrDept}</span>
                  </span>
                  <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                    Details &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Quick 3-Step Interactive Workflow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xl sm:text-2xl font-black text-white">How Civic Attestation Works</h2>
            <p className="text-xs text-slate-400">Simple three-step verification cycle for local municipal work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="bg-slate-950/80 border border-slate-800/80 p-5 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-sm">1</div>
              <h3 className="text-sm font-bold text-white">Ward Engineer Posts Field Proof</h3>
              <p className="text-xs text-slate-400">Engineer captures geotagged photo evidence at the site and anchors metadata on IPFS & Arweave.</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800/80 p-5 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-black text-sm">2</div>
              <h3 className="text-sm font-bold text-white">Verified Citizens Vote & Attest</h3>
              <p className="text-xs text-slate-400">Ward residents inspect the proof photo & GPS location, casting verifiable votes on-chain.</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800/80 p-5 rounded-xl space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-sm">3</div>
              <h3 className="text-sm font-bold text-white">Smart Escrow Releases Funds</h3>
              <p className="text-xs text-slate-400">Upon reaching required attestation threshold, Solana smart contract automatically releases the milestone budget.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

// Helper Icon
function CameraIconCustom(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}
