# Sajha (साझा) — Verifiable Local Civic Budgeting & Proof-of-Delivery on Solana

> **"Turning unverified ward promises into tamper-evident on-chain milestones."**

---

## 1. Executive Summary & Problem Statement

Local governments (municipalities and ward offices) across Nepal and South Asia receive millions of dollars in civic budget allocations annually. However, there is no accessible, tamper-evident mechanism for citizens to verify what was promised, what was spent, and what actually got built. 

Trust erodes because:
1. **Opaque Audits**: Audits occur months or years later after funds are disbursed.
2. **Missing Ground Truth**: Field progress is reported in closed paper files with no public photographic or geotagged proof.
3. **Sybil/Coercion Risks**: Local feedback loops are easily manipulated without cryptographic attestation.

### The Solution
**Sajha** introduces a verifiable civic accountability layer on Solana where:
- **Immutable Commitments**: Local ward offices post budget line items and milestone roadmaps on-chain.
- **Proof-of-Delivery**: Ward engineers post geotagged photo proofs stored on IPFS/Arweave with hashes anchored in Solana PDAs.
- **Soulbound Attestors**: Local citizens holding Non-Transferable Token Extension Badges attest (VERIFY or DISPUTE) milestone completion.
- **Zero-Friction Public View**: Anyone can inspect ward budgets without needing a crypto wallet or Web3 onboarding.

---

## 2. Bounty Judging Criteria Checklist

| Judging Criterion | Sajha Implementation |
| :--- | :--- |
| **Problem & TAM** | Solves $1.2B+ local municipal & donor project leakage in South Asia. Expandable to India (Panchayats) and global climate funds. |
| **Solana-Native Value** | Sub-cent transaction fees enable thousands of micro-attestations per project; sub-second finality provides instant citizen feedback. |
| **Token Extensions** | Implements Token-2022 **Non-Transferable** (Soulbound) extension + **Metadata Pointer** for Sybil-resistant citizen badges. |
| **Anchor Architecture** | Custom Anchor program with clean PDA derivations (`ward`, `project`, `milestone`, `attestation`, `attestor_badge`). |
| **UX Excellence** | Read-only public dashboard requires **zero Web3 wallet setup** for citizens; wallet-gated only for officials & attestors. |
| **Roadmap Hook** | Dedicated **Phase 2: zkID & zkPassport Integration** section for zero-knowledge citizen residency proof. |

---

## 3. System Architecture & Data Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SAJHA CIVIC ENGINE                               │
├───────────────────────────────┬──────────────────────────────┬──────────────┤
│    1. Ward Official           │     2. IPFS / Arweave        │ 3. Solana    │
│  Post Project & Milestones    │   Store Geotagged Photo      │    Anchor    │
│  Submit Field Photo Proof     │   Generate Content CID       │  Program PDA │
└──────────────┬────────────────┴──────────────┬───────────────┴──────┬───────┘
               │                               │                      │
               ▼                               ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                 N-of-M CITIZEN ATTESTATION CONSENSUS                        │
│   Verified Local Citizens hold Non-Transferable Badges (Token Extensions)    │
│            Cast VERIFY / DISPUTE votes on-chain via Solana PDA              │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                 PUBLIC CITIZEN DASHBOARD (NO WALLET NEEDED)                │
│    Real-time budget tracking, photo audit gallery, and dispute alerts       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Solana Anchor Program Program Derived Addresses (PDAs)

| Account Type | Seed Pattern | Description |
| :--- | :--- | :--- |
| `WardAccount` | `["ward", ward_id]` | Stores ward chairman pubkey, total budget, and project counts. |
| `ProjectAccount` | `["project", ward_id, project_id]` | Stores project title, budget allocation (NPR & SOL), and milestone state. |
| `MilestoneAccount` | `["milestone", project_pda, order_u8]` | Tracks IPFS proof hash, required attestations, and status. |
| `AttestationAccount` | `["attestation", milestone_pda, attestor_pubkey]` | Stores citizen vote (VERIFY / DISPUTE), comment, and timestamp. |
| `AttestorBadgePDA` | `["attestor_badge", attestor_pubkey]` | Verifies ownership of Non-Transferable Token2022 Badge. |

---

## 5. Token Extensions (Token-2022) Integration

To prevent Sybil attacks where malicious actors spin up 1,000 throwaway wallets to fake milestone approvals, Sajha utilizes **Solana Token Extensions**:
1. **NonTransferable**: Ensures the badge cannot be sold, transferred, or traded.
2. **MetadataPointer**: Points to an off-chain IPFS document containing the ward residency voucher hash issued by community representatives or off-chain KYC.

---

## 6. Business Model & Impact Roadmap

1. **Local Municipalities (SaaS/B2G)**: Municipal offices pay a minimal subscription for on-chain audit transparency, reducing compliance audit costs by 70%.
2. **International Donor Agencies (World Bank, ADB, USAID)**: Donor orgs mandate Sajha's "Proof-of-Delivery" layer as a prerequisite for milestone disbursement.
3. **Freemium Public Layer**: Free access for all citizens and journalists worldwide.

---

## 7. Phase 2 Roadmap: zkID-based Attestor Verification (zkPassport)

*(Brownie Point Criterion Hook)*

To eliminate even lightweight off-chain KYC while guaranteeing absolute privacy and zero-knowledge residency:
- **zkPassport Integration**: Citizens scan their e-Passport NFC chip locally on their smartphone.
- **Zero-Knowledge Proof**: Generates a ZK proof asserting *"I am a verified citizen over 18 residing in Ward 4"* without revealing name, passport number, or exact address.
- **On-Chain Verifier**: Solana zk-proof verifier instruction mints the Non-Transferable Attestor Badge directly to the citizen's anonymized Solana address.

---

*Built for Solana Civic Innovation in Nepal & South Asia.*
