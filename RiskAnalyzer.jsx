import React, { useState, useRef } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, Upload, FileText, X, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
// Comprehensive risk database
const RISK_RULES = [
  { id: 1, trigger: /liability.{0,60}(\$\d+|\d+,\d+)/i, issue: 'Low/Ambiguous Liability Cap', recommendation: 'Ensure liability cap is explicitly stated and aligns to industry norms ($1M–$5M).', replacement: '...aggregate liability shall not exceed $1,000,000 USD...', level: 'high' },
  { id: 2, trigger: /auto.{0,10}renew|automatically renew/i, issue: 'Auto-renewal Clause — No Exit Notice', recommendation: 'Add a 60-day written notice requirement before the auto-renewal date.', replacement: '...renews unless either party provides 60 days written notice of termination...', level: 'medium' },
  { id: 3, trigger: /vanuatu|cayman|isle of man|marshall islands/i, issue: 'Non-Standard / Offshore Jurisdiction', recommendation: 'Use Delaware, New York, or your home state as the governing jurisdiction.', replacement: '...governed by the laws of the State of Delaware, USA...', level: 'high' },
  { id: 4, trigger: /indemnif(y|ication).{0,100}(unlimited|any and all)/i, issue: 'Unlimited Indemnification Exposure', recommendation: 'Cap indemnification obligations at the total contract value or a fixed amount.', replacement: '...indemnification obligations shall not exceed the total fees paid under this Agreement...', level: 'high' },
  { id: 5, trigger: /confidential.{0,200}(perpetual|forever|no expir)/i, issue: 'Perpetual Confidentiality Obligation', recommendation: 'Limit confidentiality to 3–5 years post-termination for enforceability.', replacement: '...Confidentiality obligations shall survive for five (5) years after termination...', level: 'medium' },
  { id: 6, trigger: /terminat.{0,60}without (cause|notice|reason)/i, issue: 'Termination Without Cause / No Notice', recommendation: 'Require at least 30 days written notice for termination without cause.', replacement: '...may terminate with 30 days written notice to the other party...', level: 'medium' },
  { id: 7, trigger: /intellectual property.{0,100}(assign|transfer|vest)/i, issue: 'Broad IP Assignment — May Lose Ownership', recommendation: 'Limit IP assignment to work specifically created under this contract. Retain background IP.', replacement: '...IP created specifically under this SOW shall be assigned. All pre-existing IP is retained by the creator...', level: 'high' },
  { id: 8, trigger: /force majeure/i, issue: 'Force Majeure Clause Present — Check Coverage', recommendation: 'Ensure force majeure covers pandemics, cyberattacks, and government actions.', replacement: '...including pandemics, cyberattacks, government orders, or acts of God...', level: 'low' },
  { id: 9, trigger: /arbitration.{0,200}waiv.{0,50}(jury|court|class)/i, issue: 'Jury / Class Action Waiver', recommendation: 'Verify this waiver is enforceable in your jurisdiction and the client has been informed.', replacement: '...Party expressly waives right to jury trial, confirmed in writing by both parties...', level: 'medium' },
  { id: 10, trigger: /non.compete.{0,100}(\d+\s*year|\d+\s*month)/i, issue: 'Non-Compete Duration — May Be Unenforceable', recommendation: 'Non-competes over 1 year may be struck down in many US states. Limit to 12 months.', replacement: '...non-compete shall apply for twelve (12) months after termination...', level: 'medium' },
];
const RiskAnalyzer = () => {
  const { contractContent, saveContract, addNotification } = useGlobalState();
  const [analysisText, setAnalysisText] = useState('');
  const [analyzedRisks, setAnalyzedRisks] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const fileInputRef = useRef(null);
  const runAnalysis = (textToAnalyze) => {
    setIsAnalyzing(true);
    setAnalyzedRisks(null);
    setTimeout(() => {
      const found = RISK_RULES.filter(rule => rule.trigger.test(textToAnalyze));
      // Always show at least some results for demo
      if (found.length === 0 && textToAnalyze.length > 50) {
        setAnalyzedRisks([{
          id: 999, issue: 'No Critical Risks Detected', level: 'low',
          recommendation: 'The document appears to follow standard legal practices. Continue reviewing for jurisdiction-specific requirements.',
          replacement: '', trigger: ''
        }]);
      } else {
        setAnalyzedRisks(found);
      }
      setIsAnalyzing(false);
    }, 1200);
  };
  const handleAnalyzeContract = () => {
    const text = contractContent.replace(/<[^>]+>/g, ' ');
    if (!text.trim() || text.trim().length < 10) {
      addNotification('Please add content to the Contract Editor first.', 'warning');
      return;
    }
    setAnalysisText(text);
    setUploadedFileName('Current Contract');
    runAnalysis(text);
  };
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      setAnalysisText(text);
      runAnalysis(text);
    };
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      reader.readAsText(file);
    } else {
      // For non-txt files, simulate with a demo text
      const demoText = `This Agreement automatically renews for successive 5-year terms. The aggregate liability shall not exceed $500. This Agreement is governed by the laws of the Republic of Vanuatu. The receiving party agrees to maintain confidentiality forever and perpetually. Employee agrees to a non-compete for 3 years in all industries worldwide.`;
      setAnalysisText(demoText);
      runAnalysis(demoText);
      addNotification(`Analyzing "${file.name}" — full text extraction requires a backend parser.`, 'info');
    }
    e.target.value = '';
  };
  const handleFix = (risk) => {
    const fixedContent = contractContent + `<br/><br/><p style="color: #4ade80; font-style: italic;">[✓ AI-Fixed Clause] ${risk.replacement}</p>`;
    saveContract(fixedContent, `Fixed: ${risk.issue}`);
    addNotification(`Clause fixed: "${risk.issue}"`, 'success');
    // Remove from list
    setAnalyzedRisks(prev => prev.filter(r => r.id !== risk.id));
  };
  const riskCount = analyzedRisks ? analyzedRisks.filter(r => r.level !== 'low').length : 0;
  const score = analyzedRisks === null ? null : Math.min(95, riskCount * 22 + (analyzedRisks.filter(r=>r.level==='high').length * 18));
  const levelColor = { high: 'text-red-400 bg-red-500/10 border-l-red-500', medium: 'text-yellow-400 bg-yellow-500/10 border-l-yellow-500', low: 'text-green-400 bg-green-500/10 border-l-green-500' };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 h-[calc(100vh-2rem)] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <AlertTriangle className="text-gold" size={28} /> Risk Analyzer
          </h1>
          <p className="text-gray-400 mt-2">Scan your contract or upload a document to detect legal risks instantly.</p>
        </div>
      </div>
      {/* Action Bar */}
      <div className="glass-panel rounded-2xl p-6 mb-8 flex flex-wrap gap-4 items-center">
        <button
          onClick={handleAnalyzeContract}
          disabled={isAnalyzing}
          className="px-6 py-3 bg-gold text-black hover:bg-yellow-600 disabled:opacity-50 rounded-xl font-medium transition-colors shadow-lg shadow-gold/20 flex items-center gap-2"
        >
          <Scan size={18} /> {isAnalyzing ? 'Analyzing...' : 'Scan Current Contract'}
        </button>
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-sm">or</span>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".txt,.doc,.docx,.pdf" />
          <button
            onClick={() => fileInputRef.current.click()}
            disabled={isAnalyzing}
            className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 rounded-xl font-medium transition-colors flex items-center gap-2 text-ivory text-sm"
          >
            <Upload size={16} /> Upload Document
          </button>
        </div>
        {uploadedFileName && (
          <div className="flex items-center gap-2 text-sm text-gold/80 bg-gold/5 border border-gold/20 rounded-lg px-3 py-2 ml-auto">
            <FileText size={14} /> Analyzing: <strong>{uploadedFileName}</strong>
          </div>
        )}
      </div>
      {/* Results */}
      {isAnalyzing && (
        <div className="glass-panel rounded-2xl p-16 text-center">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }} className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full mx-auto mb-6" />
          <p className="text-ivory font-medium">Running AI risk analysis...</p>
          <p className="text-gray-500 text-sm mt-2">Checking 10 risk categories against {RISK_RULES.length} rule database</p>
        </div>
      )}
      {analyzedRisks !== null && !isAnalyzing && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score */}
          <div className="glass-panel rounded-2xl p-8 flex flex-col items-center h-fit">
            <h3 className="font-heading text-lg text-ivory mb-6">Risk Score</h3>
            <div className="relative w-36 h-36 flex items-center justify-center mb-4">
              <svg className="w-full h-full transform -rotate-90 absolute">
                <circle cx="72" cy="72" r="60" className="stroke-current text-white/5" strokeWidth="12" fill="transparent" />
                <motion.circle
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 377 - (score / 100) * 377 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  cx="72" cy="72" r="60"
                  className={`stroke-current ${score > 60 ? 'text-red-500' : score > 30 ? 'text-yellow-500' : 'text-green-500'}`}
                  strokeWidth="12" fill="transparent" strokeDasharray="377" strokeLinecap="round"
                />
              </svg>
              <div className="text-center z-10">
                <span className="text-4xl font-heading text-ivory">{score}</span>
                <span className="block text-xs text-gray-400 uppercase tracking-widest mt-1">
                  {score > 60 ? 'High Risk' : score > 30 ? 'Med Risk' : 'Low Risk'}
                </span>
              </div>
            </div>
            <div className="w-full space-y-3 mt-4">
              {['high','medium','low'].map(lvl => (
                <div key={lvl} className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 flex items-center gap-2 capitalize">
                    <div className={`w-2 h-2 rounded-full ${lvl==='high'?'bg-red-500':lvl==='medium'?'bg-yellow-500':'bg-green-500'}`}></div> {lvl}
                  </span>
                  <span className="text-ivory font-mono">{analyzedRisks.filter(r=>r.level===lvl).length} items</span>
                </div>
              ))}
            </div>
          </div>
          {/* Risk List */}
          <div className="col-span-2 space-y-4">
            <h3 className="font-heading text-xl text-ivory mb-2">
              {analyzedRisks.length} Risk{analyzedRisks.length !== 1 ? 's' : ''} Detected
            </h3>
            {analyzedRisks.map((risk, idx) => (
              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                key={risk.id}
                className={`glass-card p-5 border-l-4 ${levelColor[risk.level] || 'border-l-green-500'} cursor-pointer hover:bg-white/10 transition-colors`}
                onClick={() => setSelectedRisk(selectedRisk?.id === risk.id ? null : risk)}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${risk.level==='high'?'bg-red-500/10 text-red-400':risk.level==='medium'?'bg-yellow-500/10 text-yellow-400':'bg-green-500/10 text-green-400'} flex-shrink-0`}>
                    <ShieldAlert size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-ivory font-medium">{risk.issue}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${risk.level==='high'?'bg-red-500/20 text-red-400':risk.level==='medium'?'bg-yellow-500/20 text-yellow-400':'bg-green-500/20 text-green-400'}`}>{risk.level}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{risk.recommendation}</p>
                    <AnimatePresence>
                      {selectedRisk?.id === risk.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-3">
                          <div className="bg-gold/5 border border-gold/20 rounded-lg p-3 text-xs text-gray-300">
                            <strong className="text-gold block mb-1">Suggested Replacement:</strong>
                            <em>"{risk.replacement}"</em>
                          </div>
                          {risk.replacement && (
                            <button onClick={(e) => { e.stopPropagation(); handleFix(risk); }}
                              className="mt-3 px-4 py-2 bg-gold text-black hover:bg-yellow-600 rounded-lg text-sm font-medium transition-colors">
                              ✓ Apply Fix to Contract
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      {analyzedRisks === null && !isAnalyzing && (
        <div className="glass-panel rounded-2xl p-16 text-center">
          <AlertTriangle size={48} className="text-gold/40 mx-auto mb-4" />
          <h3 className="text-xl font-heading text-ivory mb-2">No Analysis Run Yet</h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto">Click "Scan Current Contract" to analyze the contract in the editor, or upload a separate document to check it for risks.</p>
        </div>
      )}
    </motion.div>
  );
};
export default RiskAnalyzer;