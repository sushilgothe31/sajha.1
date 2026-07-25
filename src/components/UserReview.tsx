import React, { useState } from 'react';
import { 
  MessageSquare, 
  Star, 
  ThumbsUp, 
  Send, 
  UserCheck, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  Lock, 
  User, 
  Filter,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Project, WalletState } from '../types';
import { generateSolanaSignature } from '../lib/solanaSim';

export interface ProjectReviewItem {
  id: string;
  projectId: string;
  citizenName: string;
  civicHandle: string;
  civicIdentityId: string;
  civicRank: string;
  avatarUrl: string;
  rating: number;
  title: string;
  comment: string;
  timestamp: string;
  upvotes: number;
  solanaTxSignature?: string;
  isVerifiedCitizen: boolean;
  isUserSubmission?: boolean;
}

const INITIAL_PROJECT_REVIEWS: ProjectReviewItem[] = [
  {
    id: 'pr-1',
    projectId: 'proj-ktm-01',
    citizenName: 'Aarav Sharma',
    civicHandle: '@aarav_ward4',
    civicIdentityId: 'CIVIC-NP-2081-88410',
    civicRank: 'Lead Infrastructure Auditor',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'High quality drainage network & smooth gravel layer',
    comment: 'Inspected the Baluwatar Marg road section during monsoon rain. The new RCC drainage pipe culverts completely eliminated waterlogging near the ward office.',
    timestamp: '2 hours ago',
    upvotes: 18,
    solanaTxSignature: '5K2xM91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3dE4f',
    isVerifiedCitizen: true,
  },
  {
    id: 'pr-2',
    projectId: 'proj-ktm-01',
    citizenName: 'Sunita Shrestha',
    civicHandle: '@sunita_baluwatar',
    civicIdentityId: 'CIVIC-NP-2081-44219',
    civicRank: 'Verified Citizen',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 4,
    title: 'Noticeable improvement, request speedy sidewalk paving',
    comment: 'The road widening and storm drain installation are completed as per schedule. Please ensure the tactile tiles for blind pedestrians are installed next.',
    timestamp: '1 day ago',
    upvotes: 12,
    solanaTxSignature: '3N8pL92yJ7uA0LyoK3mP8rQ6sT2uV4wX0yZ1aB2cC3d',
    isVerifiedCitizen: true,
  },
  {
    id: 'pr-3',
    projectId: 'proj-bkp-01',
    citizenName: 'Sujan Kawan',
    civicHandle: '@sujan_bkp_ward2',
    civicIdentityId: 'CIVIC-NP-2081-91022',
    civicRank: 'Lead Health Attestor',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'Khwopa Hospital MRI & 20-bed ICU upgrade is operational!',
    comment: 'Verified the delivery and installation of the Siemens 1.5T MRI unit and ICU patient monitors at Khwopa Hospital. Municipal budget allocation well spent.',
    timestamp: '3 hours ago',
    upvotes: 24,
    solanaTxSignature: '8P2qR7tU3vW5xY1zA2bC3dE4f5G6hJ7kL9mN0pQ1',
    isVerifiedCitizen: true,
  },
  {
    id: 'pr-4',
    projectId: 'proj-bkp-02',
    citizenName: 'Prashant Prajapati',
    civicHandle: '@prashant_heritage',
    civicIdentityId: 'CIVIC-NP-2081-33104',
    civicRank: 'Heritage Watch Resident',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'Authentic Dachhapa brick paving & stone conservation',
    comment: 'Traditional Newari woodcarvers and masons used authentic local lime-surkhi mortar and hand-carved terracotta bricks for the Durbar Square corridor.',
    timestamp: '5 hours ago',
    upvotes: 19,
    solanaTxSignature: '2M9xK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3dE4f5G',
    isVerifiedCitizen: true,
  }
];

interface UserReviewProps {
  project: Project;
  wallet: WalletState;
  onAddLog?: (logMemo: string) => void;
}

