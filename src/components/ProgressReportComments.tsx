import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  ThumbsUp, 
  ShieldCheck, 
  CheckCircle2, 
  Award, 
  Sparkles,
  FileText,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WalletState } from '../types';
import { generateSolanaSignature } from '../lib/solanaSim';

export interface ProgressCommentItem {
  id: string;
  milestoneId: string;
  citizenName: string;
  civicHandle: string;
  civicRank: string;
  avatarUrl: string;
  comment: string;
  timestamp: string;
  upvotes: number;
  solanaTxSignature: string;
  isVerified: boolean;
}

const INITIAL_PROGRESS_COMMENTS: Record<string, ProgressCommentItem[]> = {
  'm-1': [
    {
      id: 'pc-1',
      milestoneId: 'm-1',
      citizenName: 'Aarav Sharma',
      civicHandle: '@aarav_ward4',
      civicRank: 'Lead Infrastructure Auditor',
      avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
      comment: 'Inspected the excavated trench depth at Baluwatar. The 1200mm RCC pipe alignment complies with the municipal storm drainage specification.',
      timestamp: '3 hours ago',
      upvotes: 14,
      solanaTxSignature: '5K2xM91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3dE4f',
      isVerified: true,
    },
    {
      id: 'pc-2',
      milestoneId: 'm-1',
      citizenName: 'Sunita Shrestha',
      civicHandle: '@sunita_baluwatar',
      civicRank: 'Verified Resident',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      comment: 'Contractor completed backfilling and soil compaction on time. Traffic flow restored smoothly during peak evening hours.',
      timestamp: '1 day ago',
      upvotes: 8,
      solanaTxSignature: '3N8pL92yJ7uA0LyoK3mP8rQ6sT2uV4wX0yZ1aB2cC3d',
      isVerified: true,
    }
  ]
};

interface ProgressReportCommentsProps {
  milestoneId: string;
  milestoneTitle: string;
  wallet: WalletState;
  onAddLog?: (logMemo: string) => void;
}

export const ProgressReportComments: React.FC<ProgressReportCommentsProps> = ({
  milestoneId,
  milestoneTitle,
  wallet,
  onAddLog
}) => {
  const [comments, setComments] = useState<ProgressCommentItem[]>(() => {
    return INITIAL_PROGRESS_COMMENTS[milestoneId] || [
      {
        id: `pc-init-${milestoneId}`,
        milestoneId,
        citizenName: 'Aarav Sharma',
        civicHandle: '@aarav_ward_auditor',
        civicRank: 'Lead Infrastructure Auditor',
        avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
        comment: `Verified progress report parameters for "${milestoneTitle}". Material testing certificates and field photos uploaded to IPFS.`,
        timestamp: '4 hours ago',
        upvotes: 11,
        solanaTxSignature: generateSolanaSignature(),
        isVerified: true,
      }
    ];
  });

  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeIdentity = wallet.civicIdentity || {
    citizenName: 'Aarav Sharma',
    civicHandle: '@aarav_ward_citizen',
    civicIdentityId: 'CIVIC-NP-2081-88410',
    civicRank: 'Verified Citizen',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    nagarikKycId: 'NAGARIK-2081-99410',
    wardName: 'Ward 4',
    district: 'Kathmandu',
    verifiedAt: '2081-04-12 BS',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const txSig = generateSolanaSignature();
      const item: ProgressCommentItem = {
        id: `pc-${Date.now()}`,
        milestoneId,
        citizenName: activeIdentity.citizenName,
        civicHandle: activeIdentity.civicHandle,
        civicRank: activeIdentity.civicRank || 'Verified Resident',
        avatarUrl: activeIdentity.avatarUrl,
        comment: newComment.trim(),
        timestamp: 'Just now',
        upvotes: 1,
        solanaTxSignature: txSig,
        isVerified: true,
      };

      setComments([item, ...comments]);
      setNewComment('');
      setIsSubmitting(false);

      if (onAddLog) {
        onAddLog(`Progress Report Comment posted for "${milestoneTitle}" by ${activeIdentity.citizenName}: "${item.comment.slice(0, 45)}..."`);
      }

      confetti({ particleCount: 50, spread: 60 });
    }, 500);
  };

  const handleUpvote = (id: string) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, upvotes: c.upvotes + 1 } : c));
  };

  return (
    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Progress Report Citizen Comments ({comments.length})
          </h4>
        </div>
        <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          On-Chain Audited
        </span>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          <img 
            src={activeIdentity.avatarUrl} 
            alt={activeIdentity.citizenName} 
            className="w-7 h-7 rounded-lg object-cover border border-emerald-500 shrink-0" 
          />
          <div className="text-[11px]">
            <span className="font-bold text-slate-200">{activeIdentity.citizenName}</span>
            <span className="text-slate-500 font-mono ml-2">({activeIdentity.civicRank || 'Verified Resident'})</span>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={`Add field observation on "${milestoneTitle}"...`}
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting || !newComment.trim()}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Posting...' : 'Comment'}</span>
          </button>
        </div>
      </form>

      {/* List of Progress Report Comments */}
      <div className="space-y-2.5 pt-1">
        {comments.map((c) => (
          <div key={c.id} className="bg-slate-900 p-3 rounded-xl border border-slate-800/80 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <img src={c.avatarUrl} alt={c.citizenName} className="w-6 h-6 rounded-md object-cover border border-slate-700" />
                <span className="font-bold text-slate-100">{c.citizenName}</span>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                  {c.civicRank}
                </span>
                {c.isVerified && (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                )}
              </div>
              <span className="text-[10px] text-slate-500">{c.timestamp}</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pl-8">{c.comment}</p>

            <div className="flex items-center justify-between pt-1 border-t border-slate-800/50 pl-8 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => handleUpvote(c.id)}
                className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                <ThumbsUp className="w-3 h-3" />
                <span>Helpful ({c.upvotes})</span>
              </button>

              <span className="text-emerald-400/80 truncate max-w-[180px]">
                Tx: {c.solanaTxSignature.slice(0, 14)}...
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
