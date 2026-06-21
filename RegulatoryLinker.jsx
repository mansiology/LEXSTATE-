import React, { useState } from 'react';
import { Link2, Search, ArrowRight, ExternalLink, X, FileText, Plus, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
// Comprehensive policy database
const POLICY_DATABASE = [
  { id: 'gdpr', name: 'GDPR — General Data Protection Regulation', jurisdiction: 'EU', url: 'https://gdpr.eu/what-is-gdpr/', keywords: ['data', 'privacy', 'personal', 'processing', 'consent'], summary: 'Requires lawful processing of EU citizen personal data. Key obligations: consent, data minimization, breach notification within 72 hrs.', plain: 'This means: if your contract involves collecting or storing personal data of EU residents, you MUST have a lawful basis (consent, contract necessity, legitimate interest). You must tell users what you collect and how to delete it.' },
  { id: 'ccpa', name: 'CCPA — California Consumer Privacy Act', jurisdiction: 'USA (CA)', url: 'https://oag.ca.gov/privacy/ccpa', keywords: ['california', 'consumer', 'privacy', 'data', 'opt-out'], summary: 'Grants California residents rights to know, delete, and opt-out of sale of their personal information.', plain: 'If you sell personal data of California residents, you must provide a "Do Not Sell" link and respond to deletion requests within 45 days.' },
  { id: 'hipaa', name: 'HIPAA — Health Insurance Portability Act', jurisdiction: 'USA', url: 'https://www.hhs.gov/hipaa/index.html', keywords: ['health', 'medical', 'patient', 'phi', 'healthcare'], summary: 'Protects patient health information (PHI). Requires Business Associate Agreements for vendors accessing PHI.', plain: 'Any clause involving healthcare data must comply with HIPAA. Unauthorized disclosure of PHI can result in fines up to $1.9M per year.' },
  { id: 'mha-it', name: 'IT Act 2000 — India Information Technology Act', jurisdiction: 'India', url: 'https://www.mha.gov.in/en/acts', keywords: ['india', 'information technology', 'cyber', 'digital', 'electronic'], summary: 'Governs electronic commerce, digital signatures, and cybercrime in India. Section 43A covers reasonable security practices.', plain: 'If your contract is governed by Indian law and involves IT services, Section 43A requires "reasonable security practices" for personal data. Failure to comply attracts compensation liability.' },
  { id: 'arbitration', name: 'Arbitration & Conciliation Act 1996 — India', jurisdiction: 'India', url: 'https://www.mha.gov.in/en/acts', keywords: ['arbitration', 'dispute', 'conciliation', 'india', 'award'], summary: 'Governs domestic and international commercial arbitration in India. Foreign awards are enforceable.', plain: 'If your contract uses arbitration for disputes under Indian law, this Act governs the process. Arbitral awards are final and enforceable as court decrees.' },
  { id: 'ucc2', name: 'UCC Article 2 — Sale of Goods', jurisdiction: 'USA', url: 'https://www.law.cornell.edu/ucc/2', keywords: ['goods', 'sale', 'product', 'warranty', 'merchant'], summary: 'Governs contracts for sale of goods in the US. Includes implied warranties and perfect tender rule.', plain: 'If your contract sells goods (not services), UCC Article 2 implies a warranty of merchantability. The buyer may reject non-conforming goods under the "perfect tender" rule.' },
  { id: 'sox', name: 'Sarbanes-Oxley Act (SOX)', jurisdiction: 'USA', url: 'https://www.sec.gov/about/laws/soa2002.pdf', keywords: ['audit', 'financial', 'reporting', 'public company', 'internal controls'], summary: 'Requires public companies to maintain accurate financial records and implement internal controls.', plain: 'If this contract relates to a public company\'s financials, SOX Section 302/404 requires CEO/CFO certification and annual audit of internal controls. Non-compliance risks criminal prosecution.' },
  { id: 'wipo', name: 'WIPO IP Treaty — Intellectual Property', jurisdiction: 'International', url: 'https://www.wipo.int/treaties/en/', keywords: ['intellectual property', 'patent', 'trademark', 'copyright', 'ip'], summary: 'International framework for IP protection across 193 member countries.', plain: 'IP assignments in international contracts should specify which country\'s IP law applies. WIPO treaties ensure your patents and trademarks are recognized internationally.' },
];
const RegulatoryLinker = () => {
  const { addNotification } = useGlobalState();
  const [links, setLinks] = useState([
    { id: 1, clause: 'Data Processing Agreement', policy: POLICY_DATABASE[0], note: 'Auto-linked by AI' },
    { id: 2, clause: 'Dispute Resolution', policy: POLICY_DATABASE[4], note: 'Auto-linked by AI' },
  ]);
  const [clauseInput, setClauseInput] = useState('');
  const [policySearch, setPolicySearch] = useState('');
  const [matchedPolicies, setMatchedPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [viewingPolicy, setViewingPolicy] = useState(null);
  const handlePolicySearch = (val) => {
    setPolicySearch(val);
    if (!val.trim()) { setMatchedPolicies([]); return; }
    const results = POLICY_DATABASE.filter(p =>
      p.name.toLowerCase().includes(val.toLowerCase()) ||
      p.keywords.some(k => k.includes(val.toLowerCase())) ||
      p.jurisdiction.toLowerCase().includes(val.toLowerCase())
    );
    setMatchedPolicies(results);
  };
  const handleAutoMatch = () => {
    if (!clauseInput.trim()) return;
    const lower = clauseInput.toLowerCase();
    const matched = POLICY_DATABASE.filter(p =>
      p.keywords.some(k => lower.includes(k))
    );
    if (matched.length > 0) {
      setMatchedPolicies(matched);
      setPolicySearch('AI found ' + matched.length + ' match(es)');
      addNotification('AI found ' + matched.length + ' matching policy/policies!', 'success');
    } else {
      setMatchedPolicies([]);
      addNotification('No exact policy match. Try searching manually.', 'info');
    }
  };
  const handleCreateLink = (policy) => {
    if (!clauseInput.trim()) { addNotification('Please enter a clause name first.', 'warning'); return; }
    const already = links.find(l => l.clause === clauseInput && l.policy.id === policy.id);
    if (already) { addNotification('This link already exists.', 'info'); return; }
    setLinks(prev => [{ id: Date.now(), clause: clauseInput, policy, note: 'Manually linked' }, ...prev]);
    setClauseInput('');
    setPolicySearch('');
    setMatchedPolicies([]);
    setSelectedPolicy(null);
    addNotification('Regulatory link created!', 'success');
  };
  const handleRemoveLink = (id) => {
    setLinks(prev => prev.filter(l => l.id !== id));
    addNotification('Link removed', 'info');
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 h-[calc(100vh-2rem)] flex flex-col relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <Link2 className="text-gold" size={28} /> Regulatory Linker
          </h1>
          <p className="text-gray-400 mt-2">Link contract clauses to international legal codes. Click any policy to read it.</p>
        </div>
        <div className="text-xs text-gray-500 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 flex items-center gap-2">
          <CheckCircle2 size={12} className="text-green-400"/> {POLICY_DATABASE.length} policies in database
        </div>
      </div>
      {/* Linker Tool */}
      <div className="glass-panel rounded-2xl p-6 mb-8">
        <h3 className="font-heading text-ivory mb-4 text-sm uppercase tracking-wider">Create a New Link</h3>
        <div className="flex gap-4 items-start flex-wrap">
          {/* Clause input */}
          <div className="flex-1 min-w-48">
            <label className="block text-xs text-gray-500 mb-1.5">Contract Clause</label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-gray-400" size={16} />
              <input type="text" placeholder="e.g. Data Processing Agreement"
                value={clauseInput}
                onChange={e => setClauseInput(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-ivory placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors text-sm" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-end pb-1">
            <button onClick={handleAutoMatch} className="px-4 py-2.5 bg-white/5 border border-white/10 hover:bg-gold/10 hover:border-gold/30 rounded-xl text-xs text-gold transition-colors whitespace-nowrap">
              🤖 Auto-Match
            </button>
          </div>
          {/* Policy search */}
          <div className="flex-1 min-w-48">
            <label className="block text-xs text-gray-500 mb-1.5">Search Legal Policy Database</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={16} />
              <input type="text" placeholder="Search GDPR, HIPAA, India IT Act..."
                value={policySearch}
                onChange={e => handlePolicySearch(e.target.value)}
                className="w-full bg-gold/5 border border-gold/20 rounded-xl py-2.5 pl-10 pr-4 text-gold placeholder:text-gold/40 focus:outline-none focus:border-gold transition-colors text-sm" />
            </div>
          </div>
        </div>
        {/* Policy Dropdown Results */}
        <AnimatePresence>
          {matchedPolicies.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {matchedPolicies.map(policy => (
                <div key={policy.id}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedPolicy?.id === policy.id ? 'border-gold bg-gold/10' : 'border-white/10 bg-white/5 hover:border-gold/30 hover:bg-white/10'}`}
                  onClick={() => setSelectedPolicy(policy)}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs text-gold/70 bg-gold/10 px-2 py-0.5 rounded-full">{policy.jurisdiction}</span>
                    {selectedPolicy?.id === policy.id && <CheckCircle2 size={14} className="text-gold"/>}
                  </div>
                  <p className="text-ivory text-sm font-medium mt-2">{policy.name}</p>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{policy.summary}</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={e => { e.stopPropagation(); setViewingPolicy(policy); }}
                      className="text-xs text-blue-400 hover:underline flex items-center gap-1">
                      <ExternalLink size={11}/> Read Policy
                    </button>
                    <button onClick={e => { e.stopPropagation(); handleCreateLink(policy); }}
                      className="text-xs bg-gold text-black px-3 py-1 rounded-lg hover:bg-yellow-600 transition-colors ml-auto">
                      + Link
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Active Links Tree */}
      <h3 className="font-heading text-xl text-ivory mb-4">Active Links ({links.length})</h3>
      <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pb-4">
        {links.map((link, idx) => (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.08 }}
            key={link.id} className="flex items-stretch gap-4">
            {/* Clause card */}
            <div className="flex-1 glass-card p-4 border-l-4 border-l-white/20">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Contract Clause</span>
              <h4 className="font-serif text-ivory text-base">{link.clause}</h4>
              <span className="text-[10px] text-gray-600 mt-1">{link.note}</span>
            </div>
            {/* Connector */}
            <div className="flex flex-col items-center justify-center px-1">
              <div className="w-8 h-px bg-gold/40"></div>
              <div className="p-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold shadow-[0_0_8px_rgba(201,166,107,0.2)] my-[-10px] z-10">
                <Link2 size={12} />
              </div>
              <div className="w-8 h-px bg-gold/40"></div>
            </div>
            {/* Policy card — clickable */}
            <div className="flex-1 glass-card p-4 border-l-4 border-l-gold/50 bg-gold/5 cursor-pointer hover:bg-gold/10 transition-colors group"
              onClick={() => setViewingPolicy(link.policy)}>
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] text-gold uppercase tracking-wider">{link.policy.jurisdiction}</span>
                <span className="text-gold/50 text-[10px] flex items-center gap-1 group-hover:text-gold transition-colors">Click to read <ExternalLink size={10}/></span>
              </div>
              <h4 className="font-heading text-gold text-sm font-medium mb-1">{link.policy.name}</h4>
              <p className="text-xs text-gray-400 line-clamp-2">{link.policy.summary}</p>
            </div>
            <button onClick={() => handleRemoveLink(link.id)} className="text-gray-600 hover:text-red-400 transition-colors p-1 self-center">
              <X size={16}/>
            </button>
          </motion.div>
        ))}
        {links.length === 0 && (
          <div className="glass-panel rounded-2xl p-12 text-center text-gray-500">
            <Link2 size={40} className="mx-auto mb-4 text-gray-700"/>
            <p>No links created yet. Enter a clause and search for a policy above.</p>
          </div>
        )}
      </div>
      {/* Policy Detail Modal */}
      <AnimatePresence>
        {viewingPolicy && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setViewingPolicy(null)}>
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border-gold/20 overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-black/50">
                <div>
                  <span className="text-xs text-gold/70 uppercase tracking-widest">{viewingPolicy.jurisdiction}</span>
                  <h2 className="text-2xl font-heading text-gold mt-1">{viewingPolicy.name}</h2>
                </div>
                <button onClick={() => setViewingPolicy(null)} className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10"><X size={20}/></button>
              </div>
              <div className="p-6 flex-1 overflow-y-auto custom-scrollbar space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2"><FileText size={14} className="text-gold"/> Legal Summary</h3>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-gray-300 text-sm leading-relaxed font-serif">
                    {viewingPolicy.summary}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2"><CheckCircle2 size={14} className="text-green-400"/> Plain English</h3>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 text-green-100/80 text-sm leading-relaxed">
                    <strong>What this means for your contract:</strong><br/>{viewingPolicy.plain}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">Official Source</h3>
                  <a href={viewingPolicy.url} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm bg-blue-500/5 border border-blue-500/20 rounded-xl px-4 py-3">
                    <ExternalLink size={16}/> {viewingPolicy.url}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
export default RegulatoryLinker;