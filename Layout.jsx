import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  BookOpen, 
  History, 
  ListChecks, 
  FileSearch, 
  AlertTriangle, 
  Scale, 
  ShieldAlert, 
  Link2, 
  Bot, 
  User, 
  Settings, 
  Bell 
} from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';
const Sidebar = () => {
  const { t } = useGlobalState();
  const navItems = [
    { name: t('dashboard'), path: '/app', icon: LayoutDashboard },
    { name: t('contracts'), path: '/app/contracts', icon: FileText },
    { name: t('legalIndex'), path: '/app/word-index', icon: BookOpen },
    { name: t('history'), path: '/app/undo-history', icon: History },
    { name: t('reviewQueue'), path: '/app/review-queue', icon: ListChecks },
    { name: t('clauseViewer'), path: '/app/clause-viewer', icon: FileSearch },
    { name: t('riskAnalyzer'), path: '/app/risk-analyzer', icon: AlertTriangle },
    { name: t('rulebook'), path: '/app/rulebook-hub', icon: Scale },
    { name: 'Formatting Safety', path: '/app/formatting-safety', icon: ShieldAlert },
    { name: t('regulatory'), path: '/app/regulatory-linker', icon: Link2 },
    { name: 'AI Assistant', path: '/app/ai', icon: Bot },
  ];
  const bottomItems = [
    { name: 'Notifications', path: '/app/notifications', icon: Bell },
    { name: 'Profile', path: '/app/profile', icon: User },
    { name: t('settings'), path: '/app/settings', icon: Settings },
  ];
  return (
    <div className="w-64 h-screen bg-dark-gray/80 backdrop-blur-xl border-r border-white/5 flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-heading text-gold flex items-center gap-2">
          <Scale size={28} /> LexSlate
        </h1>
      </div>
      
      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar px-4 py-2 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive ? 'bg-gold/20 text-gold shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-ivory'
              }`
            }
          >
            <item.icon size={18} />
            <span className="font-medium text-sm">{item.name}</span>
          </NavLink>
        ))}
      </div>
      <div className="p-4 border-t border-white/5 flex flex-col gap-1">
         {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive ? 'bg-gold/20 text-gold shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-ivory'
              }`
            }
          >
            <item.icon size={18} />
            <span className="font-medium text-sm">{item.name}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};
const Layout = () => {
  return (
    <div className="flex h-screen bg-black text-ivory overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-64 h-screen overflow-y-auto custom-scrollbar bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-dark-gray/40 via-black to-black">
        <Outlet />
      </div>
    </div>
  );
};
export default Layout;