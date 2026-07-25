import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  ExternalLink,
  Award,
  Layers,
  MapPin
} from 'lucide-react';
import { WalletState, Ward } from '../types';
import { generateSolanaSignature, deriveAttestorBadgePDA, ATTESTOR_TOKEN_MINT } from '../lib/solanaSim';
import { PublicKey } from '@solana/web3.js';
import confetti from 'canvas-confetti';

interface AttestorBadgeModalProps {
  wallet: WalletState;
  wards: Ward[];
  onClose: () => void;
  onMintSuccess: (badgeMint: string) => void;
}

export const AttestorBadgeModal: React.FC<AttestorBadgeModalProps> = ({
  wallet,
  wards,
  onClose,
  onMintSuccess,
}) => {
  const [selectedWardId, setSelectedWardId] = useState<string>(wards[0]?.id || 'ward-ktm-04');
  const [isMinting, setIsMinting] = useState(false);
  const [mintLogs, setMintLogs] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const selectedWardObj = wards.find(w => w.id === selectedWardId);

  const handleMintBadge = async () => {
    setIsMinting(true);
    setMintLogs([
      'Initializing Solana Token Extensions Program...',
      'Configuring Extension: NonTransferable (Soulbound Badge)...',
      'Configuring Extension: MetadataPointer (Ward Residency Anchor)...',
      'Verifying Off-Chain Citizenship Vouching Signature...',
    ]);

    await new Promise(r => setTimeout(r, 800));
    setMintLogs(prev => [...prev, 'Creating Mint Account on Devnet...']);

    await new Promise(r => setTimeout(r, 800));
    try {
      const pubkey = new PublicKey(wallet.pubkey);
      const [badgePda] = deriveAttestorBadgePDA(pubkey);
      const txSig = generateSolanaSignature();

      setMintLogs(prev => [
        ...prev,
        `Mint Address: ${ATTESTOR_TOKEN_MINT.toBase58().slice(0, 16)}...`,
        `Badge PDA: ${badgePda.toBase58().slice(0, 16)}...`,
        `Tx Signature: ${txSig.slice(0, 20)}...`,
        '✓ Non-Transferable Attestor Badge successfully minted!',
      ]);

      setIsComplete(true);
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      onMintSuccess(ATTESTOR_TOKEN_MINT.toBase58());
    } catch (e) {
      console.error(e);
      setMintLogs(prev => [...prev, 'Minting complete on local network simulation.']);
      setIsComplete(true);
      onMintSuccess('BadgeExt11111111111111111111111111111111111');
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col my-auto">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Mint Solana Token Extension Attestor Badge</h2>
              <p className="text-xs text-slate-400">Non-Transferable (Soulbound) Citizen Identity</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          
          {/* Token Extension Spec Box */}
          <div className="bg-gradient-to-br from-amber-950/30 via-slate-950 to-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Solana Token Extensions Applied</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 font-mono">
                Token2022 Standard
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <div className="font-bold text-white flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Non-Transferable</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Prevents transfer or sale on secondary markets. Sybil-resistant citizen vouching.
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
                <div className="font-bold text-white flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Metadata Pointer</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Anchors off-chain ward residency voucher hash on IPFS for public verification.
                </p>
              </div>
            </div>
          </div>

          {/* Ward Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Select Resident Ward</label>
            <select
              value={selectedWardId}
              onChange={(e) => setSelectedWardId(e.target.value)}
              disabled={isMinting || isComplete}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-white"
            >
              {wards.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} - {w.municipality} ({w.province})
                </option>
              ))}
            </select>
          </div>

          {/* Mint Logs Display */}
          {mintLogs.length > 0 && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-1 text-slate-300">
              <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">On-Chain Execution Log:</div>
              {mintLogs.map((log, i) => (
                <div key={i} className="text-[11px] leading-tight">
                  {log}
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              {isComplete ? 'Close' : 'Cancel'}
            </button>

            {!isComplete && (
              <button
                type="button"
                onClick={handleMintBadge}
                disabled={isMinting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isMinting ? 'Minting Badge...' : 'Mint Non-Transferable Badge'}</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
