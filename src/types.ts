export type WardCategory = 
  | 'Infrastructure' 
  | 'Water & Sanitation' 
  | 'Education' 
  | 'Healthcare' 
  | 'Energy' 
  | 'Environment' 
  | 'Environment & Greenery' 
  | 'Clean Energy & Transport'
  | 'Heritage & Culture';

export type MilestoneStatus = 'Pending' | 'Proof Submitted' | 'Verified' | 'Disputed';

export interface ProofData {
  id: string;
  milestoneId: string;
  submittedBy: string; // Pubkey or Official name
  submittedAt: string;
  photoUrl: string;
  ipfsHash: string;
  arweaveTx: string;
  solanaTxSignature: string;
  slot: number;
  latitude: number;
  longitude: number;
  locationName: string;
  notes: string;
  aiVerification?: {
    confidenceScore: number;
    matchAnalysis: string;
    geotagStatus: string;
    recommendation: string;
    detectedFeatures: string[];
  };
}

export interface Attestation {
  id: string;
  milestoneId: string;
  attestorPubkey: string;
  attestorBadgeId: string;
  type: 'VERIFY' | 'DISPUTE';
  comment: string;
  timestamp: string;
  solanaTxSignature: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  order: number;
  title: string;
  description: string;
  budgetAllocatedNpr: number;
  budgetAllocatedSol: number;
  status: MilestoneStatus;
  pdaAddress: string;
  requiredAttestations: number;
  proof?: ProofData;
  attestations: Attestation[];
}

export interface Project {
  id: string;
  wardId: string;
  wardName: string;
  municipality: string;
  title: string;
  description: string;
  category: WardCategory;
  totalBudgetNpr: number;
  totalBudgetSol: number;
  disbursedBudgetNpr: number;
  fiscalYear: string;
  contractorOrDept: string;
  pdaAddress: string;
  createdAt: string;
  latitude: number;
  longitude: number;
  milestones: Milestone[];
}

export interface Ward {
  id: string;
  name: string;
  municipality: string;
  district: string;
  province: string;
  wardChairman: string;
  wardPubkey: string;
  totalProjects: number;
  totalAllocatedNpr: number;
  totalDisbursedNpr: number;
  verifiedCount: number;
  disputedCount: number;
}

export type UserRole = 'CITIZEN' | 'WARD_OFFICIAL' | 'VERIFIED_ATTESTOR' | 'SOLANA_AUDITOR';

export interface CivicIdentity {
  citizenName: string;
  civicIdentityId: string;
  civicHandle: string;
  civicRank: string;
  avatarUrl: string;
  nagarikKycId: string;
  wardName: string;
  district: string;
  verifiedAt: string;
}

export interface BudgetReview {
  id: string;
  municipalityId?: 'KMC' | 'BHAKTAPUR';
  citizenName: string;
  civicHandle: string;
  civicIdentityId: string;
  avatarUrl: string;
  sectorId: string;
  sectorTitle: string;
  rating: number;
  title: string;
  comment: string;
  timestamp: string;
  upvotes: number;
  solanaTxSignature?: string;
  isUserSubmission?: boolean;
}

export interface WalletState {
  isConnected: boolean;
  pubkey: string;
  solBalance: number;
  role: UserRole;
  hasAttestorBadge: boolean;
  attestorBadgeMint?: string;
  wardId?: string;
  civicIdentity?: CivicIdentity;
}

export interface SolanaLogEntry {
  id: string;
  timestamp: string;
  signature: string;
  slot: number;
  instruction: 'create_project' | 'post_milestone' | 'submit_proof' | 'attest' | 'mint_badge';
  accounts: string[];
  status: 'Success' | 'Failed';
  computeUnits: number;
  memo: string;
}
