import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MapPin, Camera, Vote, Landmark, Sparkles, CheckCircle2 } from 'lucide-react';

interface QuickGuideRibbonProps {
  onOpenBhaktapurBudget: () => void;
  onOpenCitizenKyc: () => void;
}

export const QuickGuideRibbon: React.FC<QuickGuideRibbonProps> = ({
  onOpenBhaktapurBudget,
  onOpenCitizenKyc,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800/80 rounded-2xl p-4 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-white">How Sajha Works: 3 Steps to Public Accountability</h3>
              <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono font-bold">
                Easy Guide
              </span>
            </div>
            <p className="text-xs text-slate-400">
              On-chain municipal budget tracking with citizen proof attestations & Solana escrow releases
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-all"
          >
            <span className="text-[11px] hidden sm:inline">{isExpanded ? 'Minimize' : 'Show Steps'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-3 animate-fadeIn">
          
          {/* Step 1 */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <div className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <span>1. Select Municipal Ward</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Filter by ward (e.g. <strong>Bhaktapur Ward 2</strong> or <strong>Kathmandu Ward 4</strong>) to view active public works, budget allocations, and fiscal release states.
            </p>
            <button
              onClick={onOpenBhaktapurBudget}
              className="text-[11px] text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 pt-1"
            >
              <Landmark className="w-3 h-3" />
              <span>Explore Bhaktapur Rs 2.55B Annual Budget &rarr;</span>
            </button>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-xs">
              <div className="p-1 rounded bg-sky-500/10 border border-sky-500/20">
                <Camera className="w-3.5 h-3.5" />
              </div>
              <span>2. Inspect Field Photo Proofs</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ward officials post GPS-tagged field photos when a milestone completes. AI automatically checks geotag status & visual completion score.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
              <div className="p-1 rounded bg-amber-500/10 border border-amber-500/20">
                <Vote className="w-3.5 h-3.5" />
              </div>
              <span>3. Citizen Attest & Release Funds</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Verified local citizens vote to approve or dispute photo proof. Once threshold is reached, smart contracts release escrow funds directly to contractor!
            </p>
            <button
              onClick={onOpenCitizenKyc}
              className="text-[11px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 pt-1"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Verify Citizen KYC & Get Attestor Badge &rarr;</span>
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
