import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ExternalLink, 
  MapPin, 
  Coins, 
  ShieldCheck, 
  Sparkles, 
  FileCheck2, 
  Users, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare,
  Lock,
  Layers,
  Building2,
  Share2
} from 'lucide-react';
import { Milestone, Project, UserRole, WalletState } from '../types';
import { UserReview } from './UserReview';
import { ProgressReportComments } from './ProgressReportComments';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  wallet: WalletState;
  onAttestMilestone: (milestoneId: string, type: 'VERIFY' | 'DISPUTE', comment: string) => void;
  onOpenMintBadge: () => void;
  onAddLog?: (logMemo: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  wallet,
  onAttestMilestone,
  onOpenMintBadge,
  onAddLog,
}) => {
  if (!project) return null;

  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(project.milestones[0]?.id || '');
  const [voteType, setVoteType] = useState<'VERIFY' | 'DISPUTE'>('VERIFY');
  const [commentText, setCommentText] = useState('');
  const [isSubmittingVote, setIsSubmittingVote] = useState(false);

  const activeMilestone = project.milestones.find(m => m.id === selectedMilestoneId) || project.milestones[0];

  const handleVoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setIsSubmittingVote(true);
    try {
      await onAttestMilestone(activeMilestone.id, voteType, commentText);
      setCommentText('');
    } finally {
      setIsSubmittingVote(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between gap-4 sticky top-0 bg-slate-900/95 backdrop-blur-md z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {project.category}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {project.municipality} • {project.wardName}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white">{project.title}</h2>
          </div>

          <button
            id="modal-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Allocation</div>
              <div className="text-lg font-bold text-white">NPR {(project.totalBudgetNpr / 100000).toFixed(1)} Lakhs</div>
              <div className="text-xs text-emerald-400 font-mono">~{project.totalBudgetSol} SOL</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Contractor / Dept</div>
              <div className="text-sm font-bold text-slate-200 truncate">{project.contractorOrDept}</div>
              <div className="text-xs text-slate-400">Fiscal Year {project.fiscalYear}</div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">On-Chain PDA Address</div>
              <div className="text-xs font-mono text-emerald-300 truncate">{project.pdaAddress}</div>
              <div className="text-[10px] text-slate-500">Seeds: ["project", ward_id, project_id]</div>
            </div>

          </div>

          {/* Horizontal Visual Timeline Axis & Phase Progression */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 shadow-inner">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Project Progression Axis</h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Horizontal phase roadmap and real-time escrow release status</p>
              </div>

              {/* Progress Summary Badge */}
              <div className="flex items-center gap-2 shrink-0 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Overall Progress:</span>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {Math.round((project.milestones.filter(m => m.status === 'Verified').length / (project.milestones.length || 1)) * 100)}% Verified
                </span>
              </div>
            </div>

            {/* Horizontal Timeline Track */}
            <div className="relative py-4 px-2 sm:px-6">
              
              {/* Connector Progress Track Line */}
              <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-1 bg-slate-800 rounded-full z-0 hidden sm:block">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-all duration-500 rounded-full"
                  style={{
                    width: `${
                      project.milestones.length <= 1 
                        ? 100 
                        : (project.milestones.findIndex(m => m.id === selectedMilestoneId) / (project.milestones.length - 1)) * 100
                    }%`
                  }}
                />
              </div>

              {/* Horizontal Milestone Phase Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2 relative z-10">
                {project.milestones.map((m, idx) => {
                  const isSelected = m.id === selectedMilestoneId;
                  const isVerified = m.status === 'Verified';
                  const isSubmitted = m.status === 'Proof Submitted';
                  const isDisputed = m.status === 'Disputed';

                  return (
                    <button
                      key={m.id}
                      id={`milestone-timeline-node-${m.id}`}
                      onClick={() => setSelectedMilestoneId(m.id)}
                      className={`flex sm:flex-col items-center sm:items-center text-left sm:text-center p-3 rounded-2xl border transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-slate-900 border-emerald-500 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-500/30'
                          : 'bg-slate-950/90 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                      }`}
                    >
                      {/* Node Icon Circle */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all mb-0 sm:mb-3 mr-3 sm:mr-0 ${
                        isVerified
                          ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                          : isSubmitted
                          ? 'bg-sky-500/20 text-sky-400 border-2 border-sky-400 animate-pulse'
                          : isDisputed
                          ? 'bg-amber-500/20 text-amber-400 border-2 border-amber-400'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {isVerified ? (
                          <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                        ) : isSubmitted ? (
                          <Clock className="w-5 h-5" />
                        ) : isDisputed ? (
                          <AlertTriangle className="w-5 h-5" />
                        ) : (
                          <span>0{m.order}</span>
                        )}
                      </div>

                      {/* Phase Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center sm:justify-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Phase {m.order}</span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                            isVerified ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            isSubmitted ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                            isDisputed ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {m.status}
                          </span>
                        </div>

                        <div className="text-xs font-bold text-white truncate max-w-full">
                          {m.title}
                        </div>

                        <div className="text-[10px] font-mono text-emerald-300/90 mt-1">
                          NPR {(m.budgetAllocatedNpr / 100000).toFixed(1)} Lakhs
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Active Milestone Detailed Proof View */}
          {activeMilestone && (
            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-5">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{activeMilestone.title}</h3>
                  <p className="text-xs text-slate-400">{activeMilestone.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    activeMilestone.status === 'Verified'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : activeMilestone.status === 'Proof Submitted'
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                      : activeMilestone.status === 'Disputed'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {activeMilestone.status}
                  </span>
                </div>
              </div>

              {/* Submitted Proof Photo & Hashes */}
              {activeMilestone.proof ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Proof Photo & Geotag */}
                  <div className="space-y-2">
                    <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 group">
                      <img 
                        src={activeMilestone.proof.photoUrl} 
                        alt="Milestone Proof" 
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute bottom-2 left-2 right-2 bg-slate-950/90 backdrop-blur-md p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{activeMilestone.proof.locationName}</span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">
                          {activeMilestone.proof.latitude.toFixed(4)}, {activeMilestone.proof.longitude.toFixed(4)}
                        </span>
                      </div>
                    </div>

                    {/* Hashes & On-chain Verification Links */}
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5 font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">IPFS CID:</span>
                        <span className="text-sky-400 truncate max-w-[200px]">{activeMilestone.proof.ipfsHash}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Arweave Tx:</span>
                        <span className="text-amber-400 truncate max-w-[200px]">{activeMilestone.proof.arweaveTx}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Solana Tx Sig:</span>
                        <span className="text-emerald-400 truncate max-w-[200px]">{activeMilestone.proof.solanaTxSignature.slice(0, 16)}...</span>
                      </div>
                    </div>
                  </div>

                  {/* Gemini AI Visual Verification Analysis */}
                  <div className="space-y-3">
                    <div className="bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-bold text-white">Gemini AI Proof Verification</span>
                        </div>
                        <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          {activeMilestone.proof.aiVerification?.confidenceScore || 90}% Match
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {activeMilestone.proof.aiVerification?.matchAnalysis || "Visual proof matches specifications."}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeMilestone.proof.aiVerification?.detectedFeatures.map((feat, idx) => (
                          <span key={idx} className="text-[10px] bg-slate-800 text-emerald-300 px-2 py-0.5 rounded border border-slate-700">
                            ✓ {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Attestation Consensus Meter */}
                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                        <span>Citizen Attestations Consensus</span>
                        <span>{activeMilestone.attestations.length} / {activeMilestone.requiredAttestations} Required Votes</span>
                      </div>

                      <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden flex">
                        <div 
                          className="bg-emerald-500 h-full" 
                          style={{ width: `${Math.min(100, (activeMilestone.attestations.filter(a => a.type === 'VERIFY').length / activeMilestone.requiredAttestations) * 100)}%` }}
                        />
                        <div 
                          className="bg-amber-500 h-full" 
                          style={{ width: `${Math.min(100, (activeMilestone.attestations.filter(a => a.type === 'DISPUTE').length / activeMilestone.requiredAttestations) * 100)}%` }}
                        />
                      </div>

                      <p className="text-[11px] text-slate-400">
                        N-of-M citizen confirmations trigger automatic on-chain status transition to VERIFIED.
                      </p>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="p-8 text-center bg-slate-900/60 rounded-xl border border-dashed border-slate-800">
                  <Clock className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No field completion proof photo uploaded yet for this milestone.</p>
                </div>
              )}

              {/* Citizen Attestation Form (Gated by Token Extensions Non-Transferable Badge) */}
              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-bold text-white">Cast Citizen Attestation</h4>
                  </div>
                  <span className="text-[11px] text-slate-400">Requires Non-Transferable Attestor Badge</span>
                </div>

                {wallet.hasAttestorBadge ? (
                  <form onSubmit={handleVoteSubmit} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVoteType('VERIFY')}
                        className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          voteType === 'VERIFY'
                            ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>VERIFY (Approve Milestone)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setVoteType('DISPUTE')}
                        className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          voteType === 'DISPUTE'
                            ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <ThumbsDown className="w-4 h-4" />
                        <span>DISPUTE (Flag Mismatch)</span>
                      </button>
                    </div>

                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write your on-site verification observation or inspection findings..."
                      rows={2}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none"
                    />

                    <button
                      type="submit"
                      disabled={isSubmittingVote || !commentText.trim()}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                    >
                      <FileCheck2 className="w-4 h-4" />
                      <span>{isSubmittingVote ? 'Signing Solana Attestation...' : 'Sign & Post On-Chain Attestation'}</span>
                    </button>
                  </form>
                ) : (
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5 justify-center sm:justify-start">
                        <Lock className="w-3.5 h-3.5 text-amber-400" />
                        <span>Attestor Badge Required</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        To prevent Sybil attacks, votes are gated by Solana Token Extensions Non-Transferable badges.
                      </p>
                    </div>

                    <button
                      onClick={onOpenMintBadge}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all shrink-0"
                    >
                      Mint Non-Transferable Badge
                    </button>
                  </div>
                )}

              </div>

              {/* Existing Attestations Feed */}
              {activeMilestone.attestations.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    On-Chain Attestation Records ({activeMilestone.attestations.length})
                  </h4>

                  <div className="space-y-2">
                    {activeMilestone.attestations.map((att) => (
                      <div key={att.id} className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              att.type === 'VERIFY' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                            }`}>
                              {att.type}
                            </span>
                            <span className="font-mono text-slate-400 text-[11px]">{att.attestorBadgeId}</span>
                          </div>
                          <span className="text-[10px] text-slate-500">{att.timestamp}</span>
                        </div>

                        <p className="text-slate-300 text-xs">{att.comment}</p>

                        <div className="text-[10px] font-mono text-emerald-400/80 truncate">
                          Tx: {att.solanaTxSignature}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Progress Report Comments for Active Milestone */}
              <ProgressReportComments 
                milestoneId={activeMilestone.id} 
                milestoneTitle={activeMilestone.title} 
                wallet={wallet} 
                onAddLog={onAddLog} 
              />

            </div>
          )}

          {/* Citizen Reviews & Feedback Section */}
          <UserReview project={project} wallet={wallet} onAddLog={onAddLog} />

        </div>

      </div>
    </div>
  );
};
