import React, { useState, useRef } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Camera, 
  CreditCard, 
  Phone, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  Sparkles, 
  FileCheck, 
  UserCheck, 
  RefreshCw,
  Fingerprint,
  Upload,
  User,
  MapPin,
  FileText,
  Building,
  Calendar,
  Briefcase,
  Heart,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { WalletState, Ward } from '../types';
import { generateSolanaSignature, ATTESTOR_TOKEN_MINT } from '../lib/solanaSim';
import confetti from 'canvas-confetti';

interface CitizenVerificationModalProps {
  wallet: WalletState;
  wards: Ward[];
  onClose: () => void;
  onVerificationSuccess: (verifiedData: {
    fullName: string;
    phone: string;
    citizenshipNo: string;
    voterId: string;
    badgeMint: string;
    wardId: string;
    district: string;
    localBody: string;
    wardNo: string;
    profilePicUrl?: string;
  }) => void;
}

export const CitizenVerificationModal: React.FC<CitizenVerificationModalProps> = ({
  wallet,
  wards,
  onClose,
  onVerificationSuccess
}) => {
  // Wizard Steps: 
  // 1 = Personal Information
  // 2 = Address Details
  // 3 = Document Details
  // 4 = Media Uploads (Profile Selfie, ID Front, ID Back)
  // 5 = Solana On-Chain Verification & Soulbound Mint
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // 1. Personal Information
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Others'>('Male');
  const [dobBs, setDobBs] = useState('2055-04-12');
  const [dobAd, setDobAd] = useState('1998-07-28');
  const [fatherName, setFatherName] = useState('Hari Prasad Sharma');
  const [motherName, setMotherName] = useState('Sita Maya Sharma');
  const [grandfatherName, setGrandfatherName] = useState('Bishnu Prasad Sharma');
  const [maritalStatus, setMaritalStatus] = useState<'Single' | 'Married' | 'Divorced' | 'Widowed'>('Single');
  const [spouseName, setSpouseName] = useState('');
  const [occupation, setOccupation] = useState('Civil Engineer');
  const [phoneNumber, setPhoneNumber] = useState('9841234567');

  // 2. Address Details
  const [permProvince, setPermProvince] = useState('Bagmati');
  const [permDistrict, setPermDistrict] = useState('Kathmandu');
  const [permLocalBody, setPermLocalBody] = useState('Kathmandu Metropolitan City');
  const [permWardNo, setPermWardNo] = useState('4');
  const [permTole, setPermTole] = useState('Gairidhara Tole');

  const [currProvince, setCurrProvince] = useState('Bagmati');
  const [currDistrict, setCurrDistrict] = useState('Kathmandu');
  const [currLocalBody, setCurrLocalBody] = useState('Kathmandu Metropolitan City');
  const [currWardNo, setCurrWardNo] = useState('4');
  const [currTole, setCurrTole] = useState('Gairidhara Tole');
  const [sameAsPermanent, setSameAsPermanent] = useState(true);

  // 3. Document Details
  const [documentType, setDocumentType] = useState<'Citizenship' | 'Passport' | 'Driving License' | 'Voter ID'>('Citizenship');
  const [documentNumber, setDocumentNumber] = useState('27-01-81-04921');
  const [issuedDistrict, setIssuedDistrict] = useState('Kathmandu');
  const [issuedDate, setIssuedDate] = useState('2076-02-15 BS');
  const [selectedWardId, setSelectedWardId] = useState<string>(wards[0]?.id || 'ward-ktm-04');

  // 4. Media Uploads
  const [profilePic, setProfilePic] = useState<string | null>('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');
  const [docFront, setDocFront] = useState<string | null>('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600');
  const [docBack, setDocBack] = useState<string | null>('https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [livenessMessage, setLivenessMessage] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // 5. Verification & Solana State
  const [isVerifyingOnChain, setIsVerifyingOnChain] = useState(false);
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);
  const [sybilError, setSybilError] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  // Known mock citizenship numbers to simulate anti-sybil single person prevention
  const REGISTERED_CITIZENSHIPS = ['12-01-72-00192', '27-01-78-99999'];

  // Handle Copy Permanent Address to Current Address
  const handleCopyAddress = (checked: boolean) => {
    setSameAsPermanent(checked);
    if (checked) {
      setCurrProvince(permProvince);
      setCurrDistrict(permDistrict);
      setCurrLocalBody(permLocalBody);
      setCurrWardNo(permWardNo);
      setCurrTole(permTole);
    }
  };

  // Pre-fill Demo Data Helper
  const handlePrefillDemo = () => {
    setFullName('Aarav Sharma');
    setGender('Male');
    setDobBs('2055-04-12');
    setDobAd('1998-07-28');
    setFatherName('Hari Prasad Sharma');
    setMotherName('Sita Maya Sharma');
    setGrandfatherName('Bishnu Prasad Sharma');
    setMaritalStatus('Single');
    setOccupation('Civil Engineer');
    setPhoneNumber('9841234567');

    setPermProvince('Bagmati');
    setPermDistrict('Kathmandu');
    setPermLocalBody('Kathmandu Metropolitan City');
    setPermWardNo('4');
    setPermTole('Gairidhara Tole');

    setCurrProvince('Bagmati');
    setCurrDistrict('Kathmandu');
    setCurrLocalBody('Kathmandu Metropolitan City');
    setCurrWardNo('4');
    setCurrTole('Gairidhara Tole');
    setSameAsPermanent(true);

    setDocumentType('Citizenship');
    setDocumentNumber('27-01-81-04921');
    setIssuedDistrict('Kathmandu');
    setIssuedDate('2076-02-15 BS');

    setProfilePic('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');
    setDocFront('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600');
    setDocBack('https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600');
  };

  // Camera Capture for Live Selfie
  const startLiveSelfieCapture = async () => {
    setIsCameraActive(true);
    setLivenessMessage('Starting front HD camera...');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 400 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setLivenessMessage('Camera access simulated for sandbox preview.');
    }

    setTimeout(() => setLivenessMessage('Position face inside ring...'), 1000);
    setTimeout(() => setLivenessMessage('Blink twice to confirm live human biometric...'), 2000);
    setTimeout(() => {
      setLivenessMessage('✓ Face Biometric Captured');
      setProfilePic('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');
      setIsCameraActive(false);
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(t => t.stop());
      }
    }, 3200);
  };

  // Handle Mock File Upload
  const handleFileUpload = (type: 'profile' | 'front' | 'back', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const dummyUrl = URL.createObjectURL(file);
      if (type === 'profile') setProfilePic(dummyUrl);
      if (type === 'front') setDocFront(dummyUrl);
      if (type === 'back') setDocBack(dummyUrl);
    }
  };

  // Execute Solana On-Chain KYC Registration
  const handleFinalSolanaSubmit = async () => {
    setSybilError(null);
    setIsVerifyingOnChain(true);

    setVerificationLogs([
      'Parsing Full KYC Attributes (Personal, Address, Document, Media Hashes)...',
      `Hashing Document Number (${documentType}: ${documentNumber}) with SHA-256...`,
      'Querying Solana Devnet Global Citizen Registry PDA...',
    ]);

    await new Promise(r => setTimeout(r, 900));

    // Sybil Duplicate Registration Check
    if (REGISTERED_CITIZENSHIPS.includes(documentNumber)) {
      setIsVerifyingOnChain(false);
      setSybilError(`Security Breach Prevented: This ${documentType} Number (${documentNumber}) is ALREADY REGISTERED to another account on-chain. Sajha strictly enforces 1 Person = 1 Verified Account.`);
      return;
    }

    setVerificationLogs(prev => [
      ...prev,
      '✓ Sybil Check Passed: Unique individual confirmed on-chain.',
      'Pinning KYC Encrypted Payload & Biometric Hashes to IPFS...',
      'Deriving Token2022 Non-Transferable Soulbound KYC Badge PDA...',
      'Calling Sajha Anchor Program: register_kyc_account()...',
    ]);

    await new Promise(r => setTimeout(r, 1200));

    const sig = generateSolanaSignature();
    setVerificationLogs(prev => [
      ...prev,
      `Transaction Signature: ${sig.slice(0, 24)}...`,
      `Token2022 Soulbound KYC Mint: ${ATTESTOR_TOKEN_MINT.toBase58().slice(0, 18)}...`,
      '✓ SUCCESS: KYC Verification Authenticated & Soulbound Badge Minted!',
    ]);

    setIsVerifyingOnChain(false);
    setIsCompleted(true);
    confetti({ particleCount: 80, spread: 80 });

    setTimeout(() => {
      onVerificationSuccess({
        fullName: fullName || 'Aarav Sharma',
        phone: phoneNumber,
        citizenshipNo: documentNumber,
        voterId: `VOT-${documentNumber.slice(-5)}`,
        badgeMint: ATTESTOR_TOKEN_MINT.toBase58(),
        wardId: selectedWardId,
        district: permDistrict || 'Bhaktapur',
        localBody: permLocalBody || 'Bhaktapur Municipality',
        wardNo: permWardNo || '2',
        profilePicUrl: profilePic || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20">
              <Fingerprint className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <span>KYC Verification</span>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase">
                  1 Person = 1 Account
                </span>
              </h2>
              <p className="text-xs text-slate-400">Complete official citizen identification for Solana municipal voting</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrefillDemo}
              className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-950/80 border border-emerald-800/80 px-2.5 py-1 rounded-xl transition-all"
            >
              Auto-Fill Demo KYC
            </button>
            <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Wizard Stepper Bar */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 grid grid-cols-5 gap-1.5 text-xs text-center font-bold">
          <button 
            onClick={() => setStep(1)}
            className={`py-2 rounded-xl border transition-all flex items-center justify-center gap-1 ${
              step === 1 ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span>1. Personal</span>
          </button>

          <button 
            onClick={() => setStep(2)}
            className={`py-2 rounded-xl border transition-all flex items-center justify-center gap-1 ${
              step === 2 ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span>2. Address</span>
          </button>

          <button 
            onClick={() => setStep(3)}
            className={`py-2 rounded-xl border transition-all flex items-center justify-center gap-1 ${
              step === 3 ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span>3. Document</span>
          </button>

          <button 
            onClick={() => setStep(4)}
            className={`py-2 rounded-xl border transition-all flex items-center justify-center gap-1 ${
              step === 4 ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span>4. Media</span>
          </button>

          <button 
            onClick={() => setStep(5)}
            className={`py-2 rounded-xl border transition-all flex items-center justify-center gap-1 ${
              step === 5 ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span>5. Mint</span>
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: Personal Information */}
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <User className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">1. Personal Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Full Name */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-slate-300 font-bold flex items-center gap-1">
                    <span>Full Name (Must match ID exactly)</span>
                    <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Gender */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Mobile Phone (+977) *</label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Date of Birth BS */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Date of Birth (BS) *</label>
                  <input
                    type="text"
                    value={dobBs}
                    onChange={(e) => setDobBs(e.target.value)}
                    placeholder="YYYY-MM-DD (e.g. 2055-04-12)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Date of Birth AD */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Date of Birth (AD) *</label>
                  <input
                    type="text"
                    value={dobAd}
                    onChange={(e) => setDobAd(e.target.value)}
                    placeholder="YYYY-MM-DD (e.g. 1998-07-28)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Father's Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Father's Name *</label>
                  <input
                    type="text"
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    placeholder="Hari Prasad Sharma"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Mother's Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Mother's Name *</label>
                  <input
                    type="text"
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    placeholder="Sita Maya Sharma"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Grandfather's Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Grandfather's Name *</label>
                  <input
                    type="text"
                    value={grandfatherName}
                    onChange={(e) => setGrandfatherName(e.target.value)}
                    placeholder="Bishnu Prasad Sharma"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Marital Status */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Marital Status *</label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                  </select>
                </div>

                {/* Spouse's Name */}
                {maritalStatus === 'Married' && (
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-slate-300 font-bold">Spouse's Name (If married)</label>
                    <input
                      type="text"
                      value={spouseName}
                      onChange={(e) => setSpouseName(e.target.value)}
                      placeholder="Spouse Full Name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                )}

                {/* Occupation */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-slate-300 font-bold">Occupation *</label>
                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="e.g. Civil Engineer, Teacher, Business Owner"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Address Details */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">2. Address Details</h3>
              </div>

              {/* Permanent Address */}
              <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <div className="font-extrabold text-emerald-400 flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  <span>Permanent Address</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400">Province</label>
                    <select
                      value={permProvince}
                      onChange={(e) => setPermProvince(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                    >
                      <option value="Bagmati">Bagmati Province</option>
                      <option value="Gandaki">Gandaki Province</option>
                      <option value="Madhesh">Madhesh Province</option>
                      <option value="Koshi">Koshi Province</option>
                      <option value="Lumbini">Lumbini Province</option>
                      <option value="Sudurpashchim">Sudurpashchim Province</option>
                      <option value="Karnali">Karnali Province</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-400">District</label>
                    <input
                      type="text"
                      value={permDistrict}
                      onChange={(e) => setPermDistrict(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400">Local Body (Municipality)</label>
                    <input
                      type="text"
                      value={permLocalBody}
                      onChange={(e) => setPermLocalBody(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-400">Ward No.</label>
                      <input
                        type="text"
                        value={permWardNo}
                        onChange={(e) => setPermWardNo(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400">Tole / Village</label>
                      <input
                        type="text"
                        value={permTole}
                        onChange={(e) => setPermTole(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkbox Same Address */}
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  id="same-addr"
                  checked={sameAsPermanent}
                  onChange={(e) => handleCopyAddress(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
                <label htmlFor="same-addr" className="cursor-pointer font-medium">
                  Current address is same as permanent address
                </label>
              </div>

              {/* Current Address */}
              {!sameAsPermanent && (
                <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                  <div className="font-extrabold text-teal-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Current Address</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-slate-400">Province</label>
                      <input
                        type="text"
                        value={currProvince}
                        onChange={(e) => setCurrProvince(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400">District</label>
                      <input
                        type="text"
                        value={currDistrict}
                        onChange={(e) => setCurrDistrict(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400">Local Body (Municipality)</label>
                      <input
                        type="text"
                        value={currLocalBody}
                        onChange={(e) => setCurrLocalBody(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400">Ward No.</label>
                        <input
                          type="text"
                          value={currWardNo}
                          onChange={(e) => setCurrWardNo(e.target.value)}
                          className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400">Tole / Village</label>
                        <input
                          type="text"
                          value={currTole}
                          onChange={(e) => setCurrTole(e.target.value)}
                          className="w-full mt-1 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Document Details */}
          {step === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <FileText className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">3. Document Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Document Type */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-slate-300 font-bold">Document Type *</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {(['Citizenship', 'Passport', 'Driving License', 'Voter ID'] as const).map(dt => (
                      <button
                        key={dt}
                        type="button"
                        onClick={() => setDocumentType(dt)}
                        className={`py-2.5 px-3 rounded-xl border text-center transition-all ${
                          documentType === dt
                            ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow-md'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {dt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Document Number */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-slate-300 font-bold flex items-center justify-between">
                    <span>{documentType} Number *</span>
                    <span className="text-[10px] text-emerald-400 font-mono">Anti-Sybil Hash Key</span>
                  </label>
                  <input
                    type="text"
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    placeholder="e.g. 27-01-81-04921"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Issued District */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Issued District *</label>
                  <input
                    type="text"
                    value={issuedDistrict}
                    onChange={(e) => setIssuedDistrict(e.target.value)}
                    placeholder="Kathmandu"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Issued Date */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Issued Date (BS or AD) *</label>
                  <input
                    type="text"
                    value={issuedDate}
                    onChange={(e) => setIssuedDate(e.target.value)}
                    placeholder="2076-02-15 BS"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Ward Affiliation */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-slate-300 font-bold">Primary Voting Municipal Ward *</label>
                  <select
                    value={selectedWardId}
                    onChange={(e) => setSelectedWardId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                  >
                    {wards.map(w => (
                      <option key={w.id} value={w.id}>
                        {w.name} ({w.municipality}, {w.district} - {w.province})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Media Uploads & Biometrics */}
          {step === 4 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Camera className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">4. Media Uploads & Biometrics</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                
                {/* 1. Live Front-Facing Selfie */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col items-center text-center space-y-3">
                  <span className="font-extrabold text-white">Profile Picture / Selfie</span>
                  <p className="text-[10px] text-slate-400">Live front-facing photo</p>

                  <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-emerald-500 bg-slate-900 relative flex items-center justify-center">
                    {isCameraActive ? (
                      <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                    ) : profilePic ? (
                      <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-10 h-10 text-slate-600" />
                    )}
                  </div>

                  {livenessMessage && (
                    <div className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse">
                      {livenessMessage}
                    </div>
                  )}

                  <div className="flex gap-2 w-full">
                    <button
                      type="button"
                      onClick={startLiveSelfieCapture}
                      className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center gap-1"
                    >
                      <Camera className="w-3 h-3" />
                      Selfie
                    </button>
                    <label className="cursor-pointer flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] flex items-center justify-center gap-1">
                      <Upload className="w-3 h-3" />
                      Upload
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload('profile', e)} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* 2. Document Front */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col items-center text-center space-y-3">
                  <span className="font-extrabold text-white">Document Front</span>
                  <p className="text-[10px] text-slate-400">Clear photo of ID front side</p>

                  <div className="w-full h-28 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center">
                    {docFront ? (
                      <img src={docFront} alt="ID Front" className="w-full h-full object-cover" />
                    ) : (
                      <CreditCard className="w-8 h-8 text-slate-600" />
                    )}
                  </div>

                  <label className="cursor-pointer w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] flex items-center justify-center gap-1">
                    <Upload className="w-3 h-3" />
                    Upload Front
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload('front', e)} className="hidden" />
                  </label>
                </div>

                {/* 3. Document Back */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col items-center text-center space-y-3">
                  <span className="font-extrabold text-white">Document Back</span>
                  <p className="text-[10px] text-slate-400">Clear photo of ID back side</p>

                  <div className="w-full h-28 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center">
                    {docBack ? (
                      <img src={docBack} alt="ID Back" className="w-full h-full object-cover" />
                    ) : (
                      <CreditCard className="w-8 h-8 text-slate-600" />
                    )}
                  </div>

                  <label className="cursor-pointer w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] flex items-center justify-center gap-1">
                    <Upload className="w-3 h-3" />
                    Upload Back
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload('back', e)} className="hidden" />
                  </label>
                </div>

              </div>
            </div>
          )}

          {/* STEP 5: Solana On-Chain Verification & Badge Mint */}
          {step === 5 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">5. Solana On-Chain KYC Authenticator</h3>
              </div>

              {/* Summary Review Card */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-3">
                <div className="font-bold text-white flex justify-between border-b border-slate-800/80 pb-2">
                  <span>KYC Profile Review</span>
                  <span className="text-emerald-400 font-mono">1-Person-1-Account Validated</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-slate-300">
                  <div><span className="text-slate-500">Name:</span> <span className="font-bold text-white">{fullName}</span></div>
                  <div><span className="text-slate-500">Gender:</span> {gender}</div>
                  <div><span className="text-slate-500">DOB:</span> {dobBs} ({dobAd})</div>
                  <div><span className="text-slate-500">Document:</span> {documentType}</div>
                  <div><span className="text-slate-500">Doc No:</span> <span className="font-mono text-emerald-400">{documentNumber}</span></div>
                  <div><span className="text-slate-500">Ward:</span> {wards.find(w => w.id === selectedWardId)?.name || 'Ward No. 4'}</div>
                </div>
              </div>

              {/* Sybil Error Warning */}
              {sybilError && (
                <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-600/60 text-rose-200 text-xs flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-rose-300">Duplicate Anti-Sybil Flag</div>
                    <div className="mt-0.5">{sybilError}</div>
                  </div>
                </div>
              )}

              {/* Solana Terminal Logs */}
              {verificationLogs.length > 0 && (
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[11px] font-mono space-y-1.5 text-slate-300 max-h-40 overflow-y-auto">
                  {verificationLogs.map((log, idx) => (
                    <div key={idx} className={log.includes('✓') ? 'text-emerald-400 font-bold' : ''}>
                      {log}
                    </div>
                  ))}
                </div>
              )}

              {!isCompleted ? (
                <button
                  type="button"
                  disabled={isVerifyingOnChain}
                  onClick={handleFinalSolanaSubmit}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isVerifyingOnChain ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Verifying Anti-Sybil Registry on Solana...</span>
                    </>
                  ) : (
                    <>
                      <Fingerprint className="w-4 h-4" />
                      <span>Mint Token2022 Soulbound KYC Badge</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-950/90 border border-emerald-500 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="text-sm font-extrabold text-white">KYC Verification Completed!</div>
                  <p className="text-xs text-slate-300">
                    Your account is now authenticated as a verified voting citizen on Solana.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Wizard Footer Controls */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep(s => Math.max(1, s - 1) as any)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold disabled:opacity-30 transition-all flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep(s => Math.min(5, s + 1) as any)}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold transition-all flex items-center gap-1 shadow-md shadow-emerald-600/20"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : null}
        </div>

      </div>
    </div>
  );
};
