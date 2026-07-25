import React, { useState } from 'react';
import { 
  Compass, 
  Search, 
  Filter, 
  Globe2, 
  Mountain, 
  UserCheck, 
  ShieldCheck, 
  ChevronRight, 
  Sparkles,
  Layers,
  MapPin,
  Users,
  Building2,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Award,
  BadgeCheck,
  User,
  GraduationCap,
  HeartPulse,
  Landmark,
  Trees,
  Tag,
  SlidersHorizontal
} from 'lucide-react';
import { Project, Ward } from '../types';
import { INITIAL_CITIZENS, CitizenRecord } from '../data/citizenData';

interface MapViewProps {
  projects: Project[];
  wards: Ward[];
  onSelectProject: (project: Project) => void;
}

export const MapView: React.FC<MapViewProps> = ({ projects, wards, onSelectProject }) => {
  const [selectedProvince, setSelectedProvince] = useState<string>('ALL');
  const [selectedWardId, setSelectedWardId] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mapLayerMode, setMapLayerMode] = useState<'ALL' | 'PROJECTS' | 'CITIZENS'>('ALL');
  const [activeSidebarTab, setActiveSidebarTab] = useState<'CITIZEN_DIRECTORY' | 'PROJECT_FOCUS'>('CITIZEN_DIRECTORY');
  
  const [activeProjectId, setActiveProjectId] = useState<string | null>(projects[0]?.id || null);
  const [activeCitizenId, setActiveCitizenId] = useState<string | null>(INITIAL_CITIZENS[0]?.id || null);
  const [mapViewStyle, setMapViewStyle] = useState<'TOPOGRAPHIC' | 'SATELLITE' | 'REGIONAL'>('TOPOGRAPHIC');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Extract unique categories dynamically from projects
  const uniqueCategories = (Array.from(new Set(projects.map(p => p.category))).filter(Boolean) as string[]);

  // Helper icon getter
  const getCategoryIcon = (categoryName: string) => {
    const cat = categoryName.toLowerCase();
    if (cat.includes('edu')) return GraduationCap;
    if (cat.includes('health') || cat.includes('mri')) return HeartPulse;
    if (cat.includes('heritage') || cat.includes('culture') || cat.includes('temple')) return Landmark;
    if (cat.includes('tree') || cat.includes('env') || cat.includes('river')) return Trees;
    return Building2;
  };

  // Helper coordinate mapper for SVG Topographic Geography Map of Nepal
  const mapCoordsToSvg = (lng: number, lat: number) => {
    const minLng = 80.0;
    const maxLng = 88.2;
    const minLat = 26.2;
    const maxLat = 30.8;
    const width = 760;
    const height = 360;
    
    const x = ((lng - minLng) / (maxLng - minLng)) * (width - 60) + 30;
    const y = height - (((lat - minLat) / (maxLat - minLat)) * (height - 60) + 30);
    return { x, y };
  };

  const getProjectCoordinates = (project: Project, wardObj?: Ward) => {
    if (project.municipality?.toLowerCase().includes('kathmandu')) return { lng: 85.32, lat: 27.72 };
    if (project.municipality?.toLowerCase().includes('bhaktapur')) return { lng: 85.42, lat: 27.67 };
    if (project.municipality?.toLowerCase().includes('pokhara')) return { lng: 83.96, lat: 28.21 };
    if (project.municipality?.toLowerCase().includes('lalitpur')) return { lng: 85.31, lat: 27.68 };
    if (project.municipality?.toLowerCase().includes('biratnagar')) return { lng: 87.28, lat: 26.45 };
    if (wardObj?.province === 'Sudurpashchim') return { lng: 80.62, lat: 28.68 };
    if (wardObj?.province === 'Karnali') return { lng: 81.63, lat: 28.59 };
    if (wardObj?.province === 'Lumbini') return { lng: 83.45, lat: 27.70 };
    if (wardObj?.province === 'Gandaki') return { lng: 83.98, lat: 28.20 };
    if (wardObj?.province === 'Bagmati') return { lng: 85.32, lat: 27.70 };
    if (wardObj?.province === 'Madhesh') return { lng: 85.92, lat: 26.72 };
    if (wardObj?.province === 'Koshi') return { lng: 87.27, lat: 26.45 };
    return { lng: 85.32, lat: 27.70 };
  };

  // Nepal Provinces
  const provinces = [
    { id: 'ALL', name: 'All Nepal Wards & Citizens (सबै प्रदेश)' },
    { id: 'Bagmati', name: 'Bagmati Province (Kathmandu/Bhaktapur/Lalitpur)' },
    { id: 'Gandaki', name: 'Gandaki Province (Pokhara/Kaski/Gorkha)' },
    { id: 'Madhesh', name: 'Madhesh Province (Janakpur/Birgunj)' },
    { id: 'Koshi', name: 'Koshi Province (Biratnagar/Dharan)' },
    { id: 'Lumbini', name: 'Lumbini Province (Butwal/Nepalgunj)' },
    { id: 'Sudurpashchim', name: 'Sudurpashchim Province (Dhangadhi)' },
    { id: 'Karnali', name: 'Karnali Province (Surkhet/Birendranagar)' },
  ];

  // Nepal Regional Coordinates for 2D Visual Map Grid
  const NEPAL_REGIONS = [
    { name: 'Sudurpashchim', capital: 'Dhangadhi', lat: 28.68, lng: 80.62, color: '#f59e0b', tag: 'Far-West' },
    { name: 'Karnali', capital: 'Surkhet', lat: 28.59, lng: 81.63, color: '#8b5cf6', tag: 'Mountain' },
    { name: 'Lumbini', capital: 'Butwal', lat: 27.70, lng: 83.45, color: '#ec4899', tag: 'Terai/Hills' },
    { name: 'Gandaki', capital: 'Pokhara', lat: 28.20, lng: 83.98, color: '#10b981', tag: 'Lakeside' },
    { name: 'Bagmati', capital: 'Kathmandu / Bhaktapur', lat: 27.70, lng: 85.32, color: '#38bdf8', tag: 'Capital Hub' },
    { name: 'Madhesh', capital: 'Janakpur', lat: 26.72, lng: 85.92, color: '#f97316', tag: 'Terai Plains' },
    { name: 'Koshi', capital: 'Biratnagar', lat: 26.45, lng: 87.27, color: '#14b8a6', tag: 'Eastern Hub' },
  ];

  // Filter projects
  const filteredProjects = projects.filter(p => {
    const wardObj = wards.find(w => w.id === p.wardId);
    const matchesProvince = selectedProvince === 'ALL' || wardObj?.province === selectedProvince;
    const matchesWard = selectedWardId === 'ALL' || p.wardId === selectedWardId;
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.municipality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvince && matchesWard && matchesCategory && matchesSearch;
  });

  // Filter citizens
  const filteredCitizens = INITIAL_CITIZENS.filter(c => {
    const matchesProvince = selectedProvince === 'ALL' || c.province === selectedProvince;
    const matchesWard = selectedWardId === 'ALL' || c.wardId === selectedWardId;
    const matchesSearch = !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.badgeTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.municipality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.wardName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvince && matchesWard && matchesSearch;
  });

  const activeProject = projects.find(p => p.id === activeProjectId) || filteredProjects[0] || projects[0];
  const activeWard = wards.find(w => w.id === (activeProject?.wardId || selectedWardId));
  const activeCitizen = INITIAL_CITIZENS.find(c => c.id === activeCitizenId) || filteredCitizens[0] || INITIAL_CITIZENS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header & Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                <span>Geographic Citizens & Municipal Wards Map</span>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full uppercase font-bold">
                  2D Interactive Map
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Geographic location of registered local citizens, attestors, ward officials, and public projects across Nepal.
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search citizen, ward or city..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 w-60"
            />
          </div>

          {/* Category Filter Dropdown */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            <Tag className="w-3.5 h-3.5 text-sky-400 ml-1.5" />
            <select
              id="geo-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent font-semibold text-sky-300 focus:outline-none cursor-pointer pr-2"
            >
              <option value="ALL" className="bg-slate-900 text-slate-100">All Categories (सबै क्षेत्र)</option>
              {uniqueCategories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-900 text-slate-100">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Province Filter */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            <Filter className="w-3.5 h-3.5 text-emerald-400 ml-1.5" />
            <select
              id="geo-2d-province-select"
              value={selectedProvince}
              onChange={(e) => {
                setSelectedProvince(e.target.value);
                setSelectedWardId('ALL');
              }}
              className="bg-transparent font-semibold text-emerald-300 focus:outline-none cursor-pointer pr-2"
            >
              {provinces.map(prov => (
                <option key={prov.id} value={prov.id} className="bg-slate-900 text-slate-100">
                  {prov.name}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Category Toggle Pills Quick Filter Bar */}
      <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-2xl flex items-center gap-2 overflow-x-auto shadow-md scrollbar-none">
        <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 whitespace-nowrap pl-1 pr-2 border-r border-slate-800">
          <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
          <span>Category Filter:</span>
        </span>

        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            selectedCategory === 'ALL'
              ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 ring-1 ring-sky-400'
              : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>All Categories ({projects.length})</span>
        </button>

        {uniqueCategories.map(cat => {
          const IconComponent = getCategoryIcon(cat);
          const count = projects.filter(p => p.category === cat).length;
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(isSelected ? 'ALL' : cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 ring-1 ring-sky-400'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5 text-sky-300" />
              <span>{cat}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-extrabold ${
                isSelected ? 'bg-sky-800/80 text-white' : 'bg-slate-900 text-slate-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Interactive 2D Map & Regional Visualizer (Left) + Citizen/Ward Sidebar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 2D Map Visualizer (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Map Layer Mode Switcher */}
          <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => setMapLayerMode('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  mapLayerMode === 'ALL'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>All Layers ({filteredCitizens.length + filteredProjects.length})</span>
              </button>

              <button
                onClick={() => setMapLayerMode('CITIZENS')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  mapLayerMode === 'CITIZENS'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-amber-300" />
                <span>Citizens ({filteredCitizens.length})</span>
              </button>

              <button
                onClick={() => setMapLayerMode('PROJECTS')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  mapLayerMode === 'PROJECTS'
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-sky-300" />
                <span>Projects ({filteredProjects.length})</span>
              </button>
            </div>

            <div className="text-xs text-slate-400 font-mono flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Solana Verified Locations</span>
            </div>
          </div>

          {/* 2D Nepal Geographic Interactive Map Canvas */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-6">
            
            {/* Top Map Label & Style Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-extrabold text-white text-sm">Nepal Topographic Geography Map</h3>
                  <p className="text-[11px] text-slate-400">Interactive civic nodes, municipal projects, & Himalayan elevation profile</p>
                </div>
              </div>

              {/* Map View Mode Toggle */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setMapViewStyle('TOPOGRAPHIC')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                    mapViewStyle === 'TOPOGRAPHIC'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Mountain className="w-3 h-3 text-amber-300" />
                  <span>Topographic</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMapViewStyle('SATELLITE')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                    mapViewStyle === 'SATELLITE'
                      ? 'bg-sky-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Compass className="w-3 h-3 text-sky-300" />
                  <span>Satellite</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMapViewStyle('REGIONAL')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                    mapViewStyle === 'REGIONAL'
                      ? 'bg-purple-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3 h-3 text-purple-300" />
                  <span>Regional</span>
                </button>
              </div>
            </div>

            {/* SVG Nepal Geography Map Viewport */}
            <div className="relative bg-slate-900/90 rounded-2xl border border-slate-800 p-2 overflow-hidden shadow-inner group">
              
              <svg 
                viewBox="0 0 760 360" 
                className="w-full h-auto max-h-[380px] rounded-xl select-none"
              >
                <defs>
                  {/* Topographic Background Gradients */}
                  <linearGradient id="topoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#020617" />
                    <stop offset="50%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#020617" />
                  </linearGradient>

                  <linearGradient id="himalayaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.8" />
                    <stop offset="30%" stopColor="#94a3b8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id="teraiGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#065f46" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                  </linearGradient>

                  {/* Pulsing Pin Glow Filters */}
                  <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Base Map Canvas Background */}
                <rect width="760" height="360" rx="12" fill="url(#topoGradient)" />

                {/* Grid Overlay for Satellite/Ledger Mode */}
                {mapViewStyle === 'SATELLITE' && (
                  <g stroke="#1e293b" strokeWidth="0.5" strokeDasharray="4,4">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="360" />
                    ))}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <line key={`h-${i}`} x1="0" y1={i * 45} x2="760" y2={i * 45} />
                    ))}
                  </g>
                )}

                {/* Nepal Border Silhouette Representation Path */}
                <path
                  d="M 40,160 Q 90,110 160,115 Q 230,120 320,100 Q 420,80 520,105 Q 620,130 700,180 Q 720,240 680,310 Q 580,320 480,290 Q 380,300 280,270 Q 180,260 80,240 Z"
                  fill={mapViewStyle === 'REGIONAL' ? '#0f172a' : '#030712'}
                  stroke="#334155"
                  strokeWidth="2"
                  strokeDasharray={mapViewStyle === 'SATELLITE' ? '3,3' : undefined}
                />

                {/* Terai Plains Belt Fill (Southern Border) */}
                <path
                  d="M 80,240 Q 180,260 280,270 Q 380,300 480,290 Q 580,320 680,310 L 710,340 L 40,340 Z"
                  fill="url(#teraiGradient)"
                />

                {/* Himalayan Mountains Range Contours (Northern Border Topography) */}
                <g opacity="0.85">
                  <path
                    d="M 50,150 L 80,120 L 110,145 L 150,110 L 190,140 L 230,100 L 280,135 L 340,90 L 390,125 L 450,85 L 500,120 L 560,75 L 610,115 L 670,140 L 710,175"
                    fill="url(#himalayaGradient)"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                  />
                  
                  {/* Named Himalayan Peaks */}
                  <g className="font-mono" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">
                    {/* Mt. Everest / Sagarmatha */}
                    <path d="M 560,75 L 565,65 L 570,75 Z" fill="#e2e8f0" stroke="#f8fafc" strokeWidth="0.8" />
                    <text x="565" y="58" fill="#38bdf8">Mt. Everest (8,848m)</text>

                    {/* Annapurna Range */}
                    <path d="M 340,90 L 345,80 L 350,90 Z" fill="#e2e8f0" stroke="#f8fafc" strokeWidth="0.8" />
                    <text x="345" y="73" fill="#38bdf8">Annapurna (8,091m)</text>

                    {/* Langtang Range */}
                    <path d="M 450,85 L 454,77 L 458,85 Z" fill="#e2e8f0" stroke="#f8fafc" strokeWidth="0.8" />
                    <text x="456" y="70" fill="#94a3b8">Langtang</text>
                  </g>
                </g>

                {/* Major River Lines Vector (Bagmati, Trishuli, Koshi, Gandaki) */}
                <g stroke="#38bdf8" strokeWidth="1.2" opacity="0.6" fill="none">
                  {/* Bagmati River (Kathmandu Valley to Terai) */}
                  <path d="M 490,210 Q 500,240 515,280 Q 530,310 540,335" strokeDasharray="3,2" />
                  {/* Gandaki River */}
                  <path d="M 370,180 Q 380,220 375,270 Q 360,300 350,330" />
                  {/* Koshi River */}
                  <path d="M 650,160 Q 660,230 675,290 L 680,340" />
                </g>

                {/* Regional Province Boundary Highlights & Labels */}
                {NEPAL_REGIONS.map((reg) => {
                  const pt = mapCoordsToSvg(reg.lng, reg.lat);
                  const isSelected = selectedProvince === reg.name;

                  return (
                    <g 
                      key={reg.name} 
                      onClick={() => setSelectedProvince(isSelected ? 'ALL' : reg.name)}
                      className="cursor-pointer group/reg"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected ? 22 : 16}
                        fill={reg.color}
                        fillOpacity={isSelected ? 0.35 : 0.15}
                        stroke={reg.color}
                        strokeWidth={isSelected ? 2 : 1}
                        className="transition-all"
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 3}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="9"
                        fontWeight="bold"
                        className="pointer-events-none drop-shadow"
                      >
                        {reg.name.slice(0, 3).toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* Render Interactive Project Pins */}
                {mapLayerMode !== 'CITIZENS' && filteredProjects.map((p) => {
                  const wardObj = wards.find(w => w.id === p.wardId);
                  const coords = getProjectCoordinates(p, wardObj);
                  const pt = mapCoordsToSvg(coords.lng, coords.lat);
                  const isHovered = hoveredProjectId === p.id;
                  const isActive = activeProjectId === p.id;

                  return (
                    <g 
                      key={p.id}
                      transform={`translate(${pt.x}, ${pt.y})`}
                      onClick={() => {
                        setActiveProjectId(p.id);
                        onSelectProject(p);
                      }}
                      onMouseEnter={() => setHoveredProjectId(p.id)}
                      onMouseLeave={() => setHoveredProjectId(null)}
                      className="cursor-pointer group/pin"
                    >
                      {/* Pulsing Outer Halo Ring */}
                      <circle
                        r={isHovered || isActive ? 18 : 12}
                        fill="#38bdf8"
                        fillOpacity={isHovered || isActive ? 0.4 : 0.2}
                        className="animate-ping"
                      />

                      {/* Main Pin Circle */}
                      <circle
                        r={isHovered || isActive ? 10 : 7}
                        fill={p.category.toLowerCase().includes('edu') ? '#38bdf8' : p.category.toLowerCase().includes('health') ? '#f43f5e' : p.category.toLowerCase().includes('heritage') ? '#f59e0b' : '#10b981'}
                        stroke="#ffffff"
                        strokeWidth={isHovered || isActive ? 2.5 : 1.5}
                        filter="url(#glowGreen)"
                      />

                      {/* Hover Tooltip Popup Card */}
                      {(isHovered || isActive) && (
                        <g transform="translate(0, -28)" className="pointer-events-none animate-fadeIn">
                          <rect
                            x="-80"
                            y="-35"
                            width="160"
                            height="34"
                            rx="6"
                            fill="#090d16"
                            stroke="#38bdf8"
                            strokeWidth="1.2"
                          />
                          <text x="0" y="-21" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                            {p.title.slice(0, 24)}{p.title.length > 24 ? '...' : ''}
                          </text>
                          <text x="0" y="-9" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="mono">
                            {p.municipality} • NPR {(p.totalBudgetNpr / 100000).toFixed(1)}L
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Render Interactive Citizen Pins */}
                {mapLayerMode !== 'PROJECTS' && filteredCitizens.map((c) => {
                  const citLng = (c as any).lng || (c.province === 'Koshi' ? 87.27 : c.province === 'Gandaki' ? 83.98 : 85.32);
                  const citLat = (c as any).lat || (c.province === 'Koshi' ? 26.45 : c.province === 'Gandaki' ? 28.20 : 27.70);
                  const pt = mapCoordsToSvg(citLng, citLat);
                  const isSelected = activeCitizenId === c.id;

                  return (
                    <g
                      key={`cit-pin-${c.id}`}
                      transform={`translate(${pt.x + 8}, ${pt.y + 8})`}
                      onClick={() => setActiveCitizenId(c.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        r={isSelected ? 6 : 4}
                        fill="#f59e0b"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                    </g>
                  );
                })}

              </svg>

              {/* Map Footer Legend Bar */}
              <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400 px-2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                    <span>Infrastructure</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
                    <span>Health/MRI</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                    <span>Heritage</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-sky-500 inline-block"></span>
                    <span>Education</span>
                  </span>
                </div>

                <div className="text-emerald-400 font-bold">
                  Click any project pin to open full on-chain milestones
                </div>
              </div>

            </div>

            {/* Regional Nodes Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {NEPAL_REGIONS.map((reg) => {
                const regCitizens = filteredCitizens.filter(c => c.province === reg.name);
                const regProjects = filteredProjects.filter(p => {
                  const w = wards.find(ward => ward.id === p.wardId);
                  return w?.province === reg.name;
                });

                const isSelectedProv = selectedProvince === reg.name;

                return (
                  <button
                    key={reg.name}
                    type="button"
                    onClick={() => setSelectedProvince(reg.name)}
                    className={`p-3.5 rounded-2xl border text-left transition-all space-y-2 group relative overflow-hidden cursor-pointer ${
                      isSelectedProv
                        ? 'bg-slate-900 border-emerald-500 ring-2 ring-emerald-500/30 shadow-xl'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-slate-950" style={{ backgroundColor: reg.color }}>
                        {reg.tag}
                      </span>
                      <MapPin className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                    </div>

                    <div>
                      <div className="font-extrabold text-white text-sm group-hover:text-emerald-300 transition-colors">
                        {reg.name}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Hub: {reg.capital}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-amber-400 font-bold">{regCitizens.length} Citizens</span>
                      <span className="text-sky-400 font-bold">{regProjects.length} Projects</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Selected Citizen Details Banner on Map */}
            {activeCitizen && (
              <div className="bg-slate-900 border border-amber-500/50 p-4 rounded-2xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fadeIn">
                <div className="flex items-center gap-3.5">
                  <img 
                    src={activeCitizen.avatarUrl} 
                    alt={activeCitizen.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-md" 
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-white text-sm">{activeCitizen.name}</h4>
                      <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">
                        {activeCitizen.badgeTitle}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {activeCitizen.municipality} • {activeCitizen.wardName} ({activeCitizen.province})
                    </p>
                    <p className="text-[11px] text-emerald-400 font-mono mt-1 font-semibold">
                      ✓ KYC: {activeCitizen.kycStatus} • {activeCitizen.totalAttestations} Attestations
                    </p>
                  </div>
                </div>

                <div className="text-right font-mono text-xs space-y-1 sm:self-center">
                  <div className="text-slate-400 text-[10px]">Solana Citizen Pubkey:</div>
                  <div className="text-amber-400 text-[10px] truncate max-w-[180px] font-bold">
                    {activeCitizen.pubkey}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Right Sidebar: Citizen Directory & Ward Explorer (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Tab Switcher */}
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex items-center gap-2 text-xs font-bold">
            <button
              onClick={() => setActiveSidebarTab('CITIZEN_DIRECTORY')}
              className={`flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeSidebarTab === 'CITIZEN_DIRECTORY'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Citizens Directory ({filteredCitizens.length})</span>
            </button>

            <button
              onClick={() => setActiveSidebarTab('PROJECT_FOCUS')}
              className={`flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeSidebarTab === 'PROJECT_FOCUS'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Ward Projects</span>
            </button>
          </div>

          {/* TAB 1: Citizens Directory */}
          {activeSidebarTab === 'CITIZEN_DIRECTORY' && (
            <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1 animate-fadeIn">
              
              {/* Directory Counter */}
              <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold">Registered Verified Residents</span>
                <span className="font-mono text-amber-400 font-extrabold bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  {filteredCitizens.length} Citizens
                </span>
              </div>

              {filteredCitizens.map((cit) => {
                const isSelected = cit.id === activeCitizenId;

                return (
                  <div 
                    key={cit.id}
                    onClick={() => setActiveCitizenId(cit.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                      isSelected
                        ? 'bg-slate-900 border-amber-500 ring-2 ring-amber-500/20 shadow-xl'
                        : 'bg-slate-950 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img 
                          src={cit.avatarUrl} 
                          alt={cit.name} 
                          className="w-10 h-10 rounded-full object-cover border-2 border-slate-700 shadow-md"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-extrabold text-white">{cit.name}</h4>
                            <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.2 rounded-full font-bold">
                              {cit.badgeTitle}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">
                            {cit.municipality} • {cit.wardName} ({cit.province})
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400 text-[11px]">
                        KYC: <strong className="text-emerald-400 font-bold">{cit.kycStatus}</strong>
                      </span>
                      <span className="text-amber-400 font-bold">
                        {cit.totalAttestations} Attestations
                      </span>
                    </div>
                  </div>
                );
              })}

            </div>
          )}

          {/* TAB 2: Ward Projects Focus */}
          {activeSidebarTab === 'PROJECT_FOCUS' && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Category Filter Status Indicator */}
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-sky-400" />
                  <span>Category: <strong className="text-sky-300">{selectedCategory}</strong></span>
                </span>
                <span className="font-mono text-sky-400 font-extrabold bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                  {filteredProjects.length} Projects
                </span>
              </div>

              {/* Projects List matching Category */}
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredProjects.map((p) => {
                  const isSelected = p.id === activeProjectId;
                  const IconComp = getCategoryIcon(p.category);

                  return (
                    <div
                      key={p.id}
                      onClick={() => setActiveProjectId(p.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                        isSelected
                          ? 'bg-slate-900 border-sky-500 ring-2 ring-sky-500/20 shadow-xl'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-sky-300 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center gap-1">
                          <IconComp className="w-3 h-3 text-sky-400" />
                          <span>{p.category}</span>
                        </span>
                        <span className="text-xs font-mono font-extrabold text-amber-400">
                          NPR {(p.totalBudgetNpr / 100000).toFixed(1)} Lakhs
                        </span>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-white leading-snug">{p.title}</h4>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{p.description}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{p.municipality}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(p);
                          }}
                          className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <span>Inspect</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {filteredProjects.length === 0 && (
                  <div className="p-6 text-center bg-slate-950 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs">
                    No projects found for category "{selectedCategory}" with current search/province filters.
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
