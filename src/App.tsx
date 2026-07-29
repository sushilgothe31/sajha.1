import React, { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { StatsBanner } from './components/StatsBanner';
import { WardExplorer } from './components/WardExplorer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CreateProjectModal } from './components/CreateProjectModal';
import { SubmitProofModal } from './components/SubmitProofModal';
import { AttestorBadgeModal } from './components/AttestorBadgeModal';
import { CitizenVerificationModal } from './components/CitizenVerificationModal';
import { BhaktapurBudgetModal } from './components/BhaktapurBudgetModal';
import { SolanaInspector } from './components/SolanaInspector';
import { MapView } from './components/MapView';
import { ReadmeViewerModal } from './components/ReadmeViewerModal';
import { WalletBackupModal } from './components/WalletBackupModal';
import { WalletConnectModal } from './components/WalletConnectModal';
import { SajhaLogo } from './components/SajhaLogo';
import { HomeView } from './components/HomeView';

import { INITIAL_WARDS, INITIAL_PROJECTS } from './data/initialData';
import { Project, Ward, WalletState, UserRole, SolanaLogEntry } from './types';
import { 
  DEMO_KEYS, 
  deriveProjectPDA, 
  deriveMilestonePDA, 
  deriveAttestationPDA, 
  createTransactionEntry, 
  generateSolanaSignature 
} from './lib/solanaSim';
import { buildMetadataPayload } from './lib/ipfsSim';
import confetti from 'canvas-confetti';

export default function App() {
  const [wards, setWards] = useState<Ward[]>(INITIAL_WARDS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [selectedWardId, setSelectedWardId] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'HOME' | 'EXPLORE' | 'MAP' | 'SOLANA_INSPECTOR' | 'README'>('HOME');

  // Wallet State
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: true,
    pubkey: DEMO_KEYS.citizenAttestor.publicKey.toBase58(),
    solBalance: 14.8,
    role: 'VERIFIED_ATTESTOR',
    hasAttestorBadge: true,
    attestorBadgeMint: 'BadgeExt11111111111111111111111111111111111',
    civicIdentity: {
      citizenName: 'Aarav Sharma',
      civicIdentityId: 'CIVIC-NP-2081-88410',
      civicHandle: '@aarav_bhaktapur_ward2',
      civicRank: 'Level 2 Verified Ward Attestor',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      nagarikKycId: 'NAGARIK-2081-99410',
      wardName: 'Bhaktapur Ward No. 2 (Byasi)',
      district: 'Bhaktapur',
      verifiedAt: '2081-04-12 BS',
    }
  });

  // Modal States
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [projectForProof, setProjectForProof] = useState<Project | null>(null);
  const [isMintBadgeOpen, setIsMintBadgeOpen] = useState(false);
  const [isCitizenVerificationOpen, setIsCitizenVerificationOpen] = useState(false);
  const [isBhaktapurBudgetOpen, setIsBhaktapurBudgetOpen] = useState(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  // AI Brief
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [aiSummaryText, setAiSummaryText] = useState<string>('');
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  // Solana Logs
  const [solanaLogs, setSolanaLogs] = useState<SolanaLogEntry[]>([
    createTransactionEntry('create_project', ['W4ktm92xK8v...', '8xQ1MzpL4nQ...'], 'Initialized Project: Gairidhara Road Asphalt', 28491000),
    createTransactionEntry('post_milestone', ['8xQ1MzpL4nQ...', 'M1ktm011aA2...'], 'Posted Milestone 1: Excavation & RC Pipes', 28491010),
    createTransactionEntry('submit_proof', ['M1ktm011aA2...', 'ipfs://QmXyZ9a...'], 'Anchored Geotagged Field Photo Proof', 28491023),
    createTransactionEntry('attest', ['M1ktm011aA2...', 'Badge-KTM-0042'], 'Citizen Vote: VERIFY (Approved Milestone 1)', 28491050),
  ]);

  // Connect/Toggle Wallet
  const handleConnectWallet = () => {
    setIsWalletModalOpen(true);
  };

  // Select Wallet Provider
  const handleSelectWallet = (walletName: string, pubkey: string, walletType: string) => {
    setWallet(prev => ({
      ...prev,
      isConnected: true,
      pubkey,
      solBalance: prev.solBalance > 0 ? prev.solBalance : 14.8,
    }));

    const newLog = createTransactionEntry(
      'mint_badge',
      [pubkey, walletName],
      `Connected Wallet Session: ${walletName} (${walletType})`,
      29402400
    );
    setSolanaLogs([newLog, ...solanaLogs]);
  };

  // Switch Role
  const handleRoleChange = (newRole: UserRole) => {
    setWallet(prev => ({
      ...prev,
      role: newRole,
      pubkey: newRole === 'WARD_OFFICIAL' 
        ? DEMO_KEYS.wardOfficial.publicKey.toBase58()
        : newRole === 'SOLANA_AUDITOR'
        ? DEMO_KEYS.auditor.publicKey.toBase58()
        : DEMO_KEYS.citizenAttestor.publicKey.toBase58()
    }));
  };

  // Ward Official: Post New Project
  const handleCreateProject = (newProjData: any) => {
    const wardObj = wards.find(w => w.id === newProjData.wardId) || wards[0];
    const newProjId = `proj-${Date.now()}`;
    const [pda] = deriveProjectPDA(wardObj.id, newProjId);

    const createdMilestones = newProjData.milestones.map((m: any, idx: number) => {
      const [mPda] = deriveMilestonePDA(pda, idx + 1);
      return {
        id: `ms-${newProjId}-${idx + 1}`,
        projectId: newProjId,
        order: idx + 1,
        title: m.title,
        description: m.description,
        budgetAllocatedNpr: m.budgetAllocatedNpr,
        budgetAllocatedSol: Math.round(m.budgetAllocatedNpr / 20000),
        status: 'Pending' as const,
        pdaAddress: mPda.toBase58(),
        requiredAttestations: m.requiredAttestations || 3,
        attestations: [],
      };
    });

    const newProject: Project = {
      id: newProjId,
      wardId: wardObj.id,
      wardName: wardObj.name,
      municipality: wardObj.municipality,
      title: newProjData.title,
      description: newProjData.description,
      category: newProjData.category,
      totalBudgetNpr: newProjData.totalBudgetNpr,
      totalBudgetSol: Math.round(newProjData.totalBudgetNpr / 20000),
      disbursedBudgetNpr: 0,
      fiscalYear: newProjData.fiscalYear || '2081/82',
      contractorOrDept: newProjData.contractorOrDept,
      pdaAddress: pda.toBase58(),
      createdAt: new Date().toISOString().split('T')[0],
      latitude: wardObj.id.includes('ktm') ? 27.7215 : wardObj.id.includes('pkr') ? 28.2120 : 26.7280,
      longitude: wardObj.id.includes('ktm') ? 85.3284 : wardObj.id.includes('pkr') ? 83.9855 : 85.9250,
      milestones: createdMilestones,
    };

    setProjects([newProject, ...projects]);

    // Add Solana Transaction Log
    const newLog = createTransactionEntry(
      'create_project',
      [wardObj.wardPubkey, pda.toBase58()],
      `Created Project On-Chain: ${newProject.title}`,
      29401820
    );
    setSolanaLogs([newLog, ...solanaLogs]);

    confetti({ particleCount: 60, spread: 70 });
  };

  // Ward Official: Submit Proof
  const handleSubmitProof = (milestoneId: string, proofInput: any) => {
    const payload = buildMetadataPayload(
      proofInput.locationName,
      proofInput.latitude,
      proofInput.longitude,
      proofInput.locationName,
      proofInput.photoUrl,
      wallet.pubkey
    );

    const txSig = generateSolanaSignature();

    setProjects(prevProjects => prevProjects.map(proj => {
      const milestoneIndex = proj.milestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex === -1) return proj;

      const updatedMilestones = [...proj.milestones];
      const targetM = updatedMilestones[milestoneIndex];

      updatedMilestones[milestoneIndex] = {
        ...targetM,
        status: 'Proof Submitted',
        proof: {
          id: `proof-${Date.now()}`,
          milestoneId,
          submittedBy: 'Ward Official / Engineer',
          submittedAt: new Date().toISOString().split('T')[0],
          photoUrl: proofInput.photoUrl,
          ipfsHash: payload.cid,
          arweaveTx: payload.arweaveTx,
          solanaTxSignature: txSig,
          slot: 29402100,
          latitude: proofInput.latitude,
          longitude: proofInput.longitude,
          locationName: proofInput.locationName,
          notes: proofInput.notes,
          aiVerification: proofInput.aiVerification,
        },
      };

      return {
        ...proj,
        milestones: updatedMilestones,
      };
    }));

    // Update log
    const newLog = createTransactionEntry(
      'submit_proof',
      [milestoneId, payload.cid],
      `Anchored Field Photo Proof: IPFS ${payload.cid.slice(0, 16)}...`,
      29402100
    );
    setSolanaLogs([newLog, ...solanaLogs]);

    confetti({ particleCount: 50, spread: 60 });
  };

  // Verified Attestor: Cast Vote
  const handleAttestMilestone = (milestoneId: string, type: 'VERIFY' | 'DISPUTE', comment: string) => {
    const txSig = generateSolanaSignature();

    setProjects(prevProjects => prevProjects.map(proj => {
      const milestoneIndex = proj.milestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex === -1) return proj;

      const updatedMilestones = [...proj.milestones];
      const targetM = updatedMilestones[milestoneIndex];

      const newAttestation = {
        id: `att-${Date.now()}`,
        milestoneId,
        attestorPubkey: wallet.pubkey,
        attestorBadgeId: `Badge-${wallet.pubkey.slice(0, 6)}`,
        type,
        comment,
        timestamp: new Date().toISOString().split('T')[0],
        solanaTxSignature: txSig,
      };

      const allAttestations = [...targetM.attestations, newAttestation];
      const verifyVotes = allAttestations.filter(a => a.type === 'VERIFY').length;
      const disputeVotes = allAttestations.filter(a => a.type === 'DISPUTE').length;

      let newStatus = targetM.status;
      let addedDisbursed = 0;

      if (disputeVotes >= 2) {
        newStatus = 'Disputed';
      } else if (verifyVotes >= targetM.requiredAttestations) {
        newStatus = 'Verified';
        addedDisbursed = targetM.budgetAllocatedNpr;
      }

      updatedMilestones[milestoneIndex] = {
        ...targetM,
        status: newStatus,
        attestations: allAttestations,
      };

      return {
        ...proj,
        disbursedBudgetNpr: proj.disbursedBudgetNpr + addedDisbursed,
        milestones: updatedMilestones,
      };
    }));

    // Add log
    const newLog = createTransactionEntry(
      'attest',
      [milestoneId, wallet.pubkey.slice(0, 10)],
      `Citizen Attestation: ${type} - "${comment.slice(0, 30)}..."`,
      29402150
    );
    setSolanaLogs([newLog, ...solanaLogs]);

    confetti({ particleCount: 50, spread: 60 });
  };

  // Gemini AI Executive Brief Generation
  const handleAiGenerateSummary = async (wardName: string) => {
    setIsGeneratingSummary(true);
    try {
      const relevantProjects = selectedWardId === 'ALL'
        ? projects
        : projects.filter(p => p.wardId === selectedWardId);

      const res = await fetch('/api/ai/budget-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wardName,
          projects: relevantProjects.map(p => ({
            title: p.title,
            category: p.category,
            totalNpr: p.totalBudgetNpr,
            disbursedNpr: p.disbursedBudgetNpr,
            milestones: p.milestones.map(m => ({ title: m.title, status: m.status }))
          }))
        }),
      });

      const data = await res.json();
      setAiSummaryText(data.summary || `Ward Audit Brief for ${wardName}: All active municipal line items recorded on Solana.`);
    } catch {
      setAiSummaryText(`Ward Audit Brief for ${wardName}: All line items backed by geotagged IPFS photo proofs and N-of-M citizen attestations.`);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Navigation */}
      <Header
        wallet={wallet}
        onConnectWallet={handleConnectWallet}
        onRoleChange={handleRoleChange}
        selectedWardId={selectedWardId}
        onWardChange={setSelectedWardId}
        wards={wards}
        projects={projects}
        onSelectProject={(proj) => setSelectedProject(proj)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenMintBadge={() => setIsMintBadgeOpen(true)}
        onOpenCitizenVerification={() => setIsCitizenVerificationOpen(true)}
        onOpenBhaktapurBudget={() => setIsBhaktapurBudgetOpen(true)}
        onOpenBackupModal={() => setIsBackupModalOpen(true)}
        globalSearchQuery={globalSearchQuery}
        onGlobalSearchChange={setGlobalSearchQuery}
      />

      {/* KPI Stats Banner (Visible on Dashboard View) */}
      {activeTab === 'EXPLORE' && (
        <StatsBanner 
          projects={projects} 
          wards={wards} 
          selectedWardId={selectedWardId} 
          onWardChange={setSelectedWardId} 
        />
      )}

      {/* Main View Area */}
      <main className="flex-1 pb-20 lg:pb-0">
        {activeTab === 'HOME' && (
          <HomeView
            wallet={wallet}
            onConnectWallet={handleConnectWallet}
            onRoleChange={handleRoleChange}
            onOpenCitizenVerification={() => setIsCitizenVerificationOpen(true)}
            onOpenBhaktapurBudget={() => setIsBhaktapurBudgetOpen(true)}
            onOpenBackupModal={() => setIsBackupModalOpen(true)}
            onNavigate={(tab) => setActiveTab(tab)}
            projects={projects}
            wards={wards}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
        )}

        {activeTab === 'EXPLORE' && (
          <WardExplorer
            projects={projects}
            wards={wards}
            selectedWardId={selectedWardId}
            onSelectWard={setSelectedWardId}
            onSelectProject={setSelectedProject}
            role={wallet.role}
            onRoleChange={handleRoleChange}
            onOpenCreateProject={() => setIsCreateProjectOpen(true)}
            onOpenSubmitProof={(proj) => {
              setProjectForProof(proj);
            }}
            onAiGenerateSummary={handleAiGenerateSummary}
            onOpenBhaktapurBudget={() => setIsBhaktapurBudgetOpen(true)}
            onOpenCitizenVerification={() => setIsCitizenVerificationOpen(true)}
            aiSummaryText={aiSummaryText}
            isGeneratingSummary={isGeneratingSummary}
            globalSearchQuery={globalSearchQuery}
            onGlobalSearchChange={setGlobalSearchQuery}
          />
        )}

        {activeTab === 'MAP' && (
          <MapView
            projects={projects}
            wards={wards}
            onSelectProject={setSelectedProject}
          />
        )}

        {activeTab === 'SOLANA_INSPECTOR' && (
          <SolanaInspector logs={solanaLogs} />
        )}

        {activeTab === 'README' && (
          <ReadmeViewerModal />
        )}
      </main>

      {/* Modals */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          wallet={wallet}
          onAttestMilestone={(mId, type, comment) => {
            handleAttestMilestone(mId, type, comment);
            const updated = projects.find(p => p.id === selectedProject.id);
            if (updated) setSelectedProject({ ...updated });
          }}
          onOpenMintBadge={() => {
            setSelectedProject(null);
            setIsMintBadgeOpen(true);
          }}
          onAddLog={(memo) => {
            const newLog = createTransactionEntry(
              'attest',
              [wallet.pubkey, selectedProject.id],
              memo,
              29402260
            );
            setSolanaLogs([newLog, ...solanaLogs]);
          }}
        />
      )}

      {isCreateProjectOpen && (
        <CreateProjectModal
          wards={wards}
          onClose={() => setIsCreateProjectOpen(false)}
          onSubmitProject={handleCreateProject}
        />
      )}

      {projectForProof && (
        <SubmitProofModal
          project={projectForProof}
          onClose={() => setProjectForProof(null)}
          onSubmitProof={(mId, proofData) => {
            handleSubmitProof(mId, proofData);
            setProjectForProof(null);
          }}
        />
      )}

      {isMintBadgeOpen && (
        <AttestorBadgeModal
          wallet={wallet}
          wards={wards}
          onClose={() => setIsMintBadgeOpen(false)}
          onMintSuccess={(mintAddr) => {
            setWallet(prev => ({
              ...prev,
              hasAttestorBadge: true,
              attestorBadgeMint: mintAddr,
            }));
          }}
        />
      )}

      {isCitizenVerificationOpen && (
        <CitizenVerificationModal
          wallet={wallet}
          wards={wards}
          onClose={() => setIsCitizenVerificationOpen(false)}
          onVerificationSuccess={(verifiedData) => {
            const cleanName = verifiedData.fullName.trim() || 'Aarav Sharma';
            const handleSlug = cleanName.toLowerCase().replace(/\s+/g, '_');
            const wardObj = wards.find(w => w.id === verifiedData.wardId);
            const wardLabel = wardObj ? wardObj.name : `Ward No. ${verifiedData.wardNo}`;

            const newIdentity = {
              citizenName: cleanName,
              civicIdentityId: `CIVIC-NP-2081-${Math.floor(10000 + Math.random() * 90000)}`,
              civicHandle: `@${handleSlug}_${(verifiedData.district || 'bhaktapur').toLowerCase()}`,
              civicRank: 'Level 2 Verified Ward Attestor',
              avatarUrl: verifiedData.profilePicUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
              nagarikKycId: `NAGARIK-2081-${verifiedData.citizenshipNo.slice(-5)}`,
              wardName: wardLabel,
              district: verifiedData.district || 'Bhaktapur',
              verifiedAt: '2081-04-12 BS',
            };

            setWallet(prev => ({
              ...prev,
              role: 'VERIFIED_ATTESTOR',
              hasAttestorBadge: true,
              attestorBadgeMint: verifiedData.badgeMint,
              civicIdentity: newIdentity,
            }));

            const newLog = createTransactionEntry(
              'mint_badge',
              [wallet.pubkey, verifiedData.citizenshipNo],
              `Assigned Civic Identity (${newIdentity.civicHandle}) for ${cleanName}`,
              29402200
            );
            setSolanaLogs([newLog, ...solanaLogs]);
          }}
        />
      )}

      {isBhaktapurBudgetOpen && (
        <BhaktapurBudgetModal
          wallet={wallet}
          onClose={() => setIsBhaktapurBudgetOpen(false)}
          onAddLog={(memo) => {
            const newLog = createTransactionEntry(
              'attest',
              [wallet.pubkey, 'BHAKTAPUR-BUDGET'],
              memo,
              29402250
            );
            setSolanaLogs([newLog, ...solanaLogs]);
          }}
        />
      )}

      {isBackupModalOpen && (
        <WalletBackupModal
          isOpen={isBackupModalOpen}
          onClose={() => setIsBackupModalOpen(false)}
          wallet={wallet}
          onRestoreWallet={(restoredWallet) => {
            setWallet(restoredWallet);
            const newLog = createTransactionEntry(
              'mint_badge',
              [restoredWallet.pubkey, 'RESTORED-CREDENTIALS'],
              `Restored Encrypted Verified Attestor Session: ${restoredWallet.pubkey.slice(0, 8)}...`,
              29402350
            );
            setSolanaLogs([newLog, ...solanaLogs]);
          }}
        />
      )}

      {isWalletModalOpen && (
        <WalletConnectModal
          isOpen={isWalletModalOpen}
          onClose={() => setIsWalletModalOpen(false)}
          wallet={wallet}
          onSelectWallet={handleSelectWallet}
          onDisconnectWallet={() => {
            setWallet(prev => ({ ...prev, isConnected: false }));
            setIsWalletModalOpen(false);
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <SajhaLogo size="sm" showSubtitle={false} />
          <div className="text-center sm:text-right space-y-1">
            <div className="text-slate-300 font-medium">Verifiable Local Civic Infrastructure Layer on Solana</div>
            <div className="font-mono text-[11px] text-emerald-400">
              Anchor Program ID: Sajha11111111111111111111111111111111111111
            </div>
          </div>
        </div>
      </footer>

      <SpeedInsights />
    </div>
  );
}
