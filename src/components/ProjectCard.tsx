import React from 'react';
import { 
  Building2, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ExternalLink, 
  Coins, 
  Users, 
  Sparkles,
  Layers,
  Camera,
  ChevronRight
} from 'lucide-react';
import { Project, UserRole } from '../types';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
  role: UserRole;
  onOpenSubmitProof: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelectProject,
  role,
  onOpenSubmitProof,
}) => {
  // Compute progress
  const totalMilestones = project.milestones.length;
  const verifiedCount = project.milestones.filter(m => m.status === 'Verified').length;
  const pendingCount = project.milestones.filter(m => m.status === 'Proof Submitted').length;
  const disputedCount = project.milestones.filter(m => m.status === 'Disputed').length;

  const percentComplete = totalMilestones > 0 ? Math.round((verifiedCount / totalMilestones) * 100) : 0;

  // Find active milestone needing proof or attestation
  const activeMilestone = project.milestones.find(m => m.status === 'Proof Submitted' || m.status === 'Disputed') || project.milestones[0];

  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between group">
      
      {/* Top Banner & Category */}
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 border border-emerald-500/30">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-medium text-slate-300">{project.wardName}</span>
          </div>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onSelectProject(project)}
          className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors cursor-pointer line-clamp-2 leading-snug mb-2"
        >
          {project.title}
        </h3>

        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Budget & Fiscal Year */}
        <div className="bg-slate-950/90 rounded-xl p-3 border border-slate-800/80 mb-4 grid grid-cols-2 gap-2">
          <div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Allocated Budget</div>
            <div className="text-sm font-bold text-white mt-0.5">
              NPR {(project.totalBudgetNpr / 100000).toFixed(1)} Lakhs
            </div>
            <div className="text-[10px] text-emerald-400 font-mono">
              ~{project.totalBudgetSol} SOL
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Disbursed</div>
            <div className="text-sm font-bold text-emerald-400 mt-0.5">
              NPR {(project.disbursedBudgetNpr / 100000).toFixed(1)} Lakhs
            </div>
            <div className="text-[10px] text-slate-400">
              FY {project.fiscalYear}
            </div>
          </div>
        </div>

        {/* Milestone Steps Bar */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-slate-300">Milestone Progress ({verifiedCount}/{totalMilestones})</span>
            <span className="text-emerald-400 font-semibold">{percentComplete}%</span>
          </div>

          <div className="flex gap-1.5">
            {project.milestones.map((m, idx) => {
              let bg = 'bg-slate-800 border-slate-700';
              if (m.status === 'Verified') bg = 'bg-emerald-500 border-emerald-400';
              else if (m.status === 'Proof Submitted') bg = 'bg-sky-500 border-sky-400 animate-pulse';
              else if (m.status === 'Disputed') bg = 'bg-amber-500 border-amber-400';

              return (
                <div 
                  key={m.id}
                  title={`Milestone ${idx+1}: ${m.title} (${m.status})`}
                  className={`flex-1 h-2 rounded-full border ${bg} transition-all cursor-pointer`}
                  onClick={() => onSelectProject(project)}
                />
              );
            })}
          </div>
        </div>

        {/* Latest Milestone Proof Preview Thumbnail (if available) */}
        {activeMilestone && activeMilestone.proof && (
          <div 
            onClick={() => onSelectProject(project)}
            className="relative rounded-xl overflow-hidden border border-slate-800 group-hover:border-emerald-500/50 cursor-pointer transition-all mb-2"
          >
            <img 
              src={activeMilestone.proof.photoUrl} 
              alt={activeMilestone.title} 
              className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-3 flex flex-col justify-end">
              <div className="flex items-center justify-between text-[11px] text-white">
                <span className="font-semibold truncate pr-2">{activeMilestone.title}</span>
                {activeMilestone.status === 'Verified' && (
                  <span className="bg-emerald-600/90 text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                )}
                {activeMilestone.status === 'Proof Submitted' && (
                  <span className="bg-sky-600/90 text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Proof Posted
                  </span>
                )}
                {activeMilestone.status === 'Disputed' && (
                  <span className="bg-amber-600/90 text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Disputed
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Card Footer Actions */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-2">
        <button
          onClick={() => onSelectProject(project)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
        >
          <span>View Proofs & On-Chain Record</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        </button>

        {role === 'WARD_OFFICIAL' && (
          <button
            onClick={() => onOpenSubmitProof(project)}
            className="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Submit Proof</span>
          </button>
        )}
      </div>

    </div>
  );
};
