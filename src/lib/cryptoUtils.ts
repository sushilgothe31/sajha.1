/**
 * Utility functions for encrypting and decrypting Verified Attestor wallet credentials
 * using the browser's native Web Crypto API (AES-GCM + PBKDF2).
 */

export interface EncryptedBackupPayload {
  version: string;
  timestamp: string;
  pubkey: string;
  badgeMint?: string;
  salt: string; // Base64
  iv: string;   // Base64
  ciphertext: string; // Base64
}

export interface AttestorCredentialData {
  pubkey: string;
  solBalance: number;
  role: string;
  hasAttestorBadge: boolean;
  attestorBadgeMint?: string;
  nagarikKycId: string;
  biometricPda: string;
  issuedAt: string;
  secretSeedSim: string;
}

/**
 * Derives an AES-GCM key from a user password using PBKDF2.
 */
async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts credential data with a user passphrase.
 */
export async function encryptCredentials(
  data: AttestorCredentialData,
  passphrase: string
): Promise<EncryptedBackupPayload> {
  const enc = new TextEncoder();
  const jsonStr = JSON.stringify(data);

  // Generate random 16-byte salt and 12-byte IV
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));

  const key = await deriveKey(passphrase, salt);

  const encryptedBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    enc.encode(jsonStr)
  );

  const ciphertextArray = new Uint8Array(encryptedBuffer);

  return {
    version: 'sajha-attestor-v1',
    timestamp: new Date().toISOString(),
    pubkey: data.pubkey,
    badgeMint: data.attestorBadgeMint,
    salt: btoa(String.fromCharCode(...salt)),
    iv: btoa(String.fromCharCode(...iv)),
    ciphertext: btoa(String.fromCharCode(...ciphertextArray)),
  };
}

/**
 * Decrypts an encrypted backup payload using the passphrase.
 */
export async function decryptCredentials(
  payload: EncryptedBackupPayload,
  passphrase: string
): Promise<AttestorCredentialData> {
  const dec = new TextDecoder();

  const salt = Uint8Array.from(atob(payload.salt), c => c.charCodeAt(0));
  const iv = Uint8Array.from(atob(payload.iv), c => c.charCodeAt(0));
  const ciphertext = Uint8Array.from(atob(payload.ciphertext), c => c.charCodeAt(0));

  const key = await deriveKey(passphrase, salt);

  try {
    const decryptedBuffer = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      ciphertext
    );

    const jsonStr = dec.decode(decryptedBuffer);
    return JSON.parse(jsonStr) as AttestorCredentialData;
  } catch (err) {
    throw new Error('Invalid encryption passphrase or corrupted backup file.');
  }
}
