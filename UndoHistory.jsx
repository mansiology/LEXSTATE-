import React, { useState } from 'react';
import {
  History as HistoryIcon,
  RotateCcw,
  RotateCw,
  FileText,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';

const UndoHistory = () => {
  const {
    contractHistory,
    setContractContent,
    setContractHistory,
    addNotification,
  } = useGlobalState();

  const [selectedVersion, setSelectedVersion] = useState(
    contractHistory?.[0] || null
  );

  const [undoneHistory, setUndoneHistory] = useState([]);

  const handleRestore = (version) => {
    if (!version) return;

    setContractContent(version.content);

    const newEntry = {
      id: Date.now(),
      content: version.content,
      timestamp: new Date().toISOString(),
      action: `Restored to: ${version.action}`,
    };

    setContractHistory((prev) => [newEntry, ...prev]);
    setSelectedVersion(newEntry);
    addNotification('Previous version restored successfully', 'success');
  };

  const handleUndo = () => {
    if (contractHistory.length > 1) {
      const current = contractHistory[0];
      const previous = contractHistory[1];

      setUndoneHistory((prev) => [current, ...prev]);

      setContractHistory(contractHistory.slice(1));
      setContractContent(previous.content);
      setSelectedVersion(previous);

      addNotification('Undo successful', 'info');
    }
  };

  const handleRedo = () => {
    if (undoneHistory.length > 0) {
      const next = undoneHistory[0];

      setUndoneHistory(undoneHistory.slice(1));

      setContractHistory((prev) => [next, ...prev]);
      setContractContent(next.content);
      setSelectedVersion(next);

      addNotification('Redo successful', 'info');
    }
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
            <HistoryIcon className="text-gold" size={28} />
            Contract Undo History
          </h1>

          <p className="text-gray-400 mt-2">
            Safely reverse changes and navigate previous contract versions.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleUndo}
            disabled={contractHistory.length <= 1}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 rounded-lg text-sm font-medium transition-all text-ivory"
          >
            <RotateCcw size={16} />
            Undo
          </button>

          <button
            onClick={handleRedo}
            disabled={undoneHistory.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 rounded-lg text-sm font-medium transition-all text-ivory"
          >
            <RotateCw size={16} />
            Redo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Timeline */}
        <div className="col-span-1 glass-panel rounded-2xl p-6 overflow-y-auto custom-scrollbar flex flex-col">
          <h3 className="font-heading text-lg mb-6 text-ivory">
            Version Timeline
          </h3>

          <div className="relative border-l border-white/10 ml-3 space-y-8 pb-8 flex-1">
            {contractHistory?.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedVersion(item)}
                className="relative pl-6 cursor-pointer group"
              >
                <div
                  className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-black ${
                    selectedVersion?.id === item.id
                      ? 'bg-gold shadow-[0_0_10px_rgba(201,166,107,0.8)]'
                      : idx === 0
                      ? 'bg-gold'
                      : 'bg-gray-500'
                  }`}
                />

                <p
                  className={`font-medium ${
                    selectedVersion?.id === item.id
                      ? 'text-gold'
                      : idx === 0
                      ? 'text-ivory'
                      : 'text-gray-400 group-hover:text-gold transition-colors'
                  }`}
                >
                  {item.action}
                </p>

                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Content Viewer */}
        <div className="col-span-2 glass-panel rounded-2xl p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
            <h3 className="font-heading text-lg flex items-center gap-2 text-ivory">
              <FileText size={18} className="text-gold" />
              Viewing: {selectedVersion?.action || 'No Version Selected'}
            </h3>

            <button
              onClick={() => selectedVersion && handleRestore(selectedVersion)}
              disabled={selectedVersion?.id === contractHistory?.[0]?.id}
              className="px-4 py-1.5 bg-gold/10 text-gold hover:bg-gold/20 disabled:opacity-50 border border-gold/20 rounded-md text-sm font-medium transition-all"
            >
              Restore this version
            </button>
          </div>

          <div
            className="flex-1 bg-black/50 rounded-xl p-6 font-serif text-gray-300 leading-relaxed overflow-y-auto custom-scrollbar border border-white/5 html-content"
            dangerouslySetInnerHTML={{
              __html: selectedVersion?.content || 'No content available',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default UndoHistory;