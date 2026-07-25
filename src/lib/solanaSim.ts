import { PublicKey, Keypair } from '@solana/web3.js';
import bs58 from 'bs58';
import { SolanaLogEntry } from '../types';

export const SAJHA_PROGRAM_ID = new PublicKey('Sajha11111111111111111111111111111111111111');
export const ATTESTOR_TOKEN_MINT = new PublicKey('BadgeExt11111111111111111111111111111111111');

// Generate deterministic demo keypairs for easy copy/paste testing
export const DEMO_KEYS = {
  wardOfficial: Keypair.fromSeed(Uint8Array.from(Array(32).fill(1))),
  citizenAttestor: Keypair.fromSeed(Uint8Array.from(Array(32).fill(2))),
  auditor: Keypair.fromSeed(Uint8Array.from(Array(32).fill(3))),
};

/**
 * Derives a Program Derived Address (PDA) for a Ward on Solana
 */
export function deriveWardPDA(wardId: string): [PublicKey, number] {
  const seeds = [Buffer.from('ward'), Buffer.from(wardId)];
  return PublicKey.findProgramAddressSync(seeds, SAJHA_PROGRAM_ID);
}

/**
 * Derives a Program Derived Address (PDA) for a Project
 */
export function deriveProjectPDA(wardId: string, projectId: string): [PublicKey, number] {
  const seeds = [
    Buffer.from('project'),
    Buffer.from(wardId),
    Buffer.from(projectId)
  ];
  return PublicKey.findProgramAddressSync(seeds, SAJHA_PROGRAM_ID);
}

/**
 * Derives a Program Derived Address (PDA) for a Milestone
 */
export function deriveMilestonePDA(projectPda: PublicKey, milestoneOrder: number): [PublicKey, number] {
  const seeds = [
    Buffer.from('milestone'),
    projectPda.toBuffer(),
    Buffer.from([milestoneOrder])
  ];
  return PublicKey.findProgramAddressSync(seeds, SAJHA_PROGRAM_ID);
}

/**
 * Derives a Program Derived Address (PDA) for a Citizen Attestation
 */
export function deriveAttestationPDA(milestonePda: PublicKey, attestorPubkey: PublicKey): [PublicKey, number] {
  const seeds = [
    Buffer.from('attestation'),
    milestonePda.toBuffer(),
    attestorPubkey.toBuffer()
  ];
  return PublicKey.findProgramAddressSync(seeds, SAJHA_PROGRAM_ID);
}

/**
 * Derives a Non-Transferable Token Extension Badge PDA for Verified Citizen Attestors
 */
export function deriveAttestorBadgePDA(attestorPubkey: PublicKey): [PublicKey, number] {
  const seeds = [
    Buffer.from('attestor_badge'),
    attestorPubkey.toBuffer()
  ];
  return PublicKey.findProgramAddressSync(seeds, SAJHA_PROGRAM_ID);
}

/**
 * Helper to generate mock Solana Base58 Transaction Signatures
 */
export function generateSolanaSignature(): string {
  const randomBytes = new Uint8Array(64);
  crypto.getRandomValues(randomBytes);
  return bs58.encode(randomBytes);
}

/**
 * Simulates a Solana transaction execution and returns a log entry
 */
export function createTransactionEntry(
  instruction: 'create_project' | 'post_milestone' | 'submit_proof' | 'attest' | 'mint_badge',
  accounts: string[],
  memo: string,
  slotNumber: number
): SolanaLogEntry {
  const sig = generateSolanaSignature();
  return {
    id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    signature: sig,
    slot: slotNumber,
    instruction,
    accounts,
    status: 'Success',
    computeUnits: Math.floor(Math.random() * 15000) + 12000,
    memo,
  };
}

/**
 * Anchor Program IDL Definition Snippet for UI display & audit inspector
 */
export const ANCHOR_IDL_SNIPPET = {
  version: "0.2.0",
  name: "sajha_civic_budget",
  instructions: [
    {
      name: "create_project",
      accounts: [
        { name: "ward_account", isMut: true, isSigner: false },
        { name: "project_pda", isMut: true, isSigner: false },
        { name: "authority", isMut: true, isSigner: true },
        { name: "system_program", isMut: false, isSigner: false }
      ],
      args: [
        { name: "ward_id", type: "string" },
        { name: "project_id", type: "string" },
        { name: "title", type: "string" },
        { name: "category", type: "string" },
        { name: "total_budget_npr", type: "u64" },
        { name: "target_milestones_count", type: "u8" }
      ]
    },
    {
      name: "post_milestone",
      accounts: [
        { name: "project_pda", isMut: true, isSigner: false },
        { name: "milestone_pda", isMut: true, isSigner: false },
        { name: "authority", isMut: true, isSigner: true },
        { name: "system_program", isMut: false, isSigner: false }
      ],
      args: [
        { name: "order", type: "u8" },
        { name: "title", type: "string" },
        { name: "budget_npr", type: "u64" },
        { name: "required_attestations", type: "u8" }
      ]
    },
    {
      name: "submit_proof",
      accounts: [
        { name: "milestone_pda", isMut: true, isSigner: false },
        { name: "authority", isMut: true, isSigner: true },
        { name: "system_program", isMut: false, isSigner: false }
      ],
      args: [
        { name: "ipfs_cid", type: "string" },
        { name: "arweave_tx", type: "string" },
        { name: "latitude", type: "f64" },
        { name: "longitude", type: "f64" },
        { name: "notes", type: "string" }
      ]
    },
    {
      name: "attest",
      accounts: [
        { name: "milestone_pda", isMut: true, isSigner: false },
        { name: "attestation_pda", isMut: true, isSigner: false },
        { name: "attestor_badge", isMut: false, isSigner: false },
        { name: "attestor", isMut: true, isSigner: true },
        { name: "system_program", isMut: false, isSigner: false }
      ],
      args: [
        { name: "vote_type", type: "{ verify: {}, dispute: {} }" },
        { name: "comment", type: "string" }
      ]
    }
  ],
  tokenExtensions: {
    badgeMint: "BadgeExt11111111111111111111111111111111111",
    extensions: [
      {
        type: "NonTransferable",
        description: "Enforces soulbound property — prevents citizens from trading or selling verified attestor badges."
      },
      {
        type: "MetadataPointer",
        description: "Points to off-chain ward residency & verification record hash anchored on IPFS."
      }
    ]
  }
};