export const UserReview: React.FC<UserReviewProps> = ({ project, wallet, onAddLog }) => {
  const [reviews, setReviews] = useState<ProjectReviewItem[]>(() => {
    // Return sample reviews or matching project reviews
    const filtered = INITIAL_PROJECT_REVIEWS.filter(r => r.projectId === project.id);
    if (filtered.length > 0) return filtered;
    
    // Default fallback review for projects without specific static mock
    return [
      {
        id: `pr-generic-${project.id}`,
        projectId: project.id,
        citizenName: 'Aarav Sharma',
        civicHandle: '@aarav_ward_resident',
        civicIdentityId: 'CIVIC-NP-2081-88410',
        civicRank: 'Lead Infrastructure Auditor',
        avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        title: `Verified execution for ${project.title}`,
        comment: `On-site field verification conducted for ${project.municipality}. Materials and progress align with public ledger specifications.`,
        timestamp: '1 day ago',
        upvotes: 15,
        solanaTxSignature: generateSolanaSignature(),
        isVerifiedCitizen: true,
      }
    ];
  });

  const [rating, setRating] = useState<number>(5);
  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [filterRating, setFilterRating] = useState<number>(0);

  const activeIdentity = wallet.civicIdentity || {
    citizenName: 'Aarav Sharma',
    civicHandle: '@aarav_ward_citizen',
    civicIdentityId: 'CIVIC-NP-2081-88410',
    civicRank: 'Verified Citizen',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    nagarikKycId: 'NAGARIK-2081-99410',
    wardName: project.wardName,
    district: 'Kathmandu',
    verifiedAt: '2081-04-12 BS',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const txSig = generateSolanaSignature();
      const newReview: ProjectReviewItem = {
        id: `pr-${Date.now()}`,
        projectId: project.id,
        citizenName: activeIdentity.citizenName,
        civicHandle: activeIdentity.civicHandle,
        civicIdentityId: activeIdentity.civicIdentityId,
        civicRank: activeIdentity.civicRank || 'Verified Citizen',
        avatarUrl: activeIdentity.avatarUrl,
        rating,
        title: title.trim(),
        comment: comment.trim(),
        timestamp: 'Just now',
        upvotes: 1,
        solanaTxSignature: txSig,
        isVerifiedCitizen: true,
        isUserSubmission: true,
      };

      setReviews([newReview, ...reviews]);
      setTitle('');
      setComment('');
      setIsSubmitting(false);

      if (onAddLog) {
        onAddLog(`Anchored Citizen Review for "${project.title}" on Solana (${activeIdentity.civicRank}): "${newReview.title}"`);
      }

      confetti({ particleCount: 65, spread: 70 });
    }, 600);
  };

  const handleUpvote = (id: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r));
  };

  const displayedReviews = reviews.filter(r => filterRating === 0 || r.rating === filterRating);
  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)).toFixed(1);

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 space-y-6">
      
      {/* Component Title & Summary Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Verified Citizen Feedback & Reviews</h3>
            <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
              Solana Anchored
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Public inspections and citizen comments recorded on-chain alongside civic identity ranks.
          </p>
        </div>

        {/* Rating Summary Pill */}
        <div className="flex items-center gap-3 bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 shrink-0">
          <div className="text-right">
            <div className="flex items-center gap-1 justify-end">
              <span className="text-lg font-black text-amber-400 font-mono">{avgRating}</span>
              <div className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div className="text-[10px] text-slate-400">{reviews.length} Citizen Submissions</div>
          </div>
        </div>
      </div>

      {/* Review Submission Form Card */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img 
              src={activeIdentity.avatarUrl} 
              alt={activeIdentity.citizenName} 
              className="w-9 h-9 rounded-xl object-cover border border-emerald-500 shrink-0" 
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-xs">{activeIdentity.citizenName}</span>
                <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-400" />
                  <span>{activeIdentity.civicRank || 'Verified Citizen'}</span>
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{activeIdentity.civicHandle} • {activeIdentity.civicIdentityId}</span>
            </div>
          </div>

          <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 hidden sm:flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5" />
            <span>KYC Verified</span>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          
          {/* Star Rating Bar */}
          <div className="flex items-center gap-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-300 font-semibold">Your Rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125 cursor-pointer"
                >
                  <Star className={`w-5 h-5 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                </button>
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-amber-400 ml-auto">{rating} / 5 Stars</span>
          </div>

          {/* Title Input */}
          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">Feedback Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Verified site progress, smooth asphalt quality..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
              required
            />
          </div>

          {/* Comment Area */}
          <div>
            <label className="text-[11px] font-bold text-slate-300 block mb-1">Text-Based Citizen Inspection / Feedback *</label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write detailed field observations, ward citizen perspectives, or suggestions for this project..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !comment.trim()}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:opacity-50 text-slate-950 font-black text-xs shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Anchoring Citizen Review on Solana Devnet...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Post Verified Feedback with Civic Identity</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Reviews List & Filter Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <span>Posted Citizen Reviews ({reviews.length})</span>
          </h4>

          {/* Filter By Rating */}
          <div className="flex items-center gap-1 text-xs">
            <span className="text-slate-400 text-[11px]">Filter:</span>
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(Number(e.target.value))}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value={0}>All Stars</option>
              <option value={5}>5 Stars Only</option>
              <option value={4}>4 Stars Only</option>
              <option value={3}>3 Stars & below</option>
            </select>
          </div>
        </div>

        {/* Review Cards */}
        <div className="space-y-3">
          {displayedReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 hover:border-slate-700 transition-all"
            >
              {/* Reviewer Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img 
                    src={rev.avatarUrl} 
                    alt={rev.citizenName} 
                    className="w-10 h-10 rounded-xl object-cover border border-slate-800 shrink-0" 
                  />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-white text-xs">{rev.citizenName}</span>
                      
                      {/* Civic Rank Badge */}
                      <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Award className="w-3 h-3 text-amber-400" />
                        <span>{rev.civicRank}</span>
                      </span>

                      {rev.isVerifiedCitizen && (
                        <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          <span>Verified Citizen</span>
                        </span>
                      )}
                    </div>
                    
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                      {rev.civicHandle} • ID: {rev.civicIdentityId} • {rev.timestamp}
                    </div>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex text-amber-400 shrink-0">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} />
                  ))}
                </div>
              </div>

              {/* Review Content */}
              <div>
                <h5 className="font-bold text-slate-100 text-xs mb-1">{rev.title}</h5>
                <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
              </div>

              {/* Card Footer: Upvotes & Solana Tx Signature */}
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
                  <span className="font-mono text-[10px] text-slate-500 flex items-center gap-1 truncate max-w-[220px]">
                    <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">Tx: {rev.solanaTxSignature.slice(0, 14)}...</span>
                  </span>
                )}
              </div>

            </div>
          ))}

          {displayedReviews.length === 0 && (
            <div className="p-6 text-center bg-slate-950 rounded-xl border border-dashed border-slate-800 text-slate-500 text-xs">
              No reviews matching this filter yet. Be the first verified citizen to post feedback above!
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
