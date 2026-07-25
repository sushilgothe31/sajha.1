import React, { useState } from 'react';
import { 
  X, 
  Wallet, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  Key, 
  Globe, 
  Copy, 
  Check, 
  Zap, 
  RefreshCw,
  Sparkles,
  Smartphone,
  Eye
} from 'lucide-react';
import { WalletState } from '../types';
import confetti from 'canvas-confetti';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
  onSelectWallet: (walletName: string, pubkey: string, walletType: string) => void;
  onDisconnectWallet: () => void;
}

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onSelectWallet,
  onDisconnectWallet,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'WALLETS' | 'PUBLIC_MODE'>('WALLETS');

  if (!isOpen) return null;

  const handleCopyPubkey = () => {
    navigator.clipboard.writeText(wallet.pubkey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const walletOptions = [
    {
      id: 'phantom',
      name: 'Phantom',
      type: 'Solana Native',
      badge: 'Popular',
      color: 'from-purple-600 to-indigo-600',
      iconUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&q=80&w=100',
      description: 'Primary Solana Web3 Wallet for devnet attestation and smart contract interaction.',
      dummyPubkey: 'PhAnToM8xQ1MzpL4nQ9w2e3r4t5y6u7i8o9p0a1s2d3',
    },
    {
      id: 'solflare',
      name: 'Solflare',
      type: 'Solana Native',
      badge: 'Devnet Ready',
      color: 'from-amber-500 to-orange-600',
      iconUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=100',
      description: 'Solana native web and extension wallet with hardware security support.',
      dummyPubkey: 'SoLfLaRe9xQ1MzpL4nQ9w2e3r4t5y6u7i8o9p0a1s2',
    },
    {
      id: 'backpack',
      name: 'Backpack',
      type: 'xNFT & Solana',
      badge: 'xNFT Enabled',
      color: 'from-rose-600 to-red-600',
      iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      description: 'Next-gen Solana wallet with integrated executable NFT and token extension support.',
      dummyPubkey: 'BaCkPaCk7xQ1MzpL4nQ9w2e3r4t5y6u7i8o9p0a1',
    },
    {
      id: 'metamask',
      name: 'MetaMask (Solana Snap)',
      type: 'Multi-chain Web3',
      badge: 'Solana Snap',
      color: 'from-orange-500 to-amber-600',
      iconUrl: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&q=80&w=100',
      description: 'Connect to Sajha Solana program using MetaMask via the official Solana Snap extension.',
      dummyPubkey: '0xMetaMaskSnapSolanaPubKey8xQ1MzpL4nQ9w2e3',
    },
    {
      id: 'trustwallet',
      name: 'Trust Wallet',
      type: 'Multi-chain Mobile',
      badge: 'Mobile Web3',
      color: 'from-sky-500 to-blue-600',
      iconUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=100',
      description: 'Multi-chain wallet supporting Solana devnet and token-2022 citizen badges.',
      dummyPubkey: 'TrUsTwAlLeT9xQ1MzpL4nQ9w2e3r4t5y6u7i8o9p',
    },
    {
      id: 'exodus',
      name: 'Exodus Wallet',
      type: 'Multi-chain Desktop',
      badge: 'Multi-Asset',
      color: 'from-purple-500 to-pink-600',
      iconUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&q=80&w=100',
      description: 'Desktop & mobile wallet with built-in Solana SPL token capabilities.',
      dummyPubkey: 'ExOdUsWaLlEt8xQ1MzpL4nQ9w2e3r4t5y6u7i8o9',
    },
    {
      id: 'nagarik',
      name: 'Nagarik App (Nepal Digital ID)',
      type: 'Civic Web3 Identity',
      badge: 'Government ID',
      color: 'from-emerald-600 to-teal-600',
      iconUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=100',
      description: 'Verifiable Civic Identity linked to Nepal Nagarik App ID & Ward Attestor Badge.',
      dummyPubkey: 'NAGARIK-2081-NP-88410-WARD2-BHAKTAPUR',
    }
  ];

  const handleChooseWallet = (opt: typeof walletOptions[0]) => {
    onSelectWallet(opt.name, opt.dummyPubkey, opt.type);
    confetti({ particleCount: 50, spread: 60 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Web3 & Civic Wallet Link
            </span>
            <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
              Solana Devnet
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Connect Wallet for On-Chain Verification
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Select your preferred Web3 wallet or Nagarik Identity to cast citizen votes, submit geotagged photo proofs, or manage ward contracts.
          </p>
        </div>

        {/* Public No-Login Banner Notice */}
        <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl flex items-start gap-3">
          <Eye className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-200 leading-relaxed">
            <strong className="text-white block font-semibold mb-0.5">100% Open Public Transparency Portal</strong>
            You can search, inspect, and audit all wards, projects, geotagged IPFS photos, and budget lines <strong>without connecting a wallet or logging in</strong>. Connecting a wallet is only required if you want to cast an on-chain attestation vote or post ward project updates.
          </div>
        </div>

        {/* Currently Connected Wallet State */}
        {wallet.isConnected && (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Active Connected Wallet
              </div>
              <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <span>{wallet.pubkey.slice(0, 10)}...{wallet.pubkey.slice(-8)}</span>
                <button
                  onClick={handleCopyPubkey}
                  className="text-slate-400 hover:text-emerald-400 p-1 rounded hover:bg-slate-800 transition-all cursor-pointer"
                  title="Copy Wallet Public Key"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="text-[11px] text-slate-400">
                Balance: <strong className="text-emerald-400">{wallet.solBalance.toFixed(2)} SOL</strong> • Role: <strong className="text-teal-300">{wallet.role}</strong>
              </div>
            </div>

            <button
              onClick={onDisconnectWallet}
              className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-bold transition-all cursor-pointer shrink-0"
            >
              Disconnect Wallet
            </button>
          </div>
        )}

        {/* Wallet Selection List */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Supported Web3 Wallets & Civic Apps</span>
            <span className="text-[10px] text-slate-500">7 Connected Providers</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {walletOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleChooseWallet(opt)}
                className="group relative text-left bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/50 p-3.5 rounded-2xl transition-all flex items-start gap-3 cursor-pointer shadow-sm hover:shadow-emerald-500/10"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${opt.color} flex items-center justify-center text-white shrink-0 shadow-md font-black text-sm`}>
                  {opt.name.charAt(0)}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors truncate">
                      {opt.name}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                      {opt.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">
                    {opt.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Modal Footer / Close Action */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-4">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Encrypted web3 session. Non-custodial read & sign.</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all cursor-pointer"
          >
            Close & Continue Browsing
          </button>
        </div>

      </div>
    </div>
  );
};
