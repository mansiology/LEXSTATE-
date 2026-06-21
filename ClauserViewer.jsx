import React, { useState, useRef } from 'react';
import { FileSearch, ChevronDown, ChevronUp, Search, Upload, Plus, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
const initialClauses = [
  { id: 1, title: 'Governing Law', content: 'This Agreement and any dispute or claim (including non-contractual disputes or claims) arising out of or in connection with it or its subject matter or formation shall be governed by and construed in accordance with the law of the State of Delaware.', category: 'Jurisdiction' },
  { id: 2, title: 'Limitation of Liability', content: 'In no event shall either Party be liable to the other for any consequential, indirect, incidental, punitive, or special damages whatsoever, including without limitation, damages for loss of business profits, business interruption, loss of business information, and the like, arising out of this Agreement, even if such Party has been advised of the possibility of such damages.', category: 'Liability' },
  { id: 3, title: 'Termination for Cause', content: 'Either Party may terminate this Agreement immediately upon written notice to the other Party if the other Party materially breaches this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice of such breach.', category: 'Termination' },
  { id: 4, title: 'Confidentiality Obligations', content: 'The Receiving Party shall hold and maintain the Confidential Information in strictest confidence for the sole and exclusive benefit of the Disclosing Party. The Receiving Party shall carefully restrict access to Confidential Information to employees, contractors and third parties as is reasonably required.', category: 'Privacy' },
  { id: 5, title: 'Indemnification by Vendor', content: 'Vendor agrees to indemnify, defend and hold harmless the Company and its officers, directors, employees, and agents from and against any and all claims, demands, losses, costs, expenses, obligations, liabilities, damages, recoveries, and deficiencies.', category: 'Protection' },
  { id: 6, title: 'Severability Clause', content: 'If any provision of this Agreement is held to be invalid, illegal, or unenforceable, the validity, legality, and enforceability of the remaining provisions shall not in any way be affected or impaired thereby.', category: 'Structure' },
  { id: 7, title: 'Force Majeure', content: 'Neither party shall be liable for any failure or delay in performance under this Agreement for causes beyond its reasonable control, including, but not limited to, acts of God, war, terrorism, embargoes, blockades, strikes, and lockouts.', category: 'Liability' },
  { id: 8, title: 'Entire Agreement', content: 'This Agreement constitutes the entire understanding between the Parties concerning the subject matter hereof and supersedes all prior agreements, discussions, and understandings, whether written or oral, regarding such subject matter.', category: 'Structure' },
  { id: 9, title: 'Waiver', content: 'The failure of either party to enforce any provision of this Agreement shall not be construed as a waiver or limitation of that party\'s right to subsequently enforce and compel strict compliance with every provision of this Agreement.', category: 'Rights' },
  { id: 10, title: 'Amendments', content: 'No modification, amendment, or waiver of any provision of this Agreement shall be effective unless in writing and signed by the party against whom the modification, amendment or waiver is to be asserted.', category: 'Structure' }
];
const ClauseViewer = () => {
  const { addNotification } = useGlobalState();
  const [expandedId, setExpandedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [clauses, setClauses] = useState(initialClauses);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  
  const itemsPerPage = 5;
  const filteredClauses = clauses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.content.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const totalPages = Math.ceil(filteredClauses.length / itemsPerPage);
  const displayedClauses = filteredClauses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    
    // Simulate reading the file and extracting clauses
    setTimeout(() => {
      setIsUploading(false);
      setClauses(prev => [{
        id: Date.now(),
        title: `Extracted from ${file.name}: Non-Solicitation`,
        content: 'During the term of this Agreement and for a period of twelve (12) months thereafter, neither party shall directly or indirectly solicit any employee of the other party.',
        category: 'Employment'
      }, ...prev]);
      addNotification(`Document ${file.name} analyzed. 1 new clause extracted.`, 'success');
      setCurrentPage(1);
    }, 2000);
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 h-[calc(100vh-2rem)] flex flex-col"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <FileSearch className="text-gold" size={28} /> Smooth Clause Viewer
          </h1>
          <p className="text-gray-400 mt-2">Deep list rendering for long paragraphs with document analysis.</p>
        </div>
        
        <div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".txt,.pdf,.docx" 
          />
          <button 
            onClick={() => fileInputRef.current.click()}
            disabled={isUploading}
            className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-ivory font-medium transition-colors text-sm flex items-center gap-2 disabled:opacity-50"
          >
            {isUploading ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Upload size={16}/></motion.div> : <Upload size={16} />} 
            {isUploading ? 'Analyzing Document...' : 'Upload & Analyze Document'}
          </button>
        </div>
      </div>
      <div className="glass-panel rounded-2xl p-6 flex flex-col flex-1 min-h-0">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Search clauses to find meaning..."
            value={searchTerm}
            onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-ivory placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>
        <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
          {displayedClauses.map((clause) => (
            <div key={clause.id} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden transition-all">
              <button 
                onClick={() => setExpandedId(expandedId === clause.id ? null : clause.id)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-white/5 transition-colors text-left"
              >
                <div>
                  <h3 className="font-heading text-lg text-ivory flex items-center gap-2">
                    {clause.title}
                  </h3>
                  <span className="text-xs text-gold border border-gold/30 bg-gold/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                    {clause.category}
                  </span>
                </div>
                {expandedId === clause.id ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
              </button>
              
              <AnimatePresence>
                {expandedId === clause.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 overflow-hidden"
                  >
                    <div className="pt-4 border-t border-white/10 text-gray-300 leading-relaxed font-serif text-sm">
                      {clause.content}
                    </div>
                    <div className="mt-4 p-3 bg-black/40 rounded-lg border border-white/5">
                       <strong className="text-xs text-gray-500 uppercase">AI Meaning Analysis:</strong>
                       <p className="text-sm text-gray-400 mt-1">This clause establishes the foundational rules regarding {clause.category.toLowerCase()}. It ensures that both parties are aware of the limitations and jurisdictional boundaries.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {displayedClauses.length === 0 && (
            <div className="text-center py-8 text-gray-500">No clauses found.</div>
          )}
        </div>
        
        <div className="flex justify-center mt-6 gap-2 pt-4 border-t border-white/10">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${currentPage === page ? 'bg-gold text-black' : 'border border-white/10 hover:bg-white/5 text-gray-400'}`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
export default ClauseViewer;