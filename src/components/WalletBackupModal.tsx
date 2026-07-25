import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Lock, 
  Download, 
  Upload, 
  Key, 
  Copy, 
  Check, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  RefreshCw,
  Wallet,
  Sparkles,
  Award
} from 'lucide-react';
import { WalletState } from '../types';
import { 
  encryptCredentials, 
  decryptCredentials, 
  AttestorCredentialData, 
  EncryptedBackupPayload 
} from '../lib/cryptoUtils';
import confetti from 'canvas-confetti';

interface WalletBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
  onRestoreWallet: (restoredWallet: WalletState) => void;
}

export const WalletBackupModal: React.FC<WalletBackupModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onRestoreWallet,
}) => {
  const [activeTab, setActiveTab] = useState<'EXPORT' | 'IMPORT'>('EXPORT');
  
  // Export State
  const [passphrase, setPassphrase] = useState('');
  const [confirmPassphrase, setConfirmPassphrase] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState('');
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [generatedPayload, setGeneratedPayload] = useState<EncryptedBackupPayload | null>(null);

  // Import State
  const [importPassphrase, setImportPassphrase] = useState('');
  const [importJsonText, setImportJsonText] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState('');
  const [previewRestoredData, setPreviewRestoredData] = useState<AttestorCredentialData | null>(null);

  if (!isOpen) return null;

  // Handle Export
  const handleGenerateBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    setExportError('');

    if (passphrase.length < 6) {
      setExportError('Encryption passphrase must be at least 6 characters long.');
      return;
    }

    if (passphrase !== confirmPassphrase) {
      setExportError('Passphrases do not match. Please verify.');
      return;
    }

    setIsExporting(true);

    try {
      const dataToEncrypt: AttestorCredentialData = {
        pubkey: wallet.pubkey,
        solBalance: wallet.solBalance,
        role: wallet.role,
        hasAttestorBadge: wallet.hasAttestorBadge,
        attestorBadgeMint: wallet.attestorBadgeMint || 'BadgeExt11111111111111111111111111111111111',
        nagarikKycId: 'NAGARIK-NEPAL-2081-99410',
        biometricPda: 'BioPda8888888888888888888888888888888888',
        issuedAt: new Date().toISOString(),
        secretSeedSim: 'sajha_seed_mule_timber_nepal_himalaya_solana_verified_attestor_key',
      };

      const payload = await encryptCredentials(dataToEncrypt, passphrase);
      setGeneratedPayload(payload);

      // Trigger automatic file download
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Sajha_Attestor_Backup_${wallet.pubkey.slice(0, 6)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      confetti({ particleCount: 50, spread: 60 });
    } catch (err: any) {
      setExportError(err.message || 'Failed to generate encrypted backup.');
    } finally {
      setIsExporting(false);
    }
  };

  // Copy Encrypted JSON
  const handleCopyPayload = () => {
    if (!generatedPayload) return;
    navigator.clipboard.writeText(JSON.stringify(generatedPayload, null, 2));
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2500);
  };

  // Handle File Upload for Import
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setImportJsonText(content);
      setImportError('');
      setPreviewRestoredData(null);
    };
    reader.readAsText(file);
  };

  // Handle Decryption Preview / Import
  const handleDecryptAndVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setImportError('');
    setPreviewRestoredData(null);

    if (!importJsonText.trim()) {
      setImportError('Please paste or upload a backup JSON file.');
      return;
    }

    if (!importPassphrase) {
      setImportError('Please enter the decryption passphrase.');
      return;
    }

    setIsImporting(true);

    try {
      const parsedPayload = JSON.parse(importJsonText) as EncryptedBackupPayload;
      if (!parsedPayload.ciphertext || !parsedPayload.salt || !parsedPayload.iv) {
        throw new Error('Invalid backup file structure. Missing encryption parameters.');
      }

      const decrypted = await decryptCredentials(parsedPayload, importPassphrase);
      setPreviewRestoredData(decrypted);
    } catch (err: any) {
      setImportError(err.message || 'Decryption failed. Check passphrase and file format.');
    } finally {
      setIsImporting(false);
    }
  };

  // Confirm Restore
  const handleConfirmRestore = () => {
    if (!previewRestoredData) return;

    onRestoreWallet({
      isConnected: true,
      pubkey: previewRestoredData.pubkey,
      solBalance: previewRestoredData.solBalance || 14.8,
      role: (previewRestoredData.role as any) || 'VERIFIED_ATTESTOR',
      hasAttestorBadge: previewRestoredData.hasAttestorBadge ?? true,
      attestorBadgeMint: previewRestoredData.attestorBadgeMint,
    });

    confetti({ particleCount: 80, spread: 80 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <span>Verified Attestor Credentials Backup</span>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase">
                  AES-256
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Securely export or restore encrypted Solana civic credentials with client-side WebCrypto.
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="p-3 bg-slate-950/50 border-b border-slate-800 flex gap-2 text-xs font-bold px-6">
          <button
            onClick={() => setActiveTab('EXPORT')}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'EXPORT'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Export Encrypted Backup</span>
          </button>

          <button
            onClick={() => setActiveTab('IMPORT')}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'IMPORT'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Restore / Recover Credentials</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: EXPORT */}
          {activeTab === 'EXPORT' && (
            <div className="space-y-5">
              
              {/* Account Overview Badge */}
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-extrabold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    Active Account Profile
                  </span>
                  <div className="text-sm font-extrabold text-white flex items-center gap-1.5 pt-1">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Role: {wallet.role}</span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    Pubkey: <span className="text-emerald-300 font-bold">{wallet.pubkey.slice(0, 8)}...{wallet.pubkey.slice(-8)}</span>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-xs text-slate-400">Solana Balance</div>
                  <div className="text-sm font-black text-amber-400 font-mono">
                    {wallet.solBalance.toFixed(2)} SOL
                  </div>
                </div>
              </div>

              <form onSubmit={handleGenerateBackup} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                    <span>Create Encryption Passphrase</span>
                    <span className="text-[10px] text-slate-400 font-mono">Min 6 characters</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={passphrase}
                      onChange={(e) => setPassphrase(e.target.value)}
                      placeholder="Enter strong passphrase..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 pr-10 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">
                    Confirm Encryption Passphrase
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassphrase}
                    onChange={(e) => setConfirmPassphrase(e.target.value)}
                    placeholder="Re-enter passphrase..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 font-mono"
                  />
                </div>

                {exportError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{exportError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isExporting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
                >
                  {isExporting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Encrypting & Generating Backup...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Encrypt & Download Backup File (.json)</span>
                    </>
                  )}
                </button>
              </form>

              {/* Generated Backup Result Preview */}
              {generatedPayload && (
                <div className="bg-slate-950 border border-emerald-500/40 p-4 rounded-2xl space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-extrabold text-emerald-300">Encrypted Backup Ready!</span>
                    </div>

                    <button
                      onClick={handleCopyPayload}
                      className="flex items-center gap-1 text-[11px] font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors"
                    >
                      {copiedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSuccess ? 'Copied JSON!' : 'Copy JSON'}</span>
                    </button>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl font-mono text-[10px] text-slate-400 max-h-28 overflow-y-auto space-y-1 border border-slate-800">
                    <div><strong className="text-emerald-400">Version:</strong> {generatedPayload.version}</div>
                    <div><strong className="text-emerald-400">Timestamp:</strong> {generatedPayload.timestamp}</div>
                    <div><strong className="text-emerald-400">Pubkey:</strong> {generatedPayload.pubkey}</div>
                    <div><strong className="text-slate-300">AES-GCM Ciphertext:</strong> {generatedPayload.ciphertext.slice(0, 40)}...</div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: IMPORT */}
          {activeTab === 'IMPORT' && (
            <div className="space-y-5">
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>Upload Backup File or Paste Encrypted JSON</span>
                  <span className="text-[10px] font-mono text-slate-400">.json format</span>
                </label>

                <div className="flex items-center gap-3">
                  <label className="flex-1 cursor-pointer bg-slate-950 border border-dashed border-slate-800 hover:border-emerald-500 rounded-xl p-3 text-center transition-colors">
                    <Upload className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                    <span className="text-xs font-semibold text-slate-300">Select Backup File (.json)</span>
                    <input 
                      type="file" 
                      accept=".json"
                      onChange={handleFileUpload}
                      className="hidden" 
                    />
                  </label>
                </div>

                <textarea
                  rows={4}
                  value={importJsonText}
                  onChange={(e) => {
                    setImportJsonText(e.target.value);
                    setImportError('');
                    setPreviewRestoredData(null);
                  }}
                  placeholder="Paste backup JSON payload here..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3 text-xs text-white placeholder-slate-500 font-mono resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">
                  Decryption Passphrase
                </label>
                <input
                  type="password"
                  value={importPassphrase}
                  onChange={(e) => setImportPassphrase(e.target.value)}
                  placeholder="Enter the passphrase used during export..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 font-mono"
                />
              </div>

              {importError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{importError}</span>
                </div>
              )}

              {!previewRestoredData ? (
                <button
                  type="button"
                  onClick={handleDecryptAndVerify}
                  disabled={isImporting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
                >
                  {isImporting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Decrypting Credentials...</span>
                    </>
                  ) : (
                    <>
                      <Key className="w-4 h-4" />
                      <span>Decrypt & Verify Credentials</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="bg-slate-950 border border-amber-500/50 p-4 rounded-2xl space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-extrabold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Credentials Successfully Decrypted!</span>
                  </div>

                  <div className="bg-slate-900 p-3.5 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span className="text-slate-400">Restored Role:</span>
                      <span className="font-extrabold text-amber-300 font-mono">{previewRestoredData.role}</span>
                    </div>

                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span className="text-slate-400">Solana Pubkey:</span>
                      <span className="font-mono text-emerald-300 font-bold">{previewRestoredData.pubkey}</span>
                    </div>

                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span className="text-slate-400">Badge Mint PDA:</span>
                      <span className="font-mono text-slate-300 text-[11px] truncate max-w-[200px]">{previewRestoredData.attestorBadgeMint}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Nagarik KYC ID:</span>
                      <span className="font-mono text-slate-300">{previewRestoredData.nagarikKycId}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmRestore}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-600/25 transition-all flex items-center justify-center gap-2"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>Restore & Switch Active Wallet Session</span>
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between px-6 font-mono">
          <span>Client-Side Zero-Knowledge Encryption</span>
          <span className="text-emerald-400">Solana Sajha Civic Program</span>
        </div>

      </div>
    </div>
  );
};
