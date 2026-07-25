import React, { useState } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Layers, 
  TrendingUp, 
  ShieldCheck,
  Coins,
  BarChart3,
  Filter,
  PieChart,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Cell 
} from 'recharts';
import { Project, Ward } from '../types';

interface StatsBannerProps {
  projects: Project[];
  wards: Ward[];
  selectedWardId?: string;
  onWardChange?: (wardId: string) => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({ 
  projects, 
  wards, 
  selectedWardId = 'ALL',
  onWardChange 
}) => {
  const [chartViewMode, setChartViewMode] = useState<'WARDISE' | 'PROJECTWISE'>('WARDISE');
  const [activeWardId, setActiveWardId] = useState<string>(selectedWardId);

  // Sync external ward selection if updated
  const currentWardId = onWardChange ? selectedWardId : activeWardId;
  const handleWardSelect = (id: string) => {
    setActiveWardId(id);
    if (onWardChange) onWardChange(id);
  };

  // Calculate aggregate metrics across all projects
  let totalAllocatedNpr = 0;
  let totalDisbursedNpr = 0;
  let totalMilestones = 0;
  let verifiedMilestones = 0;
  let pendingMilestones = 0;
  let disputedMilestones = 0;

  projects.forEach((proj) => {
    totalAllocatedNpr += proj.totalBudgetNpr;
    totalDisbursedNpr += proj.disbursedBudgetNpr;

    proj.milestones.forEach((m) => {
      totalMilestones++;
      if (m.status === 'Verified') verifiedMilestones++;
      else if (m.status === 'Proof Submitted') pendingMilestones++;
      else if (m.status === 'Disputed') disputedMilestones++;
    });
  });

  const verifiedPercent = totalMilestones > 0 ? Math.round((verifiedMilestones / totalMilestones) * 100) : 0;

  // Prepare Recharts Data
  let chartData: Array<{
    name: string;
    fullName: string;
    allocatedLakhs: number;
    disbursedLakhs: number;
    allocatedNpr: number;
    disbursedNpr: number;
    spentPercentage: number;
    subLabel: string;
  }> = [];

  if (chartViewMode === 'WARDISE' && currentWardId === 'ALL') {
    // Group by Ward
    chartData = wards.map((w) => {
      const wardProjects = projects.filter((p) => p.wardId === w.id);
      const allocated = wardProjects.reduce((acc, p) => acc + p.totalBudgetNpr, 0);
      const disbursed = wardProjects.reduce((acc, p) => acc + p.disbursedBudgetNpr, 0);
      const pct = allocated > 0 ? Math.round((disbursed / allocated) * 100) : 0;

      return {
        name: w.name.replace('Ward ', 'W').split('(')[0].trim(),
        fullName: `${w.name} (${w.municipality})`,
        allocatedLakhs: Number((allocated / 100000).toFixed(1)),
        disbursedLakhs: Number((disbursed / 100000).toFixed(1)),
        allocatedNpr: allocated,
        disbursedNpr: disbursed,
        spentPercentage: pct,
        subLabel: `${wardProjects.length} Projects`,
      };
    });
  } else {
    // Filter projects for the selected ward or all projects if PROJECTWISE
    const filteredProjects = currentWardId === 'ALL'
      ? projects
      : projects.filter((p) => p.wardId === currentWardId);

    chartData = filteredProjects.map((p) => {
      const pct = p.totalBudgetNpr > 0 ? Math.round((p.disbursedBudgetNpr / p.totalBudgetNpr) * 100) : 0;
      // Shorten project title for X-Axis tick label
      const shortTitle = p.title.length > 16 ? p.title.substring(0, 15) + '…' : p.title;

      return {
        name: shortTitle,
        fullName: p.title,
        allocatedLakhs: Number((p.totalBudgetNpr / 100000).toFixed(1)),
        disbursedLakhs: Number((p.disbursedBudgetNpr / 100000).toFixed(1)),
        allocatedNpr: p.totalBudgetNpr,
        disbursedNpr: p.disbursedBudgetNpr,
        spentPercentage: pct,
        subLabel: `${p.wardName} • ${p.category}`,
      };
    });
  }

  // Custom Dark Recharts Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-950/95 border border-slate-700/80 p-3.5 rounded-xl shadow-2xl text-xs space-y-2 backdrop-blur-md max-w-xs">
          <div className="font-bold text-white text-sm border-b border-slate-800 pb-1">
            {data.fullName}
          </div>
          <div className="text-[11px] text-slate-400 font-mono">{data.subLabel}</div>
          
          <div className="space-y-1 pt-1 font-mono">
            <div className="flex justify-between items-center text-emerald-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                Allocated Budget:
              </span>
              <span className="font-bold">NPR {(data.allocatedNpr / 100000).toFixed(2)} Lakhs</span>
            </div>
            <div className="flex justify-between items-center text-sky-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-400 inline-block"></span>
                Disbursed / Spent:
              </span>
              <span className="font-bold">NPR {(data.disbursedNpr / 100000).toFixed(2)} Lakhs</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Disbursement Ratio:</span>
            <span className="font-bold font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {data.spentPercentage}% Released
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* KPI Top Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        
        {/* Metric 1: Total Allocated Budget */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Ward Budget</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              NPR {(totalAllocatedNpr / 1000000).toFixed(1)}M
            </div>
            <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              <span>NPR {(totalDisbursedNpr / 1000000).toFixed(1)}M Released via Proofs</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Verified Delivery Rate */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Verified Delivery</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-baseline gap-2">
              <span>{verifiedPercent}%</span>
              <span className="text-xs font-normal text-slate-400">({verifiedMilestones}/{totalMilestones} Milestones)</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500" 
                style={{ width: `${verifiedPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 3: Active Wards & Projects */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">On-Chain Coverage</span>
            <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {wards.length} Wards
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-1">
              {projects.length} Active Infrastructure Projects
            </div>
          </div>
        </div>

        {/* Metric 4: Pending Attestations */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Awaiting Proof Vote</span>
            <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-sky-400 tracking-tight">
              {pendingMilestones} Proofs
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-1">
              Field photos posted with IPFS & Solana hashes
            </div>
          </div>
        </div>

        {/* Metric 5: Disputed Discrepancies */}
        <div className="col-span-2 md:col-span-4 lg:col-span-1 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Citizen Flagged</span>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${disputedMilestones > 0 ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-500'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className={`text-xl sm:text-2xl font-bold tracking-tight ${disputedMilestones > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
              {disputedMilestones} Disputed
            </div>
            <div className="text-[11px] text-slate-400 font-medium mt-1">
              {disputedMilestones > 0 ? 'Milestones flagged for specification mismatch' : 'Zero active discrepancies'}
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Recharts Bar Chart: Budget Allocation vs Spent */}
      <div className="max-w-7xl mx-auto bg-slate-950/90 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl space-y-4">
        
        {/* Chart Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Budget Allocation vs. Disbursed / Spent
              </h3>
              <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                In NPR Lakhs (100k)
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Visualizing municipal funds allocated vs verified milestone disbursements released on Solana.
            </p>
          </div>

          {/* Controls: View Mode & Ward Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                id="chart-mode-wardwise"
                onClick={() => setChartViewMode('WARDISE')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  chartViewMode === 'WARDISE'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                By Wards
              </button>
              <button
                id="chart-mode-projectwise"
                onClick={() => setChartViewMode('PROJECTWISE')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  chartViewMode === 'PROJECTWISE'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                By Projects
              </button>
            </div>

            {/* Ward Selector Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1 text-xs text-slate-300">
              <Filter className="w-3.5 h-3.5 text-emerald-400" />
              <select
                id="chart-ward-select"
                value={currentWardId}
                onChange={(e) => handleWardSelect(e.target.value)}
                className="bg-transparent font-semibold text-emerald-300 focus:outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-slate-900 text-slate-100">All Wards (Municipal Summary)</option>
                {wards.map((w) => (
                  <option key={w.id} value={w.id} className="bg-slate-900 text-slate-100">
                    {w.name} ({w.municipality})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Recharts Bar Chart Viewport */}
        <div className="w-full h-[280px] sm:h-[320px] pt-2">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -10, bottom: 25 }}
                barGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                />
                <YAxis 
                  stroke="#64748b" 
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                  unit="L"
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1e293b', opacity: 0.4 }} />
                <Legend 
                  verticalAlign="top" 
                  height={36} 
                  formatter={(value) => (
                    <span className="text-xs text-slate-300 font-medium">{value}</span>
                  )}
                />
                <Bar 
                  dataKey="allocatedLakhs" 
                  name="Allocated Budget (NPR Lakhs)" 
                  fill="#059669" 
                  radius={[6, 6, 0, 0]} 
                  maxBarSize={40}
                >
                  {chartData.map((_, index) => (
                    <Cell key={`cell-alloc-${index}`} fill="#10b981" />
                  ))}
                </Bar>
                <Bar 
                  dataKey="disbursedLakhs" 
                  name="Disbursed / Spent (NPR Lakhs)" 
                  fill="#0284c7" 
                  radius={[6, 6, 0, 0]} 
                  maxBarSize={40}
                >
                  {chartData.map((_, index) => (
                    <Cell key={`cell-disb-${index}`} fill="#38bdf8" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500 text-xs font-mono">
              No projects found for the selected ward filter.
            </div>
          )}
        </div>

        {/* Quick Insight Footer */}
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            <span>
              Overall Municipal Disbursement Rate:{' '}
              <strong className="text-white font-mono font-bold">
                {totalAllocatedNpr > 0 ? ((totalDisbursedNpr / totalAllocatedNpr) * 100).toFixed(1) : 0}%
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Allocated Budget
            </span>
            <span className="flex items-center gap-1.5 text-sky-400 font-mono">
              <span className="w-3 h-3 rounded bg-sky-400 inline-block" /> Disbursed via Proofs
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
