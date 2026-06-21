import React, { useState, useMemo } from 'react';
import { Search, Book, Bookmark, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
const dummyData = [
  { id: 1, term: 'Force Majeure', category: 'Liability', usageCount: 42, definition: 'Unforeseeable circumstances that prevent someone from fulfilling a contract.' },
  { id: 2, term: 'Indemnification', category: 'Protection', usageCount: 89, definition: 'Security against or exemption from legal responsibility for one\'s actions.' },
  { id: 3, term: 'Severability', category: 'Structure', usageCount: 15, definition: 'A provision allowing the remainder of a contract to remain in force if one part is illegal.' },
  { id: 4, term: 'Jurisdiction', category: 'Dispute', usageCount: 120, definition: 'The official power to make legal decisions and judgments.' },
  { id: 5, term: 'Confidentiality', category: 'Privacy', usageCount: 200, definition: 'A set of rules or a promise that limits access or places restrictions on certain types of information.' },
  { id: 6, term: 'Arbitration', category: 'Dispute', usageCount: 56, definition: 'The use of an arbitrator to settle a dispute without going to court.' },
  { id: 7, term: 'Breach', category: 'Liability', usageCount: 104, definition: 'An act of breaking or failing to observe a law, agreement, or code of conduct.' },
  { id: 8, term: 'Waiver', category: 'Rights', usageCount: 38, definition: 'An act or instance of waiving a right or claim.' },
  { id: 9, term: 'Tort', category: 'Civil', usageCount: 25, definition: 'A wrongful act or an infringement of a right leading to civil legal liability.' },
  { id: 10, term: 'Subpoena', category: 'Order', usageCount: 12, definition: 'A writ ordering a person to attend a court.' }
];
const LegalWordIndex = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = useMemo(() => {
    return dummyData.filter(item => 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);
  const openDictionary = (term) => {
    window.open(`https://dictionary.law.com/Default.aspx?typed=${term}`, '_blank');
  };
  const openMerriamWebster = (term) => {
    window.open(`https://www.merriam-webster.com/legal/${term}`, '_blank');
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
            <Book className="text-gold" size={28} /> Legal Word Index
          </h1>
          <p className="text-gray-400 mt-2">Real-time search mapping specific legal phrases within contracts.</p>
        </div>
      </div>
      <div className="glass-panel rounded-2xl p-6 flex flex-col flex-1 min-h-0">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Search legal terms or definitions instantly... Try typing any word to search externally!"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-ivory placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#0b0b0b]/90 backdrop-blur-md z-10">
              <tr className="border-b border-white/10 text-gray-400">
                <th className="py-4 px-4 font-medium">Term</th>
                <th className="py-4 px-4 font-medium">Category</th>
                <th className="py-4 px-4 font-medium">Definition</th>
                <th className="py-4 px-4 font-medium">External References</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id} 
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4 font-medium text-gold">{item.term}</td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/10">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300 max-w-md">{item.definition}</td>
                  <td className="py-4 px-4 flex gap-2">
                    <button onClick={() => openDictionary(item.term)} className="text-xs flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors bg-blue-400/10 px-2 py-1 rounded">
                      Law.com <ExternalLink size={12} />
                    </button>
                    <button onClick={() => openMerriamWebster(item.term)} className="text-xs flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors bg-green-400/10 px-2 py-1 rounded">
                      Merriam <ExternalLink size={12} />
                    </button>
                  </td>
                </motion.tr>
              ))}
              {filteredData.length === 0 && searchTerm.trim() !== '' && (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td colSpan="4" className="py-8 text-center">
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10 max-w-lg mx-auto">
                      <p className="text-gray-300 mb-4">No local match for "{searchTerm}". Search external dictionaries directly:</p>
                      <div className="flex justify-center gap-4">
                        <button onClick={() => openDictionary(searchTerm)} className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 bg-blue-400/10 px-4 py-2 rounded-lg transition-colors">
                          Search Law.com <ExternalLink size={14} />
                        </button>
                        <button onClick={() => openMerriamWebster(searchTerm)} className="flex items-center gap-2 text-sm text-green-400 hover:text-green-300 bg-green-400/10 px-4 py-2 rounded-lg transition-colors">
                          Search Merriam-Webster <ExternalLink size={14} />
                        </button>
                      </div>
                    </div>
                  </td>
                </motion.tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
export default LegalWordIndex;