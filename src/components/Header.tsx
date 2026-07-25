import React, { useState } from 'react';
import { 
  Building2, 
  Home,
  Wallet, 
  ShieldCheck, 
  Code2, 
  FileText, 
  Map, 
  User, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  Sparkles,
  Fingerprint,
  Landmark,
  Lock,
  Search,
  X,
  Menu,
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';
import { SajhaLogo } from './SajhaLogo';
import { UserRole, WalletState, Ward, Project } from '../types';

interface HeaderProps {
  wallet: WalletState;
  onConnectWallet: () => void;
  onRoleChange: (role: UserRole) => void;
  selectedWardId: string;
  onWardChange: (wardId: string) => void;
  wards: Ward[];
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
  activeTab: 'HOME' | 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README';
  onTabChange: (tab: 'HOME' | 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README') => void;
  onOpenMintBadge: () => void;
  onOpenCitizenVerification: () => void;
  onOpenBhaktapurBudget?: () => void;
  onOpenBackupModal?: () => void;
  globalSearchQuery?: string;
  onGlobalSearchChange?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  wallet,
  onConnectWallet,
  onRoleChange,
  selectedWardId,
  onWardChange,
  wards,
  projects = [],
  onSelectProject,
  activeTab,
  onTabChange,
  onOpenMintBadge,
  onOpenCitizenVerification,
  onOpenBhaktapurBudget,
  onOpenBackupModal,
  globalSearchQuery = '',
  onGlobalSearchChange,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Search filtering logic
  const queryLower = globalSearchQuery.trim().toLowerCase();

  const matchingProjects = queryLower
    ? projects.filter(p => 
        p.title.toLowerCase().includes(queryLower) ||
        p.category.toLowerCase().includes(queryLower) ||
        p.municipality.toLowerCase().includes(queryLower) ||
        p.wardName.toLowerCase().includes(queryLower) ||
        p.contractorOrDept.toLowerCase().includes(queryLower)
      ).slice(0, 4)
    : [];

  const matchingWards = queryLower
    ? wards.filter(w =>
        w.name.toLowerCase().includes(queryLower) ||
        w.municipality.toLowerCase().includes(queryLower) ||
        w.district.toLowerCase().includes(queryLower)
      ).slice(0, 3)
    : [];

  const quickCategories = [
    { label: 'Roads & Bridges', query: 'Infrastructure' },
    { label: 'Water Systems', query: 'Water' },
    { label: 'Schools & Education', query: 'School' },
    { label: 'Solar & Clean Energy', query: 'Energy' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
            
            {/* Brand Logo & Name */}
            <div className="cursor-pointer shrink-0 flex items-center gap-2" onClick={() => onTabChange('HOME')}>
              <SajhaLogo size="md" showSubtitle={true} />
            </div>

            {/* Global Search Bar (Desktop & Tablet) */}
            <div className="relative flex-1 max-w-xs sm:max-w-sm hidden sm:block">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={globalSearchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  onChange={(e) => {
                    if (onGlobalSearchChange) {
                      onGlobalSearchChange(e.target.value);
                      if (activeTab !== 'EXPLORE' && activeTab !== 'MAP') {
                        onTabChange('EXPLORE');
                      }
                    }
                  }}
                  placeholder="Search projects, wards, budgets..."
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-emerald-500 rounded-xl pl-8 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none transition-all shadow-inner"
                />
                {globalSearchQuery && (
                  <button
                    type="button"
                    onClick={() => onGlobalSearchChange && onGlobalSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Live Search Options Dropdown Menu */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 z-50 space-y-3 divide-y divide-slate-800/80">
                  
                  {/* Matching Projects Options */}
                  {queryLower && matchingProjects.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider px-2">
                        Matching Projects ({matchingProjects.length})
                      </div>
                      {matchingProjects.map((proj) => (
                        <button
                          key={proj.id}
                          onMouseDown={() => {
                            if (onSelectProject) onSelectProject(proj);
                            setIsSearchFocused(false);
                          }}
                          className="w-full text-left p-2 rounded-xl hover:bg-slate-800/80 flex items-center justify-between gap-2 transition-all cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">{proj.title}</div>
                            <div className="text-[10px] text-slate-400 truncate">
                              {proj.municipality} • {proj.wardName}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                            NPR {(proj.totalBudgetNpr / 100000).toFixed(1)}L
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Matching Wards Options */}
                  {queryLower && matchingWards.length > 0 && (
                    <div className="space-y-1 pt-2">
                      <div className="text-[10px] font-bold uppercase text-teal-400 tracking-wider px-2">
                        Matching Wards ({matchingWards.length})
                      </div>
                      {matchingWards.map((ward) => (
                        <button
                          key={ward.id}
                          onMouseDown={() => {
                            onWardChange(ward.id);
                            onTabChange('EXPLORE');
                            setIsSearchFocused(false);
                          }}
                          className="w-full text-left p-2 rounded-xl hover:bg-slate-800/80 flex items-center justify-between gap-2 transition-all cursor-pointer"
                        >
                          <div>
                            <div className="text-xs font-bold text-white">{ward.name}</div>
                            <div className="text-[10px] text-slate-400">{ward.municipality}, {ward.district}</div>
                          </div>
                          <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                            Select Ward
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* No Direct Match Notice */}
                  {queryLower && matchingProjects.length === 0 && matchingWards.length === 0 && (
                    <div className="p-3 text-center text-xs text-slate-400">
                      No exact project name match for "<span className="text-white font-semibold">{globalSearchQuery}</span>". 
                      <div className="text-[11px] text-emerald-400 mt-1">Filtering active projects in Ward Dashboard...</div>
                    </div>
                  )}

                  {/* Suggested Category Filters (Shown when search is empty or as additional filter options) */}
                  <div className="pt-2 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider px-2">
                      Popular Search Categories
                    </div>
                    <div className="flex flex-wrap gap-1.5 px-1">
                      {quickCategories.map((cat, idx) => (
                        <button
                          key={idx}
                          onMouseDown={() => {
                            if (onGlobalSearchChange) onGlobalSearchChange(cat.query);
                            onTabChange('EXPLORE');
                            setIsSearchFocused(false);
                          }}
                          className="text-[11px] bg-slate-950 hover:bg-emerald-600 hover:text-white text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800 transition-all cursor-pointer"
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Navigation Tabs (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/80">
              <button
                id="nav-home-btn"
                onClick={() => onTabChange('HOME')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === 'HOME'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                Home
              </button>

              <button
                id="nav-explore-btn"
                onClick={() => onTabChange('EXPLORE')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === 'EXPLORE'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Ward Dashboard
              </button>

              <button
                id="nav-map-btn"
                onClick={() => onTabChange('MAP')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === 'MAP'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                Geo Map
              </button>

              <button
                id="nav-inspector-btn"
                onClick={() => onTabChange('SOLANA_INSPECTOR')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === 'SOLANA_INSPECTOR'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Solana Anchor
              </button>

              <button
                id="nav-readme-btn"
                onClick={() => onTabChange('README')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === 'README'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Pitch & README
              </button>
            </nav>

            {/* Right Action Bar (Desktop & Laptop) */}
            <div className="hidden lg:flex items-center gap-2 sm:gap-3">
              
              {/* Municipal Budgets Button */}
              {onOpenBhaktapurBudget && (
                <button
                  type="button"
                  onClick={onOpenBhaktapurBudget}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs shadow-md shadow-amber-600/20 transition-all border border-amber-400/50 cursor-pointer"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Municipal Budgets</span>
                </button>
              )}

              {/* Citizen Verification Button */}
              <button
                type="button"
                onClick={onOpenCitizenVerification}
                className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold px-3 py-1.5 rounded-xl text-xs shadow-md shadow-emerald-600/20 transition-all border border-emerald-400/40 cursor-pointer"
              >
                <Fingerprint className="w-3.5 h-3.5" />
                <span>KYC Verification</span>
              </button>

              {/* Persona Switcher Dropdown */}
              <div className="relative group">
                <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-medium">Role:</span>
                  <select
                    id="role-select"
                    value={wallet.role}
                    onChange={(e) => onRoleChange(e.target.value as UserRole)}
                    className="bg-transparent font-semibold text-emerald-300 focus:outline-none cursor-pointer pr-1"
                  >
                    <option value="CITIZEN" className="bg-slate-900 text-slate-100">Public Resident (Read-Only)</option>
                    <option value="WARD_OFFICIAL" className="bg-slate-900 text-slate-100">Ward Official (Post Project/Proof)</option>
                    <option value="VERIFIED_ATTESTOR" className="bg-slate-900 text-slate-100">Verified Attestor (Vote/Attest)</option>
                    <option value="SOLANA_AUDITOR" className="bg-slate-900 text-slate-100">Solana Auditor (Anchor Inspector)</option>
                  </select>
                </div>
              </div>

              {/* Wallet Connect Button */}
              <div className="flex items-center gap-1.5">
                <button
                  id="wallet-connect-btn"
                  onClick={onConnectWallet}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-md cursor-pointer ${
                    wallet.isConnected
                      ? 'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-750'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
                  }`}
                >
                  <Wallet className="w-3.5 h-3.5 text-emerald-400" />
                  {wallet.isConnected ? (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-emerald-300">{wallet.pubkey.slice(0, 4)}...{wallet.pubkey.slice(-4)}</span>
                      <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                        {wallet.solBalance.toFixed(1)} SOL
                      </span>
                    </div>
                  ) : (
                    <span>Connect Wallet</span>
                  )}
                </button>

                {onOpenBackupModal && (
                  <button
                    type="button"
                    onClick={onOpenBackupModal}
                    title="Backup Credentials"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 hover:border-emerald-500/50 transition-all shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Header Quick Bar (Lg & down) */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Quick Wallet Chip */}
              <button
                onClick={onConnectWallet}
                className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 px-2.5 py-1 rounded-xl text-xs text-slate-200"
              >
                <Wallet className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono text-[11px] text-emerald-300">{wallet.pubkey.slice(0, 4)}..</span>
              </button>

              {/* Mobile Drawer Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>

          </div>

          {/* Mobile Global Search Bar */}
          <div className="sm:hidden pb-2.5 pt-1">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearchQuery}
                onChange={(e) => {
                  if (onGlobalSearchChange) {
                    onGlobalSearchChange(e.target.value);
                    if (activeTab !== 'EXPLORE' && activeTab !== 'MAP') {
                      onTabChange('EXPLORE');
                    }
                  }
                }}
                placeholder="Search projects, wards, budgets..."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-emerald-500 rounded-xl pl-8 pr-8 py-2 text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              {globalSearchQuery && (
                <button
                  type="button"
                  onClick={() => onGlobalSearchChange && onGlobalSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Mobile Menu Action Sheet / Drawer (Overlay) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl lg:hidden flex flex-col justify-between p-5 overflow-y-auto animate-fadeIn">
          <div className="space-y-6">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <SajhaLogo size="md" showSubtitle={true} />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Role Switcher Cards on Mobile */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center justify-between">
                <span>Select User Persona</span>
                <span className="text-emerald-400 font-mono text-[11px]">{wallet.role.replace('_', ' ')}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'CITIZEN', label: 'Public Resident', desc: 'Read & Monitor' },
                  { id: 'WARD_OFFICIAL', label: 'Ward Official', desc: 'Post Projects' },
                  { id: 'VERIFIED_ATTESTOR', label: 'Verified Attestor', desc: 'Vote & Release' },
                  { id: 'SOLANA_AUDITOR', label: 'Solana Auditor', desc: 'Anchor Logs' },
                ].map((r) => {
                  const isActive = wallet.role === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        onRoleChange(r.id as UserRole);
                      }}
                      className={`p-3 rounded-xl text-left border text-xs transition-all ${
                        isActive
                          ? 'bg-slate-900 border-emerald-500 text-white font-bold ring-1 ring-emerald-500/30'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="font-bold">{r.label}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{r.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons List */}
            <div className="space-y-2 pt-2">
              {onOpenBhaktapurBudget && (
                <button
                  onClick={() => {
                    onOpenBhaktapurBudget();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-amber-600/20 to-orange-600/20 border border-amber-500/40 text-amber-300 text-xs font-bold"
                >
                  <div className="flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-amber-400" />
                    <span>Municipal Budgets (KMC & Bhaktapur)</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-400" />
                </button>
              )}

              <button
                onClick={() => {
                  onOpenCitizenVerification();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
              >
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-emerald-400" />
                  <span>Citizen KYC Verification</span>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-400" />
              </button>

              {onOpenBackupModal && (
                <button
                  onClick={() => {
                    onOpenBackupModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold"
                >
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <span>Backup / Restore Attestor Keys</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              )}
            </div>

            {/* Navigation Links List */}
            <div className="space-y-1 pt-2 border-t border-slate-800">
              <div className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Navigation Views</div>
              {[
                { id: 'HOME', label: 'Homepage & Portal', icon: Home },
                { id: 'EXPLORE', label: 'Ward Dashboard', icon: Building2 },
                { id: 'MAP', label: 'Geo Map View', icon: Map },
                { id: 'SOLANA_INSPECTOR', label: 'Solana Anchor Inspector', icon: Code2 },
                { id: 'README', label: 'Pitch & Readme Documentation', icon: FileText },
              ].map((tabItem) => {
                const IconComp = tabItem.icon;
                const isActive = activeTab === tabItem.id;
                return (
                  <button
                    key={tabItem.id}
                    onClick={() => {
                      onTabChange(tabItem.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white font-bold shadow-md'
                        : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComp className="w-4 h-4" />
                      <span>{tabItem.label}</span>
                    </div>
                    {isActive && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Wallet Summary at bottom of drawer */}
          <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
            <div>
              <div className="text-slate-400">Solana Wallet:</div>
              <div className="text-emerald-300 font-bold">{wallet.pubkey.slice(0, 8)}...{wallet.pubkey.slice(-8)}</div>
            </div>
            <button
              onClick={onConnectWallet}
              className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700"
            >
              {wallet.solBalance.toFixed(1)} SOL
            </button>
          </div>

        </div>
      )}

      {/* Sleek Touch Mobile Bottom Navigation Bar (Fixed for Smartphones & Tablets) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 lg:hidden px-2 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => onTabChange('HOME')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
            activeTab === 'HOME' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Home</span>
        </button>

        <button
          onClick={() => onTabChange('EXPLORE')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
            activeTab === 'EXPLORE' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Dashboard</span>
        </button>

        <button
          onClick={() => onTabChange('MAP')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
            activeTab === 'MAP' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Map className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Geo Map</span>
        </button>

        <button
          onClick={() => onTabChange('SOLANA_INSPECTOR')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
            activeTab === 'SOLANA_INSPECTOR' ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Code2 className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Anchor</span>
        </button>

        {onOpenBhaktapurBudget && (
          <button
            onClick={onOpenBhaktapurBudget}
            className="flex flex-col items-center gap-1 py-1 px-2 rounded-xl text-amber-400 hover:text-amber-300 transition-all"
          >
            <Landmark className="w-5 h-5" />
            <span className="text-[10px] tracking-tight font-bold">Budgets</span>
          </button>
        )}

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded-xl transition-all ${
            isMobileMenuOpen ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="text-[10px] tracking-tight">Menu / Role</span>
        </button>
      </div>
    </>
  );
};

