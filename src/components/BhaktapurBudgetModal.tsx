import React, { useState } from 'react';
import { 
  Building2, 
  Coins, 
  HeartPulse, 
  GraduationCap, 
  Landmark, 
  Trees, 
  Compass, 
  Trophy, 
  ShieldAlert, 
  PieChart as PieChartIcon, 
  CheckCircle2, 
  X, 
  Sparkles, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  Layers,
  ArrowUpRight,
  Star,
  ThumbsUp,
  MessageSquare,
  Send,
  UserCheck,
  Filter,
  User,
  Monitor,
  Siren,
  Sprout,
  Workflow
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';
import confetti from 'canvas-confetti';
import { WalletState, BudgetReview } from '../types';
import { INITIAL_BUDGET_REVIEWS } from '../data/budgetReviewsData';
import { generateSolanaSignature } from '../lib/solanaSim';

interface BhaktapurBudgetModalProps {
  wallet: WalletState;
  onClose: () => void;
  onAddLog?: (logMemo: string) => void;
}

export const BhaktapurBudgetModal: React.FC<BhaktapurBudgetModalProps> = ({ wallet, onClose, onAddLog }) => {
  const [selectedCity, setSelectedCity] = useState<'KMC' | 'BHAKTAPUR'>('KMC');
  const [activeTab, setActiveTab] = useState<'SECTORAL' | 'TYPE' | 'REVIEWS' | 'SOLANA_PROOF'>('SECTORAL');
  const [solanaVerified, setSolanaVerified] = useState(false);

  // Community Budget Reviews State
  const [reviews, setReviews] = useState<BudgetReview[]>(INITIAL_BUDGET_REVIEWS);
  const [filterCity, setFilterCity] = useState<string>('ALL');

  // Form State for Adding Review
  const [reviewSectorId, setReviewSectorId] = useState<string>('kmc-infra');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewTitle, setReviewTitle] = useState<string>('');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // ----------------------------------------------------
  // DATA STRUCTURES FOR KATHMANDU METROPOLITAN CITY (KMC)
  // ----------------------------------------------------
  const kmcData = {
    cityName: 'Kathmandu Metropolitan City (KMC)',
    fiscalYear: 'FY 2026/27',
    totalBudgetNpr: 25880000000, // NRs 25.88 Billion
    totalBudgetDisplay: 'NRs 25.88 Billion',
    consolidatedFundNpr: 25130000000, // NRs 25.13 Billion
    externalLiabilitiesNpr: 750000000, // NRs 750 Million
    
    revenueSources: [
      { name: 'Internal Revenue & Bank Balance', amountNpr: 20180000000, displayStr: 'NRs 20.18 Billion', percent: 77.98, color: '#10b981' },
      { name: 'Federal & Provincial Grants / Revenue Sharing', amountNpr: 4930000000, displayStr: 'NRs 4.93 Billion', percent: 19.05, color: '#38bdf8' },
      { name: 'External Liabilities & Other Expenses', amountNpr: 750000000, displayStr: 'NRs 750 Million', percent: 2.90, color: '#f59e0b' },
    ],

    expenditureTypes: [
      { name: 'Infrastructure Development', amountNpr: 15310000000, displayStr: 'NRs 15.31 Billion', percent: 61.0, color: '#3b82f6' },
      { name: 'Office Operation & Administration', amountNpr: 4710000000, displayStr: 'NRs 4.71 Billion', percent: 18.8, color: '#64748b' },
      { name: 'Social Development', amountNpr: 2420000000, displayStr: 'NRs 2.42 Billion', percent: 9.6, color: '#ec4899' },
      { name: 'Good Governance & Interrelated Sectors', amountNpr: 2130000000, displayStr: 'NRs 2.13 Billion', percent: 8.5, color: '#10b981' },
      { name: 'Economic Development', amountNpr: 541800000, displayStr: 'NRs 541.8 Million', percent: 2.1, color: '#f59e0b' },
    ],

    sectoralAllocations: [
      {
        id: 'kmc-infra',
        title: 'Infrastructure Development',
        amountNpr: 15310000000,
        displayStr: 'NRs 15.31 Billion',
        percent: 61.0,
        icon: Building2,
        color: '#3b82f6',
        description: 'Pillar budget for urban road corridors, pedestrian flyovers, river corridors, storm drainage network, and smart street lighting.',
        highlight: '61.0% Core Infrastructure Budget'
      },
      {
        id: 'kmc-admin',
        title: 'Office Operation & Administration',
        amountNpr: 4710000000,
        displayStr: 'NRs 4.71 Billion',
        percent: 18.8,
        icon: Workflow,
        color: '#64748b',
        description: 'Municipal desk operations, ward digital services across 32 wards, administrative personnel, and civic service delivery.',
        highlight: '18.8% Administrative Operations'
      },
      {
        id: 'kmc-heritage',
        title: 'Heritage Conservation & Culture',
        amountNpr: 2530000000,
        displayStr: 'NRs 2.53 Billion',
        percent: 10.1,
        icon: Landmark,
        color: '#f59e0b',
        description: 'Preservation and seismic retrofitting of Kasthamandap, Hanuman Dhoka Durbar Square, Swayambhu precinct, and traditional Guthis.',
        highlight: 'NRs 2.53B Kasthamandap & Guthis'
      },
      {
        id: 'kmc-social',
        title: 'Social Development Sector',
        amountNpr: 2420000000,
        displayStr: 'NRs 2.42 Billion',
        percent: 9.6,
        icon: HeartPulse,
        color: '#ec4899',
        description: 'Community development centers, women entrepreneurship, youth skill hubs, and senior citizen welfare.',
        highlight: '9.6% Social Welfare & Youth'
      },
      {
        id: 'kmc-governance',
        title: 'Good Governance & IT Sectors',
        amountNpr: 2130000000,
        displayStr: 'NRs 2.13 Billion',
        percent: 8.5,
        icon: Monitor,
        color: '#10b981',
        description: 'Smart KMC citizen portal, 24/7 municipal helpline, automated tax kiosks, CCTV surveillance, and public transparency systems.',
        highlight: '8.5% Digital E-Governance'
      },
      {
        id: 'kmc-edu',
        title: 'Public Education Improvement',
        amountNpr: 1710000000,
        displayStr: 'NRs 1.71 Billion',
        percent: 6.8,
        icon: GraduationCap,
        color: '#8b5cf6',
        description: 'Upgrading 89 public schools with digital smartboards, science laboratories, teacher training stipends, and free mid-day meals.',
        highlight: '89 Public School Upgrades'
      },
      {
        id: 'kmc-env',
        title: 'Environmental & Waste Management',
        amountNpr: 1220000000,
        displayStr: 'NRs 1.22 Billion',
        percent: 4.8,
        icon: Trees,
        color: '#14b8a6',
        description: 'Bancharedanda landfill processing, organic waste segregation, mechanised street sweepers, and Bishnumati/Bagmati sanitation.',
        highlight: 'Bancharedanda Bio-Composting & Sanitation'
      },
      {
        id: 'kmc-health',
        title: 'Urban Health Services',
        amountNpr: 700000000,
        displayStr: 'NRs 700.0 Million',
        percent: 2.8,
        icon: HeartPulse,
        color: '#f43f5e',
        description: 'Free primary health clinics in all 32 wards, mobile medical units, urban health diagnostic labs, and emergency ambulance service.',
        highlight: 'Free Clinics Across 32 Wards'
      },
      {
        id: 'kmc-econ',
        title: 'Economic Development & Local Trade',
        amountNpr: 541800000,
        displayStr: 'NRs 541.8 Million',
        percent: 2.1,
        icon: Coins,
        color: '#eab308',
        description: 'Promotion of local traditional crafts, Asan/Indrachowk market modernization, local cooperative oversight, and artisan loans.',
        highlight: 'Traditional Craft & Market Hubs'
      },
      {
        id: 'kmc-green',
        title: 'Greenery Promotion',
        amountNpr: 430000000,
        displayStr: 'NRs 430.0 Million',
        percent: 1.7,
        icon: Sprout,
        color: '#22c55e',
        description: 'Urban park development, roof gardening incentives, tree canopy planting along Ring Road, and pocket green spaces.',
        highlight: 'Urban Tree Canopy & Pocket Parks'
      },
      {
        id: 'kmc-it',
        title: 'Information Technology Expansion',
        amountNpr: 410000000,
        displayStr: 'NRs 410.0 Million',
        percent: 1.6,
        icon: Monitor,
        color: '#06b6d4',
        description: 'High-speed fiber connectivity for public schools and ward offices, open data portal, and cloud server hosting.',
        highlight: 'Open Data & Fiber Connectivity'
      },
      {
        id: 'kmc-disaster',
        title: 'Disaster Management',
        amountNpr: 360000000,
        displayStr: 'NRs 360.0 Million',
        percent: 1.4,
        icon: Siren,
        color: '#ef4444',
        description: 'Fire brigade modernization, hydraulic ladder trucks, earthquake search & rescue equipment, and civic contingency reserves.',
        highlight: 'Hydraulic Fire Tenders & Emergency Gear'
      },
    ]
  };

  // ----------------------------------------------------
  // DATA STRUCTURES FOR BHAKTAPUR MUNICIPALITY
  // ----------------------------------------------------
  const bhaktapurData = {
    cityName: 'Bhaktapur Municipality',
    fiscalYear: 'FY 2081/82',
    totalBudgetNpr: 2550000000, // NRs 2.55 Billion
    totalBudgetDisplay: 'NRs 2.55 Billion',
    consolidatedFundNpr: 2550000000,
    externalLiabilitiesNpr: 0,

    revenueSources: [
      { name: 'Internal Revenue & Grants', amountNpr: 2000000000, displayStr: 'NRs 2.00 Billion', percent: 78.43, color: '#10b981' },
      { name: 'Federal / Provincial Intergovernmental Transfer', amountNpr: 550000000, displayStr: 'NRs 550 Million', percent: 21.57, color: '#38bdf8' },
    ],

    expenditureTypes: [
      { name: 'Recurrent (Current) Expenditure', amountNpr: 1550000000, displayStr: 'NRs 1.55 Billion', percent: 61.13, color: '#10b981' },
      { name: 'Capital Expenditure', amountNpr: 933100000, displayStr: 'NRs 933.10 Million', percent: 36.60, color: '#38bdf8' },
      { name: 'Financial Management', amountNpr: 58000000, displayStr: 'NRs 58.00 Million', percent: 2.27, color: '#f59e0b' },
    ],

    sectoralAllocations: [
      {
        id: 'edu',
        title: 'Education Sector',
        amountNpr: 562740000,
        displayStr: 'NRs 562.74 Million',
        percent: 22.06,
        icon: GraduationCap,
        color: '#3b82f6',
        description: 'Funding local educational programs, Khwopa Engineering College, Khwopa College, and municipal scholarship grants.',
        highlight: '22.06% Top Municipal Priority'
      },
      {
        id: 'health',
        title: 'Health Sector (Khwopa Hospital Upgradation)',
        amountNpr: 356400000,
        displayStr: 'NRs 356.40 Million',
        percent: 13.97,
        icon: HeartPulse,
        color: '#ec4899',
        description: 'Includes NRs 230.00 Million dedicated specifically to upgrading Khwopa Hospital with advanced MRI unit and 20-bed ICU services.',
        highlight: 'NRs 230M Dedicated Khwopa MRI & ICU'
      },
      {
        id: 'infra',
        title: 'Physical Infrastructure',
        amountNpr: 350000000,
        displayStr: 'NRs 350.00 Million',
        percent: 13.72,
        icon: Building2,
        color: '#10b981',
        description: 'Structural development, stone paving around heritage corridors, underground drainage, and municipal road links.',
        highlight: 'Traditional Newari Stone Paving'
      },
      {
        id: 'env',
        title: 'Environmental Improvement & Waste',
        amountNpr: 231580000,
        displayStr: 'NRs 231.58 Million',
        percent: 9.08,
        icon: Trees,
        color: '#14b8a6',
        description: 'Waste processing facility, Hanumante river cleaning, organic composting, and urban green sanitation.',
        highlight: 'Hanumante River Cleaning & Composting'
      },
      {
        id: 'heritage',
        title: 'Heritage Reconstruction & Culture',
        amountNpr: 79000000,
        displayStr: 'NRs 79.00 Million',
        percent: 3.10,
        icon: Landmark,
        color: '#f59e0b',
        description: 'Restoration of Bhaktapur Durbar Square, Nyatapola Temple precinct, traditional Guthis, and Newari woodcarving heritage.',
        highlight: 'Durbar Square & Guthi Artisan Restoration'
      },
      {
        id: 'tourism',
        title: 'Tourism Promotion',
        amountNpr: 38000000,
        displayStr: 'NRs 38.00 Million',
        percent: 1.49,
        icon: Compass,
        color: '#8b5cf6',
        description: 'Heritage walk circuits, tourist information hubs, digital guide applications, and international cultural promotion.',
        highlight: 'Heritage Walk Circuit & Digital Guides'
      },
      {
        id: 'sports',
        title: 'Sports Development',
        amountNpr: 37500000,
        displayStr: 'NRs 37.50 Million',
        percent: 1.47,
        icon: Trophy,
        color: '#f97316',
        description: 'Maheshwari playground upgrade, municipal covered hall, and youth sports academies.',
        highlight: 'Maheshwari Playground & Academies'
      },
      {
        id: 'disaster',
        title: 'Disaster Management Fund',
        amountNpr: 4000000,
        displayStr: 'NRs 4.00 Million',
        percent: 0.16,
        icon: ShieldAlert,
        color: '#ef4444',
        description: 'Emergency response equipment, earthquake rescue gear, fire tender maintenance, and civic crisis reserves.',
        highlight: 'Earthquake & Civic Rescue Reserve'
      },
    ]
  };

  // Active City Selected Data Object
  const currentCity = selectedCity === 'KMC' ? kmcData : bhaktapurData;

  // Pie chart formatted data
  const pieChartData = currentCity.sectoralAllocations.map(s => ({
    name: s.title.split(' (')[0],
    value: s.amountNpr,
    displayStr: s.displayStr,
    color: s.color,
  }));

  const handleUpvote = (id: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const selectedSectorObj = currentCity.sectoralAllocations.find(s => s.id === reviewSectorId);
      const txSig = generateSolanaSignature();

      const userIdentity = wallet.civicIdentity || {
        citizenName: 'Aarav Sharma',
        civicHandle: `@aarav_${selectedCity.toLowerCase()}_ward2`,
        civicIdentityId: 'CIVIC-NP-2081-88410',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
        nagarikKycId: 'NAGARIK-2081-99410',
        wardName: `${currentCity.cityName} Ward No. 2`,
        district: selectedCity === 'KMC' ? 'Kathmandu' : 'Bhaktapur',
        verifiedAt: '2081-04-12 BS',
        civicRank: 'Verified Citizen',
      };

      const newReview: BudgetReview = {
        id: `rev-${Date.now()}`,
        municipalityId: selectedCity,
        citizenName: userIdentity.citizenName,
        civicHandle: userIdentity.civicHandle,
        civicIdentityId: userIdentity.civicIdentityId,
        avatarUrl: userIdentity.avatarUrl,
        sectorId: reviewSectorId,
        sectorTitle: selectedSectorObj ? selectedSectorObj.title : `${currentCity.cityName} Budget`,
        rating: reviewRating,
        title: reviewTitle.trim(),
        comment: reviewComment.trim(),
        timestamp: 'Just now',
        upvotes: 1,
        solanaTxSignature: txSig,
        isUserSubmission: true,
      };

      setReviews([newReview, ...reviews]);
      setReviewTitle('');
      setReviewComment('');
      setIsSubmitting(false);

      if (onAddLog) {
        onAddLog(`Anchored ${selectedCity} Budget Review on Solana (${newReview.civicHandle}): "${newReview.title}"`);
      }

      confetti({ particleCount: 60, spread: 70 });
    }, 600);
  };

  const handleVerifyOnSolana = () => {
    setSolanaVerified(true);
    confetti({ particleCount: 70, spread: 70 });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden my-8 flex flex-col max-h-[92vh]">
        
        {/* Top Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-amber-600 to-orange-500 text-slate-950 font-black shadow-lg shadow-amber-500/20 shrink-0">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white">{currentCity.cityName}</h2>
                <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold">
                  {currentCity.fiscalYear}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Official Municipal Allocation Breakdown • Total {currentCity.totalBudgetDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            {/* Municipality Selector Switcher */}
            <div className="bg-slate-900 border border-slate-800 p-1 rounded-2xl flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedCity('KMC')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  selectedCity === 'KMC'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Kathmandu KMC (NRs 25.88B)
              </button>
              <button
                type="button"
                onClick={() => setSelectedCity('BHAKTAPUR')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  selectedCity === 'BHAKTAPUR'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Bhaktapur (NRs 2.55B)
              </button>
            </div>

            <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Total Annual Budget</div>
              <div className="text-lg font-black text-white font-mono">{currentCity.totalBudgetDisplay}</div>
              <div className="text-[10px] text-emerald-400 font-semibold font-mono">
                NRs {currentCity.totalBudgetNpr.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Top Priority Sector</div>
              <div className="text-lg font-black text-white font-mono">
                {selectedCity === 'KMC' ? 'NRs 15.31 Billion' : 'NRs 562.74 Million'}
              </div>
              <div className="text-[10px] text-blue-400 font-semibold">
                {selectedCity === 'KMC' ? 'Infrastructure (61% of Total)' : 'Education & Khwopa Colleges (22.06%)'}
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Heritage & Culture</div>
              <div className="text-lg font-black text-white font-mono">
                {selectedCity === 'KMC' ? 'NRs 2.53 Billion' : 'NRs 79.00 Million'}
              </div>
              <div className="text-[10px] text-amber-400 font-semibold">
                {selectedCity === 'KMC' ? 'Kasthamandap & Hanuman Dhoka' : 'Durbar Square & Guthi Artisans'}
              </div>
            </div>
          </div>

        </div>

        {/* Tab Buttons */}
        <div className="bg-slate-950 px-6 py-2.5 border-b border-slate-800 flex items-center gap-2 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('SECTORAL')}
            className={`px-4 py-2 rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'SECTORAL'
                ? 'bg-amber-600 text-white border-amber-400 shadow-md'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            Key Sectoral Allocations
          </button>

          <button
            onClick={() => setActiveTab('TYPE')}
            className={`px-4 py-2 rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'TYPE'
                ? 'bg-amber-600 text-white border-amber-400 shadow-md'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            {selectedCity === 'KMC' ? 'Sector Pillars & Revenue' : 'Expenditure Type Breakdown'}
          </button>

          <button
            onClick={() => setActiveTab('REVIEWS')}
            className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'REVIEWS'
                ? 'bg-amber-600 text-white border-amber-400 shadow-md'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Citizen Reviews ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('SOLANA_PROOF')}
            className={`px-4 py-2 rounded-xl border transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'SOLANA_PROOF'
                ? 'bg-amber-600 text-white border-amber-400 shadow-md'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Solana On-Chain Proof</span>
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: Key Sectoral Allocations */}
          {activeTab === 'SECTORAL' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Sectoral Allocations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentCity.sectoralAllocations.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <div 
                      key={sec.id}
                      className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 hover:border-amber-500/50 transition-all group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <div 
                            className="p-2.5 rounded-xl text-slate-950 font-black shadow-md shrink-0"
                            style={{ backgroundColor: sec.color }}
                          >
                            <Icon className="w-5 h-5 text-slate-950" />
                          </div>
                          <div>
                            <h3 className="font-extrabold text-white text-sm group-hover:text-amber-400 transition-colors">
                              {sec.title}
                            </h3>
                            <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                              {sec.highlight}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {sec.description}
                      </p>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        <div className="font-mono text-slate-400">
                          Allocation: <span className="font-extrabold text-white">{sec.displayStr}</span>
                        </div>
                        <div className="font-mono text-emerald-400 font-bold">
                          {sec.percent}%
                        </div>
                      </div>

                      {/* Visual Progress Bar */}
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, sec.percent * 2.5)}%`, backgroundColor: sec.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Visual Pie Chart Distribution */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-amber-400" />
                    <h3 className="font-extrabold text-white text-sm">Visual Sectoral Budget Distribution ({currentCity.cityName})</h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400">Total: {currentCity.totalBudgetDisplay}</span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={95}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(val: any) => [`NRs ${(Number(val)/1000000).toFixed(2)} Million`, 'Allocation']}
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                      />
                      <Legend 
                        layout="horizontal" 
                        verticalAlign="bottom" 
                        align="center"
                        wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Expenditure Type & Revenue Breakdown */}
          {activeTab === 'TYPE' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Revenue Sources Projections */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
                    <Coins className="w-4 h-4 text-emerald-400" />
                    <span>Revenue Sources & Projections ({currentCity.cityName})</span>
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">100% Balanced Fiscal Plan</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentCity.revenueSources.map((rev) => (
                    <div key={rev.name} className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-[11px] font-bold text-slate-400 block">{rev.name}</span>
                      <span className="text-xl font-black text-white font-mono block">{rev.displayStr}</span>
                      <span className="text-xs font-mono font-bold block" style={{ color: rev.color }}>
                        {rev.percent}% of Total Revenue
                      </span>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="h-full rounded-full" style={{ width: `${rev.percent}%`, backgroundColor: rev.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expenditure Types */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentCity.expenditureTypes.map((exp) => (
                  <div key={exp.name} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{exp.name}</div>
                    <div className="text-2xl font-black text-white font-mono">{exp.displayStr}</div>
                    <div className="text-xs font-mono font-bold" style={{ color: exp.color }}>
                      {exp.percent}% of Total Budget
                    </div>

                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${exp.percent}%`, backgroundColor: exp.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bar Chart Representation */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>Expenditure Allocation Overview ({currentCity.cityName})</span>
                </h3>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={currentCity.expenditureTypes} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                      <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                      <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={(val) => `${(val / 1000000000).toFixed(1)}B`} />
                      <Tooltip 
                        formatter={(val: any) => [`NRs ${(Number(val)/1000000).toFixed(2)} Million`, 'Amount']}
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                      />
                      <Bar dataKey="amountNpr" radius={[8, 8, 0, 0]}>
                        {currentCity.expenditureTypes.map((entry, index) => (
                          <Cell key={`bar-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Citizen Reviews & Budget Feedback */}
          {activeTab === 'REVIEWS' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Community Rating Banner & Active User Identity */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Score Summary */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-2">
                  <div className="text-xs text-slate-400 font-bold uppercase">Community Budget Rating</div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black text-amber-400 font-mono">4.9</span>
                    <div>
                      <div className="flex text-amber-400">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-400">{reviews.length} Verified Citizen Reviews</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                    ✓ 94% Public Approval for Infrastructure & Heritage Priorities
                  </div>
                </div>

                {/* Active User Civic Identity Card */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 md:col-span-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={wallet.civicIdentity?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'} 
                      alt="Avatar" 
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-white text-sm">
                          {wallet.civicIdentity?.citizenName || 'Aarav Sharma'}
                        </span>
                        <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                          {wallet.civicIdentity?.civicHandle || '@aarav_citizen_ward2'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                        <span className="font-mono text-emerald-400 font-semibold">
                          ID: {wallet.civicIdentity?.civicIdentityId || 'CIVIC-NP-2081-88410'}
                        </span>
                        <span>•</span>
                        <span>{wallet.civicIdentity?.wardName || 'Ward No. 2'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-[10px] uppercase font-mono text-slate-500">Identity Status</span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5" />
                      Verified Citizen Identity
                    </span>
                  </div>
                </div>

              </div>

              {/* Add Budget Review Form */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-amber-400" />
                    <h3 className="font-extrabold text-white text-sm">
                      Submit Citizen Budget Feedback ({selectedCity === 'KMC' ? 'Kathmandu KMC' : 'Bhaktapur'})
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    Anchored On-Chain to Solana
                  </span>
                </div>

                <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Sector Selector */}
                    <div>
                      <label className="text-slate-300 font-bold block mb-1.5">Target Budget Sector *</label>
                      <select
                        value={reviewSectorId}
                        onChange={(e) => setReviewSectorId(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:border-amber-500 focus:outline-none cursor-pointer"
                      >
                        {currentCity.sectoralAllocations.map((sec) => (
                          <option key={sec.id} value={sec.id}>
                            {sec.title} ({sec.displayStr})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Star Rating Selector */}
                    <div>
                      <label className="text-slate-300 font-bold block mb-1.5">Your Rating *</label>
                      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            className="p-1 transition-transform hover:scale-125 cursor-pointer"
                          >
                            <Star 
                              className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} 
                            />
                          </button>
                        ))}
                        <span className="ml-2 font-mono text-amber-400 font-bold">{reviewRating} / 5 Stars</span>
                      </div>
                    </div>

                  </div>

                  {/* Review Headline */}
                  <div>
                    <label className="text-slate-300 font-bold block mb-1.5">Review Title *</label>
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder={selectedCity === 'KMC' ? 'e.g. Excellent 61% allocation for KMC road corridors and Kasthamandap...' : 'e.g. Great focus on Khwopa Hospital ICU unit...'}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Comment Details */}
                  <div>
                    <label className="text-slate-300 font-bold block mb-1.5">Detailed Feedback / Suggestion *</label>
                    <textarea
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share your perspective on this municipal budget allocation for your ward..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Signing & Anchoring Review on Solana...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Post Verified Citizen Review for {selectedCity}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Filter & Feed */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-white text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Citizen Reviews Feed ({reviews.length})</span>
                  </h4>

                  {/* Filter Switcher */}
                  <div className="flex items-center gap-2">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={filterCity}
                      onChange={(e) => setFilterCity(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none cursor-pointer"
                    >
                      <option value="ALL">All Municipalities</option>
                      <option value="KMC">Kathmandu KMC Only</option>
                      <option value="BHAKTAPUR">Bhaktapur Only</option>
                    </select>
                  </div>
                </div>

                {/* Review Cards List */}
                <div className="space-y-3">
                  {reviews
                    .filter(r => filterCity === 'ALL' || r.municipalityId === filterCity)
                    .map((rev) => (
                      <div key={rev.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 hover:border-slate-700 transition-all">
                        
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <img src={rev.avatarUrl} alt={rev.citizenName} className="w-10 h-10 rounded-xl object-cover border border-slate-800 shrink-0" />
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-extrabold text-white text-xs">{rev.citizenName}</span>
                                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                                  {rev.civicHandle}
                                </span>
                                {rev.municipalityId && (
                                  <span className="text-[9px] font-mono font-bold bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/30">
                                    {rev.municipalityId}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-500 font-mono">ID: {rev.civicIdentityId} • {rev.timestamp}</span>
                            </div>
                          </div>

                          <div className="flex text-amber-400 shrink-0">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-amber-400' : 'text-slate-700'}`} />
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider mb-1">
                            Sector: {rev.sectorTitle}
                          </div>
                          <h5 className="font-bold text-slate-100 text-xs mb-1">{rev.title}</h5>
                          <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                          <button
                            type="button"
                            onClick={() => handleUpvote(rev.id)}
                            className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 px-2.5 py-1 rounded-lg transition-all cursor-pointer"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Helpful ({rev.upvotes})</span>
                          </button>

                          {rev.solanaTxSignature && (
                            <span className="font-mono text-[10px] text-slate-500 flex items-center gap-1 truncate max-w-[200px]">
                              <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span className="truncate">Tx: {rev.solanaTxSignature.slice(0, 12)}...</span>
                            </span>
                          )}
                        </div>

                      </div>
                    ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB 4: Solana On-Chain Proof */}
          {activeTab === 'SOLANA_PROOF' && (
            <div className="space-y-5 animate-fadeIn">
              
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-base">Solana Devnet Municipal Budget Anchor</h3>
                    <p className="text-xs text-slate-400">
                      {currentCity.cityName} {currentCity.fiscalYear} State PDA
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2 text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Program ID:</span>
                    <span className="text-emerald-400 truncate ml-2">Sajha11111111111111111111111111111111111111</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Budget State PDA:</span>
                    <span className="text-amber-400 truncate ml-2">
                      {selectedCity === 'KMC' ? 'KmcB2083x91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3' : 'BkpB2083x91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Immutable State:</span>
                    <span className="text-white font-bold">{currentCity.totalBudgetDisplay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Fiscal Period:</span>
                    <span className="text-sky-400">{currentCity.fiscalYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Slot Anchor:</span>
                    <span className="text-slate-300">28910482</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>On-Chain Verification Status: AUTHENTICATED & SEALED</span>
                  </div>
                  <button
                    onClick={handleVerifyOnSolana}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Re-verify Anchor</span>
                  </button>
                </div>

                {solanaVerified && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/50 text-[11px] font-mono text-emerald-400 animate-fadeIn">
                    ✓ Transaction Signature: 5K9xZ1aB2cC3dE4f5G6H7I8J9K0L1M2N3O4P5Q6R7S8T9U0V1W2X3Y4Z
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs">
          <div className="text-slate-400 font-mono text-[11px]">
            {currentCity.cityName} • Federal Democratic Republic of Nepal
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all cursor-pointer"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
