import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, CheckCircle2, AlertOctagon } from 'lucide-react';
import { motion } from 'framer-motion';
const FormattingSafety = () => {
  const [inputText, setInputText] = useState("This   is a poorly \n\nformatted   contract clause    with multiple\n\n\n\nspaces and weird     line breaks.");
  const [isProcessing, setIsProcessing] = useState(false);
  const [outputText, setOutputText] = useState("");
  const handleFormat = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Dummy formatting logic
      const formatted = inputText.replace(/\s+/g, ' ').trim();
      setOutputText(formatted);
      setIsProcessing(false);
    }, 800);
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <ShieldAlert className="text-gold" size={28} /> Formatting Safety
          </h1>
          <p className="text-gray-400 mt-2">Catches text formatting errors and prevents application crashes.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 flex flex-col h-[60vh]">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
            <h3 className="font-heading text-lg text-ivory flex items-center gap-2">
              <AlertOctagon size={18} className="text-red-400" /> Raw Input
            </h3>
          </div>
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 w-full bg-black/50 border border-red-500/30 rounded-xl p-4 text-red-100 font-mono text-sm resize-none focus:outline-none focus:border-red-500/50 custom-scrollbar"
            placeholder="Paste raw, unformatted text here..."
          />
          <div className="mt-4 flex justify-between items-center">
            <span className="text-xs text-red-400 flex items-center gap-1">
              <ShieldAlert size={14} /> Multiple formatting errors detected
            </span>
            <button 
              onClick={handleFormat}
              disabled={isProcessing || !inputText}
              className="px-6 py-2 bg-gold text-black hover:bg-yellow-600 disabled:bg-gray-700 disabled:text-gray-500 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {isProcessing ? 'Sanitizing...' : 'Sanitize Text'} <ArrowRight size={16} />
            </button>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6 flex flex-col h-[60vh]">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
            <h3 className="font-heading text-lg text-ivory flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-400" /> Safe Output
            </h3>
          </div>
          <div className={`flex-1 w-full bg-black/50 border ${outputText ? 'border-green-500/30' : 'border-white/10'} rounded-xl p-4 text-green-100 font-serif leading-relaxed overflow-y-auto custom-scrollbar transition-colors relative`}>
            {outputText ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {outputText}
              </motion.div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-sans italic text-sm">
                Sanitized output will appear here.
              </div>
            )}
          </div>
          <div className="mt-4 flex justify-between items-center">
             <span className="text-xs text-green-400 flex items-center gap-1 opacity-0 transition-opacity" style={{ opacity: outputText ? 1 : 0 }}>
              <CheckCircle2 size={14} /> Ready for contract editor
            </span>
            <button 
              disabled={!outputText}
              className="px-6 py-2 bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-ivory font-medium transition-colors text-sm"
            >
              Copy to Clipboard
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default FormattingSafety;