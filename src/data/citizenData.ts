import { UserRole } from '../types';

export interface CitizenRecord {
  id: string;
  name: string;
  role: UserRole;
  badgeTitle: string;
  wardId: string;
  wardName: string;
  municipality: string;
  district: string;
  province: string;
  latitude: number;
  longitude: number;
  pubkey: string;
  joinedDate: string;
  totalAttestations: number;
  kycStatus: string;
  avatarUrl: string;
}

export const INITIAL_CITIZENS: CitizenRecord[] = [
  // Bhaktapur Ward 2 Residents
  {
    id: 'cit-bkp-01',
    name: 'Sujan Kawan',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Lead Health Attestor',
    wardId: 'ward-bkp-02',
    wardName: 'Ward 2 - Byasi & Durbar Square',
    municipality: 'Bhaktapur Municipality',
    district: 'Bhaktapur',
    province: 'Bagmati',
    latitude: 27.6715,
    longitude: 85.4295,
    pubkey: 'CitizenBkp91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-09-12',
    totalAttestations: 14,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'cit-bkp-02',
    name: 'Prashant Prajapati',
    role: 'CITIZEN',
    badgeTitle: 'Heritage Watch Resident',
    wardId: 'ward-bkp-02',
    wardName: 'Ward 2 - Byasi & Durbar Square',
    municipality: 'Bhaktapur Municipality',
    district: 'Bhaktapur',
    province: 'Bagmati',
    latitude: 27.6722,
    longitude: 85.4282,
    pubkey: 'CitizenBkp82mP3nQ9sR7tU3vW5xY1zA2bC3dE4f5',
    joinedDate: '2025-11-04',
    totalAttestations: 8,
    kycStatus: 'Verified (BIOMETRIC_PDA)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'cit-bkp-03',
    name: 'Ukesh Kawan',
    role: 'WARD_OFFICIAL',
    badgeTitle: 'Ward 2 Chairman',
    wardId: 'ward-bkp-02',
    wardName: 'Ward 2 - Byasi & Durbar Square',
    municipality: 'Bhaktapur Municipality',
    district: 'Bhaktapur',
    province: 'Bagmati',
    latitude: 27.6730,
    longitude: 85.4310,
    pubkey: 'W2bkp91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3dE4f',
    joinedDate: '2025-05-01',
    totalAttestations: 32,
    kycStatus: 'Official Municipal Authority',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },

  // Kathmandu Ward 4 Baluwatar Residents
  {
    id: 'cit-ktm-01',
    name: 'Aarav Sharma',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Civic Infrastructure Auditor',
    wardId: 'ward-ktm-04',
    wardName: 'Ward 4 - Baluwatar',
    municipality: 'Kathmandu Metropolitan City',
    district: 'Kathmandu',
    province: 'Bagmati',
    latitude: 27.7285,
    longitude: 85.3312,
    pubkey: 'CitizenKtm11111111111111111111111111111111',
    joinedDate: '2025-08-15',
    totalAttestations: 26,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'cit-ktm-02',
    name: 'Sunita Shrestha',
    role: 'CITIZEN',
    badgeTitle: 'Clean Energy Monitor',
    wardId: 'ward-ktm-04',
    wardName: 'Ward 4 - Baluwatar',
    municipality: 'Kathmandu Metropolitan City',
    district: 'Kathmandu',
    province: 'Bagmati',
    latitude: 27.7260,
    longitude: 85.3340,
    pubkey: 'CitizenKtm22222222222222222222222222222222',
    joinedDate: '2025-10-20',
    totalAttestations: 11,
    kycStatus: 'Verified (BIOMETRIC_PDA)',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },

  // Pokhara Gandaki Residents
  {
    id: 'cit-pkr-01',
    name: 'Dipesh Gurung',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Lakeside Environment Warden',
    wardId: 'ward-pkr-08',
    wardName: 'Ward 8 - Fewa Lakeside',
    municipality: 'Pokhara Metropolitan City',
    district: 'Kaski',
    province: 'Gandaki',
    latitude: 28.2120,
    longitude: 83.9820,
    pubkey: 'CitizenPkr91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-07-10',
    totalAttestations: 19,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'cit-pkr-02',
    name: 'Anjali Thapa',
    role: 'CITIZEN',
    badgeTitle: 'Tourism & Solar Advocate',
    wardId: 'ward-pkr-08',
    wardName: 'Ward 8 - Fewa Lakeside',
    municipality: 'Pokhara Metropolitan City',
    district: 'Kaski',
    province: 'Gandaki',
    latitude: 28.2080,
    longitude: 83.9890,
    pubkey: 'CitizenPkr82mP3nQ9sR7tU3vW5xY1zA2bC3dE4f5',
    joinedDate: '2025-12-01',
    totalAttestations: 7,
    kycStatus: 'Verified (BIOMETRIC_PDA)',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },

  // Madhesh - Janakpur Residents
  {
    id: 'cit-jnk-01',
    name: 'Rakesh Yadav',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Heritage & Solar Monitor',
    wardId: 'ward-jnk-03',
    wardName: 'Ward 3 - Janaki Mandir Corridor',
    municipality: 'Janakpurdham Sub-Metropolitan City',
    district: 'Dhanusha',
    province: 'Madhesh',
    latitude: 26.7310,
    longitude: 85.9270,
    pubkey: 'CitizenJnk91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-06-18',
    totalAttestations: 15,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
  },

  // Koshi - Biratnagar Residents
  {
    id: 'cit-brt-01',
    name: 'Pooja Rathi',
    role: 'CITIZEN',
    badgeTitle: 'Industrial Corridor Inspector',
    wardId: 'ward-brt-05',
    wardName: 'Ward 5 - Main Road',
    municipality: 'Biratnagar Metropolitan City',
    district: 'Morang',
    province: 'Koshi',
    latitude: 26.4550,
    longitude: 87.2750,
    pubkey: 'CitizenBrt91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-09-25',
    totalAttestations: 9,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80',
  },

  // Lumbini - Butwal / Nepalgunj
  {
    id: 'cit-btw-01',
    name: 'Bikram Adhikari',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Highway & Drainage Auditor',
    wardId: 'ward-btw-02',
    wardName: 'Ward 2 - Traffic Chowk',
    municipality: 'Butwal Sub-Metropolitan City',
    district: 'Rupandehi',
    province: 'Lumbini',
    latitude: 27.7020,
    longitude: 83.4510,
    pubkey: 'CitizenBtw91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-08-30',
    totalAttestations: 18,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=200&q=80',
  },

  // Sudurpashchim - Dhangadhi
  {
    id: 'cit-dhg-01',
    name: 'Roshani Chaudhary',
    role: 'CITIZEN',
    badgeTitle: 'Border Region Civic Delegate',
    wardId: 'ward-dhg-01',
    wardName: 'Ward 1 - Chauraha',
    municipality: 'Dhangadhi Sub-Metropolitan City',
    district: 'Kailali',
    province: 'Sudurpashchim',
    latitude: 28.6880,
    longitude: 80.6250,
    pubkey: 'CitizenDhg91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-11-15',
    totalAttestations: 12,
    kycStatus: 'Verified (NAGARIK_APP)',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },

  // Karnali - Surkhet
  {
    id: 'cit-srk-01',
    name: 'Pasang Sherpa',
    role: 'VERIFIED_ATTESTOR',
    badgeTitle: 'Mountain Road Observer',
    wardId: 'ward-srk-04',
    wardName: 'Ward 4 - Birendranagar',
    municipality: 'Birendranagar Municipality',
    district: 'Surkhet',
    province: 'Karnali',
    latitude: 28.5980,
    longitude: 81.6320,
    pubkey: 'CitizenSrk91aK8vB1MzpL4nQ9sR7tU3vW5xY1zA2bC3',
    joinedDate: '2025-07-04',
    totalAttestations: 21,
    kycStatus: 'Verified (BIOMETRIC_PDA)',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  }
];
