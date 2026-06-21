import React, { useState } from 'react';
import { ListChecks, Clock, CheckCircle, XCircle, AlertCircle, ChevronDown, Save, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
const ReviewQueue = () => {
  const { reviews, setReviews, addNotification } = useGlobalState();
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedCase, setSelectedCase] = useState(null);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReview, setNewReview] = useState({ title: '', section: '', priority: 'medium', details: '' });
  const filteredReviews = reviews.filter(r => {
    if (filter !== 'all' && r.status !== filter) return false;
    if (priorityFilter !== 'all' && r.priority !== priorityFilter) return false;
    return true;
  });
  const updateStatus = (id, newStatus) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    setSelectedCase(prev => prev?.id === id ? { ...prev, status: newStatus } : prev);
    addNotification(`Status updated to ${newStatus}`, 'success');
  };
  const updatePriority = (id, newPriority) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, priority: newPriority } : r));
    setSelectedCase(prev => prev?.id === id ? { ...prev, priority: newPriority } : prev);
    addNotification(`Priority updated to ${newPriority}`, 'info');
  };
  const handleAddReview = () => {
    if (!newReview.title || !newReview.section) {
       addNotification('Please fill all required fields', 'error');
       return;
    }
    const reviewObj = {
       id: Date.now(),
       title: newReview.title,
       section: newReview.section,
       status: 'pending',
       priority: newReview.priority,
       time: 'Just now',
       details: newReview.details || 'No details provided.'
    };
    setReviews(prev => [reviewObj, ...prev]);
    setShowAddModal(false);
    setNewReview({ title: '', section: '', priority: 'medium', details: '' });
    addNotification('Added to review queue', 'success');
  };
  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock className="text-yellow-500" size={18} />;
      case 'approved': return <CheckCircle className="text-green-500" size={18} />;
      case 'rejected': return <XCircle className="text-red-500" size={18} />;
      default: return null;
    }
  };
  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high': return <span className="px-2 py-1 text-xs rounded-md bg-red-500/20 text-red-400 border border-red-500/30">High Priority</span>;
      case 'medium': return <span className="px-2 py-1 text-xs rounded-md bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">Medium Priority</span>;
      case 'low': return <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30">Low Priority</span>;
      default: return null;
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 relative"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <ListChecks className="text-gold" size={28} /> Review Queue
          </h1>
          <p className="text-gray-400 mt-2">Manage contract priority and approval status.</p>
        </div>
        <div className="flex gap-4">
          <button 
             onClick={() => setShowAddModal(true)}
             className="px-4 py-2 bg-gold/20 text-gold border border-gold/50 rounded-lg flex items-center gap-2 hover:bg-gold hover:text-black transition-colors font-medium"
          >
            <Plus size={18} /> Add to Queue
          </button>
          <div className="relative">
             <select 
               value={priorityFilter} 
               onChange={(e) => setPriorityFilter(e.target.value)}
               className="appearance-none px-4 py-2 h-full bg-white/5 border border-white/10 rounded-lg text-sm text-ivory focus:outline-none pr-8 cursor-pointer hover:bg-white/10 transition-colors"
             >
                <option value="all" className="bg-black">All Priorities</option>
                <option value="high" className="bg-black text-red-400">High Priority</option>
                <option value="medium" className="bg-black text-yellow-400">Medium Priority</option>
                <option value="low" className="bg-black text-blue-400">Low Priority</option>
             </select>
             <ChevronDown size={14} className="absolute right-3 top-3.5 pointer-events-none text-gray-400" />
          </div>
          <div className="flex gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
            {['all', 'pending', 'approved', 'rejected'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-all ${filter === f ? 'bg-gold text-black shadow-lg' : 'text-gray-400 hover:text-ivory'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredReviews.map((review, idx) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={review.id}
              onClick={() => setSelectedCase(review)}
              className="glass-card p-6 flex flex-col h-full cursor-pointer hover:shadow-[0_0_15px_rgba(201,166,107,0.15)] hover:border-gold/50"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  {getStatusIcon(review.status)}
                  <span className="text-xs text-gray-400 capitalize">{review.status}</span>
                </div>
                {getPriorityBadge(review.priority)}
              </div>
              
              <h3 className="font-heading text-xl text-ivory mb-2">{review.title}</h3>
              <p className="text-sm text-gray-400 mb-6 flex-1 flex items-center gap-2">
                <AlertCircle size={14} /> Section: <span className="text-gray-300">{review.section}</span>
              </p>
              
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                <span className="text-xs text-gray-500">{review.time}</span>
                <span className="text-sm text-gold font-medium transition-colors">
                  Review Details &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredReviews.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No reviews match the current filters.
          </div>
        )}
      </div>
      {/* Add Review Modal */}
      <AnimatePresence>
        {showAddModal && (
           <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
         >
           <motion.div 
             initial={{ scale: 0.95, y: 20 }}
             animate={{ scale: 1, y: 0 }}
             exit={{ scale: 0.95, y: 20 }}
             className="glass-panel w-full max-w-lg rounded-2xl p-8 border-gold/20"
           >
             <div className="flex justify-between items-start mb-6">
               <h2 className="text-2xl font-heading text-gold mb-2">Queue New Review</h2>
               <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                 <X size={24} />
               </button>
             </div>
             <div className="space-y-4 mb-8">
               <div>
                 <label className="block text-sm text-gray-400 mb-1">Document Title</label>
                 <input type="text" value={newReview.title} onChange={e => setNewReview({...newReview, title: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg p-3 text-ivory focus:outline-none focus:border-gold/50" placeholder="e.g. ND-2024-Tech" />
               </div>
               <div>
                 <label className="block text-sm text-gray-400 mb-1">Section</label>
                 <input type="text" value={newReview.section} onChange={e => setNewReview({...newReview, section: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg p-3 text-ivory focus:outline-none focus:border-gold/50" placeholder="e.g. Confidentiality Clause" />
               </div>
               <div>
                 <label className="block text-sm text-gray-400 mb-1">Priority</label>
                 <select value={newReview.priority} onChange={e => setNewReview({...newReview, priority: e.target.value})} className="w-full bg-black border border-white/10 rounded-lg p-3 text-ivory focus:outline-none focus:border-gold/50">
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                 </select>
               </div>
               <div>
                 <label className="block text-sm text-gray-400 mb-1">Notes / Details</label>
                 <textarea value={newReview.details} onChange={e => setNewReview({...newReview, details: e.target.value})} rows={3} className="w-full bg-black border border-white/10 rounded-lg p-3 text-ivory focus:outline-none focus:border-gold/50" placeholder="What needs to be reviewed?"></textarea>
               </div>
             </div>
             <div className="flex justify-end gap-4">
               <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-white/10 text-gray-300 rounded-lg hover:bg-white/5 transition-colors">Cancel</button>
               <button onClick={handleAddReview} className="px-6 py-2 bg-gold text-black rounded-lg font-medium hover:bg-yellow-600 transition-colors">Add to Queue</button>
             </div>
           </motion.div>
         </motion.div>
        )}
      </AnimatePresence>
      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-2xl rounded-2xl p-8 border-gold/20"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-heading text-gold mb-2">{selectedCase.title}</h2>
                  <p className="text-gray-400 flex items-center gap-2">
                    <AlertCircle size={16} /> Section: {selectedCase.section}
                  </p>
                </div>
                <button onClick={() => setSelectedCase(null)} className="text-gray-400 hover:text-white">
                  <XCircle size={24} />
                </button>
              </div>
              <div className="bg-black/50 rounded-xl p-4 mb-6 border border-white/5">
                <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Review Notes</h4>
                <p className="text-ivory font-serif leading-relaxed">
                  {selectedCase.details}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Change Status</h4>
                  <div className="flex gap-2">
                    <button onClick={() => updateStatus(selectedCase.id, 'approved')} className={`flex-1 py-2 rounded border ${selectedCase.status === 'approved' ? 'bg-green-500/20 border-green-500 text-green-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Approve</button>
                    <button onClick={() => updateStatus(selectedCase.id, 'rejected')} className={`flex-1 py-2 rounded border ${selectedCase.status === 'rejected' ? 'bg-red-500/20 border-red-500 text-red-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Reject</button>
                    <button onClick={() => updateStatus(selectedCase.id, 'pending')} className={`flex-1 py-2 rounded border ${selectedCase.status === 'pending' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Pending</button>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Change Priority</h4>
                  <div className="flex gap-2">
                     <button onClick={() => updatePriority(selectedCase.id, 'high')} className={`flex-1 py-2 rounded border ${selectedCase.priority === 'high' ? 'bg-red-500/20 border-red-500 text-red-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>High</button>
                     <button onClick={() => updatePriority(selectedCase.id, 'medium')} className={`flex-1 py-2 rounded border ${selectedCase.priority === 'medium' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Medium</button>
                     <button onClick={() => updatePriority(selectedCase.id, 'low')} className={`flex-1 py-2 rounded border ${selectedCase.priority === 'low' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Low</button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button onClick={() => setSelectedCase(null)} className="px-6 py-2 bg-gold text-black rounded-lg font-medium hover:bg-yellow-600 transition-colors flex items-center gap-2">
                  <Save size={16} /> Save & Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
export default ReviewQueue;