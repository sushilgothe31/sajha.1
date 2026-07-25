import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  Plus, 
  MapPin, 
  SlidersHorizontal,
  PlusCircle,
  Sparkles,
  Landmark,
  ShieldCheck,
  XCircle
} from 'lucide-react';
import { Project, UserRole, Ward, WardCategory } from '../types';
import { ProjectCard } from './ProjectCard';
import { RolePersonaBar } from './RolePersonaBar';
import { QuickGuideRibbon } from './QuickGuideRibbon';

interface WardExplorerProps {
  projects: Project[];
  wards: Ward[];
  selectedWardId: string;
  onSelectWard: (wardId: string) => void;
  onSelectProject: (project: Project) => void;
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenCreateProject: () => void;
  onOpenSubmitProof: (project: Project) => void;
  onAiGenerateSummary: (wardName: string) => void;
  onOpenBhaktapurBudget: () => void;
  onOpenCitizenVerification: () => void;
  aiSummaryText?: string;
  isGeneratingSummary?: boolean;
  globalSearchQuery?: string;
  onGlobalSearchChange?: (query: string) => void;
}

const CATEGORIES: Array<WardCategory | 'All'> = [
  'All',
  'Infrastructure',
  'Water & Sanitation',
  'Education',
  'Healthcare',
  'Energy',
  'Environment'
];

export const WardExplorer: React.FC<WardExplorerProps> = ({
  projects,
  wards,
  selectedWardId,
  onSelectWard,
  onSelectProject,
  role,
  onRoleChange,
  onOpenCreateProject,
  onOpenSubmitProof,
  onAiGenerateSummary,
  onOpenBhaktapurBudget,
  onOpenCitizenVerification,
  aiSummaryText,
  isGeneratingSummary,
  globalSearchQuery,
  onGlobalSearchChange,
}) => {
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WardCategory | 'All'>('All');

  const activeSearch = globalSearchQuery !== undefined ? globalSearchQuery : localSearchQuery;

  const handleSearchChange = (val: string) => {
    setLocalSearchQuery(val);
    if (onGlobalSearchChange) {
      onGlobalSearchChange(val);
    }
  };

  // Filter projects by ward, category, search across all wards
  const filteredProjects = projects.filter((p) => {
    // If active search query is set, allow searching across ALL wards by title, category, or keyword
    if (!activeSearch.trim() && selectedWardId !== 'ALL' && p.wardId !== selectedWardId) return false;
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchWard = p.wardName.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchMunicipality = p.municipality.toLowerCase().includes(q);
      const matchContractor = p.contractorOrDept?.toLowerCase().includes(q) || false;
      if (!matchTitle && !matchDesc && !matchWard && !matchCategory && !matchMunicipality && !matchContractor) return false;
    }
    return true;
  });

  const selectedWardObj = wards.find(w => w.id === selectedWardId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* 1. Interactive Role Persona Switcher */}
      <RolePersonaBar
        currentRole={role}
        onRoleChange={onRoleChange}
      />

      {/* 2. Interactive Quick Guide Ribbon */}
      <QuickGuideRibbon
        onOpenBhaktapurBudget={onOpenBhaktapurBudget}
        onOpenCitizenKyc={onOpenCitizenVerification}
      />

      {/* 3. Top Header Controls & Ward Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Ward Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          <button
            id="ward-chip-all"
            onClick={() => onSelectWard('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedWardId === 'ALL'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            All Wards ({projects.length})
          </button>

          {wards.map((w) => {
            const count = projects.filter(p => p.wardId === w.id).length;
            return (
              <button
                key={w.id}
                id={`ward-chip-${w.id}`}
                onClick={() => onSelectWard(w.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedWardId === w.id
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span>{w.name}</span>
                <span className="text-[10px] bg-slate-950/60 px-1.5 py-0.5 rounded text-slate-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Official Action: Create New Ward Line Item */}
        {role === 'WARD_OFFICIAL' && (
          <button
            id="create-project-btn"
            onClick={onOpenCreateProject}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post New Ward Line Item</span>
          </button>
        )}

      </div>

      {/* AI Ward Executive Audit Summary Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {selectedWardObj ? `${selectedWardObj.name} AI Civic Audit Brief` : 'All Wards On-Chain Transparency Summary'}
              </h4>
              <p className="text-[11px] text-slate-400">Powered by Gemini AI Engine & Solana Ledger</p>
            </div>
          </div>

          <button
            id="ai-summary-btn"
            onClick={() => onAiGenerateSummary(selectedWardObj ? selectedWardObj.name : 'All Wards')}
            disabled={isGeneratingSummary}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5 shrink-0"
          >
            <Sparkles className={`w-3.5 h-3.5 text-emerald-400 ${isGeneratingSummary ? 'animate-spin' : ''}`} />
            <span>{isGeneratingSummary ? 'Analyzing...' : 'Generate Fresh AI Brief'}</span>
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
          {aiSummaryText || (
            selectedWardObj
              ? `Ward Audit Brief for ${selectedWardObj.name}: ${selectedWardObj.totalProjects} active projects tracked on Solana. Chair ${selectedWardObj.wardChairman}. NPR ${(selectedWardObj.totalDisbursedNpr / 100000).toFixed(1)} Lakhs released against 100% verified photo proofs.`
              : `All Wards Summary: Tracking 10+ civic infrastructure line items across Kathmandu, Pokhara, Janakpur, and Lalitpur. All budget releases gated by N-of-M citizen attestations.`
          )}
        </p>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="project-search-input"
              type="text"
              placeholder="Search projects across all wards by title, description, or keyword..."
              value={activeSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
            />
            {activeSearch && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-xs text-slate-400 font-medium">
            Showing <span className="text-emerald-400 font-bold">{filteredProjects.length}</span> line items
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1 no-scrollbar">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mr-1">Category:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onSelectProject={onSelectProject}
              role={role}
              onOpenSubmitProof={onOpenSubmitProof}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <Building2 className="w-10 h-10 text-slate-600 mx-auto" />
          <h4 className="text-base font-bold text-white">No Projects Found</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            No civic projects match your search query or selected ward filter. Try clearing your filters or posting a new project as Ward Official.
          </p>
        </div>
      )}

    </div>
  );
};
