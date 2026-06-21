import React, { createContext, useState, useContext, useEffect } from 'react';
const GlobalStateContext = createContext();
export const useGlobalState = () => useContext(GlobalStateContext);
export const GlobalStateProvider = ({ children }) => {
  // --- Contract State ---
  const [contractContent, setContractContent] = useState(() => {
    const saved = localStorage.getItem('lexslate_contract');
    return saved || `<h2>Non-Disclosure Agreement</h2><p>This Non-Disclosure Agreement (the "Agreement") is entered into as of October 1, 2024...</p>`;
  });
  
  const [contractHistory, setContractHistory] = useState(() => {
    const saved = localStorage.getItem('lexslate_history');
    return saved ? JSON.parse(saved) : [
      { id: Date.now(), content: `<h2>Non-Disclosure Agreement</h2><p>This Non-Disclosure Agreement (the "Agreement") is entered into as of October 1, 2024...</p>`, timestamp: new Date().toISOString(), action: 'Initial Draft Created' }
    ];
  });
  const [formattingSafetyOn, setFormattingSafetyOn] = useState(false);
  // --- Reviews State ---
  const [reviews, setReviews] = useState([
    { id: 1, title: 'ND-2024-Tech', section: 'Confidentiality Clause', status: 'pending', priority: 'high', time: '10 min ago', details: 'Client requested strict 10-year term for confidentiality. Review against state limits.' },
    { id: 2, title: 'EMP-Contract-Q3', section: 'Severance Terms', status: 'approved', priority: 'medium', time: '2 hrs ago', details: 'Standard 3-month severance approved by HR director.' },
    { id: 3, title: 'Vendor-Agmt-09', section: 'Liability Cap', status: 'rejected', priority: 'high', time: '4 hrs ago', details: 'Liability cap at $500 is unacceptable. Needs to be at least $1,000,000.' },
  ]);
  // --- Rulebook State ---
  const [rules, setRules] = useState([
    { id: 1, title: 'GDPR Data Privacy', category: 'Compliance', description: 'General Data Protection Regulation guidelines for user data handling and consent.' },
    { id: 2, title: 'CCPA Consumer Rights', category: 'Compliance', description: 'California Consumer Privacy Act requirements for data deletion and opt-out.' },
    { id: 3, title: 'Standard NDA Terms', category: 'Corporate', description: 'Baseline requirements for mutual non-disclosure agreements.' },
  ]);
  // --- Notifications State ---
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to LexSlate Premium!', type: 'info', time: 'Just now' }
  ]);
  // --- User Profile/Settings State ---
  const [userProfile, setUserProfile] = useState({
    name: 'Jane Doe, Esq.',
    role: 'Lawyer', // 'Lawyer' or 'Client'
    firm: 'Doe & Associates LLP',
    email: 'jane.doe@lawfirm.com',
    language: 'en', // 'en', 'es', 'fr'
    plan: 'Premium', // 'Basic', 'Premium', 'Enterprise'
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256'
  });
  // --- Localization Dictionary ---
  const translations = {
    en: {
      dashboard: 'Dashboard',
      contracts: 'Contracts',
      reviewQueue: 'Review Queue',
      clauseViewer: 'Clause Viewer',
      riskAnalyzer: 'Risk Analyzer',
      rulebook: 'Rulebook Hub',
      history: 'Undo History',
      legalIndex: 'Legal Index',
      regulatory: 'Regulatory Linker',
      settings: 'Settings'
    },
    es: {
      dashboard: 'Tablero',
      contracts: 'Contratos',
      reviewQueue: 'Cola de Revisión',
      clauseViewer: 'Visor de Cláusulas',
      riskAnalyzer: 'Analizador de Riesgos',
      rulebook: 'Centro de Normas',
      history: 'Historial de Deshacer',
      legalIndex: 'Índice Legal',
      regulatory: 'Enlazador Regulatorio',
      settings: 'Configuración'
    },
    fr: {
      dashboard: 'Tableau de Bord',
      contracts: 'Contrats',
      reviewQueue: 'File de Révision',
      clauseViewer: 'Visionneuse de Clauses',
      riskAnalyzer: 'Analyseur de Risques',
      rulebook: 'Centre de Règles',
      history: 'Historique d\'Annulation',
      legalIndex: 'Index Légal',
      regulatory: 'Lieur Réglementaire',
      settings: 'Paramètres'
    }
  };
  const t = (key) => {
    return translations[userProfile.language]?.[key] || translations.en[key] || key;
  };
  // Persist Contract
  useEffect(() => {
    localStorage.setItem('lexslate_contract', contractContent);
  }, [contractContent]);
  // Persist History
  useEffect(() => {
    localStorage.setItem('lexslate_history', JSON.stringify(contractHistory));
  }, [contractHistory]);
  const saveContract = (content, actionName) => {
    setContractContent(content);
    const newEntry = {
      id: Date.now(),
      content,
      timestamp: new Date().toISOString(),
      action: actionName
    };
    setContractHistory(prev => [newEntry, ...prev]);
    addNotification(`Contract Saved: ${actionName}`, 'success');
  };
  const addNotification = (message, type = 'info') => {
    setNotifications(prev => [{ id: Date.now(), message, type, time: 'Just now' }, ...prev]);
  };
  return (
    <GlobalStateContext.Provider value={{
      contractContent, setContractContent,
      contractHistory, setContractHistory,
      formattingSafetyOn, setFormattingSafetyOn,
      saveContract,
      reviews, setReviews,
      rules, setRules,
      notifications, addNotification,
      userProfile, setUserProfile,
      t
    }}>
      {children}
    </GlobalStateContext.Provider>
  );
};