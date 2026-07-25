import React, { useState } from 'react';
import { X, Building2, Plus, Trash2, Coins, Sparkles, Layers } from 'lucide-react';
import { Ward, WardCategory } from '../types';

interface CreateProjectModalProps {
  wards: Ward[];
  onClose: () => void;
  onSubmitProject: (newProj: {
    wardId: string;
    title: string;
    description: string;
    category: WardCategory;
    totalBudgetNpr: number;
    contractorOrDept: string;
    fiscalYear: string;
    milestones: Array<{
      title: string;
      description: string;
      budgetAllocatedNpr: number;
      requiredAttestations: number;
    }>;
  }) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  wards,
  onClose,
  onSubmitProject,
}) => {
  const [wardId, setWardId] = useState<string>(wards[0]?.id || 'ward-ktm-04');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<WardCategory>('Infrastructure');
  const [totalBudgetNpr, setTotalBudgetNpr] = useState<number>(5000000);
  const [contractorOrDept, setContractorOrDept] = useState('');
  const [fiscalYear, setFiscalYear] = useState('2081/82');

  const [milestones, setMilestones] = useState<Array<{
    title: string;
    description: string;
    budgetAllocatedNpr: number;
    requiredAttestations: number;
  }>>([
    {
      title: 'Phase 1: Groundwork & Materials Supply',
      description: 'Initial site preparation, excavation, and raw material procurement.',
      budgetAllocatedNpr: 2000000,
      requiredAttestations: 3,
    },
    {
      title: 'Phase 2: Core Construction & Testing',
      description: 'Main structure installation and quality compliance test.',
      budgetAllocatedNpr: 3000000,
      requiredAttestations: 3,
    }
  ]);

  const handleAddMilestone = () => {
    setMilestones([
      ...milestones,
      {
        title: `Phase ${milestones.length + 1}: Final Handover`,
        description: 'Final structural audit and community handover.',
        budgetAllocatedNpr: 1000000,
        requiredAttestations: 3,
      }
    ]);
  };

  const handleRemoveMilestone = (idx: number) => {
    if (milestones.length <= 1) return;
    setMilestones(milestones.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !contractorOrDept.trim()) return;

    onSubmitProject({
      wardId,
      title,
      description,
      category,
      totalBudgetNpr,
      contractorOrDept,
      fiscalYear,
      milestones,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">Post Ward Budget Line Item on Solana</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Ward / Municipality</label>
              <select
                value={wardId}
                onChange={(e) => setWardId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
              >
                {wards.map((w) => (
                  <option key={w.id} value={w.id}>{w.name} ({w.municipality})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as WardCategory)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
              >
                <option value="Infrastructure">Infrastructure</option>
                <option value="Water & Sanitation">Water & Sanitation</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Energy">Energy</option>
                <option value="Environment">Environment</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Project Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Ward 4 Baluwatar Solar Water Kiosk & Tube Well"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white placeholder-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Project Scope & Description</label>
            <textarea
              required
              rows={2}
              placeholder="Provide technical specifications, location bounds, and targeted household impact..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white placeholder-slate-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Total Budget (NPR)</label>
              <input
                type="number"
                required
                min={100000}
                value={totalBudgetNpr}
                onChange={(e) => setTotalBudgetNpr(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Executing Contractor/Dept</label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Infrastructure / Ward Board"
                value={contractorOrDept}
                onChange={(e) => setContractorOrDept(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Fiscal Year</label>
              <input
                type="text"
                required
                value={fiscalYear}
                onChange={(e) => setFiscalYear(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
              />
            </div>
          </div>

          {/* Milestones Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300">Milestone Roadmap Targets ({milestones.length})</label>
              <button
                type="button"
                onClick={handleAddMilestone}
                className="text-xs text-emerald-400 font-semibold hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Milestone
              </button>
            </div>

            {milestones.map((m, idx) => (
              <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">Milestone #{idx + 1}</span>
                  {milestones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMilestone(idx)}
                      className="text-slate-500 hover:text-amber-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Milestone Title"
                    value={m.title}
                    onChange={(e) => {
                      const updated = [...milestones];
                      updated[idx].title = e.target.value;
                      setMilestones(updated);
                    }}
                    className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                  />

                  <input
                    type="number"
                    required
                    placeholder="Allocated NPR"
                    value={m.budgetAllocatedNpr}
                    onChange={(e) => {
                      const updated = [...milestones];
                      updated[idx].budgetAllocatedNpr = Number(e.target.value);
                      setMilestones(updated);
                    }}
                    className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Project & Init PDA</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
