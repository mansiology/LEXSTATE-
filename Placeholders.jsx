import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, AlertTriangle, Info, Upload } from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';
export const Notifications = () => {
  const { notifications, t } = useGlobalState();
  const getIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle2 className="text-green-400" size={20} />;
      case 'warning': return <AlertTriangle className="text-yellow-400" size={20} />;
      default: return <Info className="text-blue-400" size={20} />;
    }
  };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
      <h1 className="text-3xl font-heading text-gold mb-8 flex items-center gap-3">
        <Bell className="text-gold" size={28} /> Notifications
      </h1>
      <div className="space-y-4 max-w-3xl">
        {notifications.map((notif, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}
            key={notif.id} 
            className="glass-card p-4 flex items-center gap-4 border-l-4 border-l-gold"
          >
            {getIcon(notif.type)}
            <div className="flex-1">
              <p className="text-ivory font-medium">{notif.message}</p>
              <span className="text-xs text-gray-500">{notif.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
export const Profile = () => {
  const { userProfile, setUserProfile, addNotification } = useGlobalState();
  const fileInputRef = useRef(null);
  const handleSave = (e) => {
    e.preventDefault();
    addNotification('Profile successfully updated', 'success');
  };
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Simulate reading and converting image to URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserProfile({...userProfile, avatar: reader.result});
        addNotification('Profile picture updated!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-heading text-gold mb-8">{userProfile.role} Profile</h1>
      <form onSubmit={handleSave} className="glass-panel p-8 rounded-2xl space-y-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            {userProfile.avatar ? (
              <img src={userProfile.avatar} alt="Profile" className="w-24 h-24 rounded-full border-2 border-gold object-cover" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold text-3xl font-heading">
                {userProfile.name.charAt(0)}
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            <button 
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Upload size={20} className="text-white" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl text-ivory mb-2">{userProfile.name}</h2>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-gray-300">
                <input 
                  type="radio" 
                  name="role" 
                  value="Lawyer" 
                  checked={userProfile.role === 'Lawyer'}
                  onChange={e => setUserProfile({...userProfile, role: e.target.value})}
                  className="accent-gold"
                /> Lawyer Profile
              </label>
              <label className="flex items-center gap-2 text-gray-300">
                <input 
                  type="radio" 
                  name="role" 
                  value="Client" 
                  checked={userProfile.role === 'Client'}
                  onChange={e => setUserProfile({...userProfile, role: e.target.value})}
                  className="accent-gold"
                /> Client Profile
              </label>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Full Name</label>
            <input value={userProfile.name} onChange={e => setUserProfile({...userProfile, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-ivory focus:border-gold outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Firm / Organization</label>
            <input value={userProfile.firm} onChange={e => setUserProfile({...userProfile, firm: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-ivory focus:border-gold outline-none" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm text-gray-400 mb-2">Email Address</label>
            <input value={userProfile.email} onChange={e => setUserProfile({...userProfile, email: e.target.value})} type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-ivory focus:border-gold outline-none" />
          </div>
        </div>
        <button type="submit" className="w-full py-3 bg-gold text-black rounded-lg font-medium hover:bg-yellow-600 transition-colors mt-4">
          Save Profile Changes
        </button>
      </form>
    </motion.div>
  );
};
export const Settings = () => {
  const { userProfile, setUserProfile, addNotification, t } = useGlobalState();
  const handlePlanChange = (e) => {
    setUserProfile({...userProfile, plan: e.target.value});
    addNotification(`Subscription plan updated to ${e.target.value}`, 'success');
  };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-heading text-gold mb-8">{t('settings')}</h1>
      
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-xl text-ivory mb-4 border-b border-white/10 pb-2">Subscription Details</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold font-medium text-lg flex items-center gap-2">LexSlate {userProfile.plan} Member <CheckCircle2 size={18}/></p>
              <p className="text-sm text-gray-400 mt-1">Next billing cycle: Nov 1, 2026</p>
            </div>
            <div>
              <select 
                value={userProfile.plan} 
                onChange={handlePlanChange}
                className="px-4 py-2 bg-black border border-white/20 rounded-lg text-sm text-ivory transition-colors outline-none focus:border-gold"
              >
                <option value="Basic">Basic Plan ($49)</option>
                <option value="Premium">Premium Plan ($99)</option>
                <option value="Enterprise">Enterprise Plan ($299)</option>
              </select>
            </div>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-xl text-ivory mb-4 border-b border-white/10 pb-2">Preferences</h3>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Application Language</label>
            <select 
              value={userProfile.language} 
              onChange={e => {
                setUserProfile({...userProfile, language: e.target.value});
                addNotification('Language preferences updated', 'success');
              }}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-ivory focus:border-gold outline-none"
            >
              <option value="en" className="bg-black">English (US)</option>
              <option value="es" className="bg-black">Español</option>
              <option value="fr" className="bg-black">Français</option>
            </select>
          </div>
        </div>
      </div>
    </motion.div>
  );
};