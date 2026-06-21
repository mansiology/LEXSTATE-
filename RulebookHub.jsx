import React, { useState } from 'react';
import { Scale, Search, FileText, ChevronRight, Plus, X, BookOpen, ExternalLink, Shield, AlertTriangle, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
const DEFAULT_RULES = [
  {
    id: 1, title: 'GDPR Data Privacy', category: 'Compliance',
    description: 'General Data Protection Regulation guidelines for user data handling and consent.',
    fullText: 'The General Data Protection Regulation (GDPR) requires organizations to process personal data lawfully, fairly, and transparently. Data subjects have rights to access, rectify, erase, and port their data. Organizations must appoint a Data Protection Officer (DPO) if they process data at large scale. Breach notification must occur within 72 hours.',
    url: 'https://gdpr.eu/what-is-gdpr/',
    icon: Shield
  },
  {
    id: 2, title: 'CCPA Consumer Rights', category: 'Compliance',
    description: 'California Consumer Privacy Act requirements for data deletion and opt-out.',
    fullText: 'The California Consumer Privacy Act (CCPA) gives California consumers the right to know what personal data is collected, the right to delete it, the right to opt-out of its sale, and the right to non-discrimination. Businesses must respond to requests within 45 days and provide a "Do Not Sell My Personal Information" link.',
    url: 'https://oag.ca.gov/privacy/ccpa',
    icon: Shield
  },
  {
    id: 3, title: 'Standard NDA Terms', category: 'Corporate',
    description: 'Baseline requirements for mutual non-disclosure agreements.',
    fullText: 'A standard NDA should define: (1) what constitutes Confidential Information; (2) exclusions such as publicly known information; (3) the obligations of the receiving party — typically to use reasonable care and not disclose to third parties; (4) permitted disclosures (e.g., legal compulsion); (5) term and survival period (typically 3-5 years).',
    url: 'https://www.law.cornell.edu/wex/nondisclosure_agreement',
    icon: FileText
  },
  {
    id: 4, title: 'HIPAA Healthcare Privacy', category: 'Healthcare',
    description: 'Health Insurance Portability and Accountability Act for PHI handling.',
    fullText: 'HIPAA\'s Privacy Rule protects individually identifiable health information (PHI). Covered entities must obtain patient authorization before using PHI for purposes beyond treatment, payment, or healthcare operations. Business Associate Agreements (BAAs) are required with all vendors who access PHI. Violations can result in civil penalties up to $1.9M per violation category per year.',
    url: 'https://www.hhs.gov/hipaa/index.html',
    icon: Shield
  },
  {
    id: 5, title: 'SOX Compliance', category: 'Corporate',
    description: 'Sarbanes-Oxley Act financial reporting and audit requirements.',
    fullText: 'The Sarbanes-Oxley Act (SOX) requires public companies to maintain accurate financial records, implement internal controls, and have those controls audited annually (Section 404). CEOs and CFOs must personally certify financial statements under penalty of criminal prosecution. Whistleblower protections are mandated under Section 806.',
    url: 'https://www.sec.gov/about/laws/soa2002.pdf',
    icon: Globe
  },
  {
    id: 6, title: 'Employment At-Will Doctrine', category: 'Employment',
    description: 'US at-will employment baseline rules and major exceptions.',
    fullText: 'Under at-will employment, either party may terminate the relationship at any time, for any reason not prohibited by law. Key exceptions include: (1) Public Policy Exception — firing for refusing to break the law; (2) Implied Contract Exception — employee handbook language creating obligations; (3) Good Faith Exception — recognized in a minority of states. Always check state-specific statutes.',
    url: 'https://www.dol.gov/general/topic/termination',
    icon: AlertTriangle
  },
  {
    id: 7, title: 'UCC Sales Article 2', category: 'Sales',
    description: 'Uniform Commercial Code Article 2 governing goods transactions.',
    fullText: 'UCC Article 2 governs contracts for the sale of goods (not services) valued over $500. Key provisions: implied warranty of merchantability (goods must be fit for ordinary use); implied warranty of fitness for a particular purpose; perfect tender rule (buyer may reject non-conforming goods); and the statute of frauds requirement for written contracts over $500.',
    url: 'https://www.law.cornell.edu/ucc/2',
    icon: Scale
  },
  {
    id: 8, title: 'IP Assignment Standards', category: 'Intellectual Property',
    description: 'Best practices for intellectual property assignment and retention.',
    fullText: 'IP assignment clauses should distinguish between: (1) Background IP — pre-existing work, retained by creator; (2) Foreground IP — created specifically for the project, typically assigned to client; (3) Residuals — general knowledge retained by contractor. Always carve out employee\'s pre-existing IP and side projects. Moral rights (in some jurisdictions) cannot be assigned.',
    url: 'https://www.wipo.int/wipo_magazine/en/2013/05/article_0003.html',
    icon: Globe
  },
];
const RulebookHub = () => {
  const { rules, setRules, addNotification } = useGlobalState();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingRule, setViewingRule] = useState(null);
  const [newRule, setNewRule] = useState({ title: '', category: 'Compliance', description: '', fullText: '', url: '' });
  // Merge default rules with user-added rules from global state (avoid duplicates)
  const allRules = [
    ...DEFAULT_RULES,
    ...rules.filter(r => !DEFAULT_RULES.find(dr => dr.id === r.id))
  ];
  const categories = ['All', 'Compliance', 'Corporate', 'Sales', 'Healthcare', 'Employment', 'Intellectual Property'];
  const filteredRules = allRules.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  const handleAddRule = (e) => {
    e.preventDefault();
    if (!newRule.title || !newRule.description) return;
    setRules(prev => [{ ...newRule, id: Date.now(), icon: FileText }, ...prev]);
    setIsAddModalOpen(false);
    setNewRule({ title: '', category: 'Compliance', description: '', fullText: '', url: '' });
    addNotification('New regulation added to Rulebook', 'success');
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 flex flex-col h-[calc(100vh-2rem)] relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <Scale className="text-gold" size={28} /> Rulebook Hub
          </h1>
          <p className="text-gray-400 mt-2">Central compliance rules database — click any rule to read full details.</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="px-4 py-2 bg-gold text-black hover:bg-yellow-600 rounded-lg font-medium transition-colors text-sm shadow-lg shadow-gold/20 flex items-center gap-2">
          <Plus size={16} /> Add Regulation
        </button>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        <input type="text" placeholder="Search rules, acts, or policies..." value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-dark-gray/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-ivory placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors" />
      </div>
      <div className="grid grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Categories */}
        <div className="col-span-1 glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="font-heading text-lg text-ivory mb-4 pb-4 border-b border-white/10">Categories</h3>
          <ul className="space-y-2 flex-1 overflow-y-auto custom-scrollbar pr-2">
            {categories.map(cat => (
              <li key={cat}>
                <button onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat ? 'bg-gold/10 text-gold font-medium border border-gold/20' : 'text-gray-400 hover:bg-white/5 hover:text-ivory'}`}>
                  {cat}
                  <span className="float-right text-xs opacity-50">
                    {cat === 'All' ? allRules.length : allRules.filter(r => r.category === cat).length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {/* Rules Grid */}
        <div className="col-span-3 glass-panel rounded-2xl p-6 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRules.map((rule, idx) => {
              const Icon = rule.icon || FileText;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.04 }}
                  key={rule.id}
                  onClick={() => setViewingRule(rule)}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-gold/40 hover:bg-white/10 transition-all cursor-pointer group flex flex-col"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/5 text-[10px] uppercase tracking-wider text-gray-300 border border-white/10">{rule.category}</span>
                    <Icon size={16} className="text-gray-500 group-hover:text-gold transition-colors" />
                  </div>
                  <h4 className="font-heading text-lg text-ivory mb-2 group-hover:text-gold transition-colors">{rule.title}</h4>
                  <p className="text-sm text-gray-400 line-clamp-2 flex-1">{rule.description}</p>
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1"><BookOpen size={12}/> Active Rule</span>
                    <span className="flex items-center gap-1 text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                      View Full Rule <ChevronRight size={14} />
                    </span>
                  </div>
                </motion.div>
              );
            })}
            {filteredRules.length === 0 && (
              <div className="col-span-2 text-center py-12 text-gray-500">No rules found matching criteria.</div>
            )}
          </div>
        </div>
      </div>
      {/* View Rule Modal */}
      <AnimatePresence>
        {viewingRule && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setViewingRule(null)}>
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel w-full max-w-2xl max-h-[85vh] rounded-2xl border-gold/20 flex flex-col overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-black/30">
                <div>
                  <span className="text-xs text-gold uppercase tracking-widest">{viewingRule.category}</span>
                  <h2 className="text-2xl font-heading text-gold mt-1">{viewingRule.title}</h2>
                </div>
                <button onClick={() => setViewingRule(null)} className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"><X size={20}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">Summary</h3>
                  <p className="text-gray-400 leading-relaxed">{viewingRule.description}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">Full Rule Details</h3>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-gray-300 text-sm leading-relaxed font-serif">
                    {viewingRule.fullText || 'Detailed content for this rule. In a production environment, this would contain the full regulatory text, key requirements, penalties for non-compliance, and applicable jurisdictions.'}
                  </div>
                </div>
                {viewingRule.url && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">Official Source</h3>
                    <a href={viewingRule.url} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm bg-blue-500/5 border border-blue-500/20 rounded-lg px-4 py-3">
                      <ExternalLink size={16}/> {viewingRule.url}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Add Rule Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="glass-panel w-full max-w-md rounded-2xl p-8 border-gold/20">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-heading text-gold">Add Regulation</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-white"><X size={24}/></button>
              </div>
              <form onSubmit={handleAddRule} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Title *</label>
                  <input required value={newRule.title} onChange={e => setNewRule({...newRule, title: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-ivory focus:border-gold outline-none" placeholder="e.g. FERPA Education Privacy" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Category</label>
                  <select value={newRule.category} onChange={e => setNewRule({...newRule, category: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg p-2.5 text-ivory focus:border-gold outline-none">
                    {categories.filter(c=>c!=='All').map(c => <option key={c} value={c} className="bg-black">{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Short Description *</label>
                  <input required value={newRule.description} onChange={e => setNewRule({...newRule, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-ivory focus:border-gold outline-none" placeholder="Brief summary of this regulation" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Full Rule Text</label>
                  <textarea value={newRule.fullText} onChange={e => setNewRule({...newRule, fullText: e.target.value})} rows="3" className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-ivory focus:border-gold outline-none resize-none custom-scrollbar" placeholder="Full regulatory details..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Official Source URL</label>
                  <input value={newRule.url} onChange={e => setNewRule({...newRule, url: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-ivory focus:border-gold outline-none" placeholder="https://..." />
                </div>
                <button type="submit" className="w-full py-3 bg-gold text-black rounded-lg font-medium hover:bg-yellow-600 transition-colors mt-4">Save Regulation</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
export default RulebookHub;