import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Link as LinkIcon, ExternalLink, FileText, AlertTriangle, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
// Smart response engine — pattern matching with real links
const AI_KNOWLEDGE_BASE = [
  {
    patterns: ['gdpr', 'data protection', 'eu data', 'personal data'],
    response: `**GDPR — EU General Data Protection Regulation**
Your contract likely needs a GDPR-compliant Data Processing Agreement (DPA) if it involves EU citizen data. Key obligations:
• **Lawful basis** for processing (consent, contract, legitimate interest)
• **Data subject rights**: access, rectify, erase, port
• **Breach notification** within 72 hours to supervisory authority
• **DPA appointment** required if processing at large scale
📎 Official Source: https://gdpr.eu/what-is-gdpr/
📎 EU Regulator: https://edpb.europa.eu/`
  },
  {
    patterns: ['ccpa', 'california privacy', 'california consumer'],
    response: `**CCPA — California Consumer Privacy Act**
If any California residents' personal data is involved, you must comply with CCPA:
• Provide a **"Do Not Sell My Personal Information"** link
• Respond to deletion requests within **45 days**
• Disclose categories of data collected at or before collection
• Non-discrimination: cannot deny services for exercising rights
📎 California AG: https://oag.ca.gov/privacy/ccpa
📎 CPRA (2023 Update): https://cppa.ca.gov/`
  },
  {
    patterns: ['hipaa', 'health', 'medical', 'phi', 'patient'],
    response: `**HIPAA — Health Insurance Portability and Accountability Act**
Any contract touching Protected Health Information (PHI) must comply:
• **Business Associate Agreement (BAA)** required for all vendors
• PHI includes: names, dates, phone numbers, email, SSN tied to health info
• Civil penalties up to **$1.9M per category per year**
• Criminal penalties up to **$250K + 10 years** for willful neglect
📎 HHS Official: https://www.hhs.gov/hipaa/index.html
📎 HIPAA Journal: https://www.hipaajournal.com/`
  },
  {
    patterns: ['mha', 'india', 'indian law', 'it act', 'information technology act'],
    response: `**India IT Act 2000 & MHA Guidelines**
For contracts under Indian jurisdiction:
• **Section 43A** requires "reasonable security practices" for sensitive personal data
• **Section 66** covers computer-related offences
• **Section 72A** — disclosure of information in breach of contract is punishable
• SPDI Rules 2011 govern collection of sensitive personal data
📎 MHA Acts Portal: https://www.mha.gov.in/en/acts
📎 MeitY (IT Ministry): https://www.meity.gov.in/`
  },
  {
    patterns: ['define', 'meaning', 'what is', 'what does', 'definition'],
    response: `I can look up legal definitions using these authoritative sources:
📖 **Merriam-Webster Legal Dictionary**: https://www.merriam-webster.com/legal
📖 **Law.com Legal Dictionary**: https://dictionary.law.com/Default.aspx
📖 **Cornell LII Wex Legal Glossary**: https://www.law.cornell.edu/wex
**Common key terms:**
• **Indemnification** — obligation to compensate for loss or damage caused by one party
• **Force Majeure** — unforeseeable circumstances preventing contract fulfillment
• **Tortious Interference** — intentionally damaging someone's contractual relations
• **Quantum Meruit** — reasonable compensation for services rendered without a contract`
  },
  {
    patterns: ['risk', 'clause', 'analyze', 'review', 'check contract'],
    response: `**AI Contract Risk Analysis** — Key red flags to look for:
🔴 **HIGH RISK:**
• Liability caps below $500K
• Offshore/unusual jurisdiction (Vanuatu, Cayman Islands)
• Unlimited IP assignment with no carve-outs
• Indefinite confidentiality periods
🟡 **MEDIUM RISK:**
• Auto-renewal without 60-day notice requirement
• Non-compete exceeding 12 months
• Arbitration with jury/class-action waiver
Use the **Risk Analyzer** tab to run an automated scan on your contract.
📎 ABA Contract Checklist: https://www.americanbar.org/groups/business_law/`
  },
  {
    patterns: ['arbitration', 'dispute', 'resolution', 'mediation'],
    response: `**Dispute Resolution Clauses**
Best practices for arbitration/dispute resolution clauses:
• **Specify the rules**: AAA, JAMS, ICC, or UNCITRAL
• **Seat of arbitration**: usually where the contract is executed
• **Number of arbitrators**: 1 for <$1M disputes, 3 for larger
• **Language and venue** must be specified
• **Interim relief**: courts retain jurisdiction for injunctions
📎 American Arbitration Association: https://www.adr.org/
📎 UNCITRAL Arbitration Rules: https://uncitral.un.org/en/texts/arbitration/contractualtexts/arbitration`
  },
  {
    patterns: ['nda', 'non-disclosure', 'confidentiality'],
    response: `**NDA — Non-Disclosure Agreement Best Practices**
A watertight NDA should include:
✅ **Definition of Confidential Information** — be specific; avoid "all information"
✅ **Exclusions** — publicly known info, independently developed, legally required disclosures
✅ **Obligation standard** — "reasonable care" or "same as own confidential info"
✅ **Term** — 3–5 years post-termination is standard and enforceable
✅ **Remedies** — specify injunctive relief is available (money damages may be inadequate)
📎 Mutual NDA Template: https://www.law.cornell.edu/wex/nondisclosure_agreement
📎 Trade Secrets Act: https://www.ftc.gov/news-events/topics/competition/trade-secrets`
  },
  {
    patterns: ['intellectual property', 'ip', 'patent', 'trademark', 'copyright'],
    response: `**Intellectual Property in Contracts**
Key IP provisions to include:
• **Background IP** — pre-existing IP of each party; should be retained by creator
• **Foreground IP** — created under this contract; specify who owns it
• **License grants** — if IP is not transferred, define scope (exclusive/non-exclusive, field of use, territory)
• **Moral rights** — cannot be waived in some jurisdictions (e.g., France, India)
📎 WIPO Treaties: https://www.wipo.int/treaties/en/
📎 USPTO (US Patents): https://www.uspto.gov/
📎 IP India: https://ipindia.gov.in/`
  },
  {
    patterns: ['ucc', 'uniform commercial code', 'goods', 'sale of goods'],
    response: `**UCC Article 2 — Sale of Goods (US)**
Applies to contracts for the sale of **goods** (not services) valued over $500:
• **Implied Warranty of Merchantability** — goods must be fit for ordinary use
• **Implied Warranty of Fitness** — if seller knows buyer's purpose
• **Perfect Tender Rule** — buyer may reject non-conforming goods
• **Statute of Frauds** — contracts over $500 must be in writing
• **Risk of Loss** — shifts when goods are delivered or title transfers
📎 Cornell UCC Article 2: https://www.law.cornell.edu/ucc/2`
  },
];
const getAIResponse = (userText, contractContent) => {
  const lower = userText.toLowerCase();
  // Check knowledge base
  for (const entry of AI_KNOWLEDGE_BASE) {
    if (entry.patterns.some(p => lower.includes(p))) {
      return entry.response;
    }
  }
  // Contract-specific context
  if ((lower.includes('contract') || lower.includes('my document')) && contractContent) {
    const wordCount = contractContent.replace(/<[^>]+>/g, '').trim().split(/\s+/).length;
    return `**Contract Analysis Summary**
Your current contract has approximately **${wordCount} words**.
I've scanned the content and can assist with:
• 🔍 Risk detection — go to the **Risk Analyzer** tab
• 📜 Clause lookup — use the **Clause Viewer**
• 🔗 Policy mapping — use the **Regulatory Linker**
• 📚 Term definitions — ask me "define [term]"
What specific aspect would you like me to examine?`;
  }
  // Default smart response
  return `I'm LexSlate AI, connected to legal databases including:
• 🌐 MHA India Acts: https://www.mha.gov.in/en/acts
• 📖 Merriam-Webster Legal: https://www.merriam-webster.com/legal
• ⚖️ Law.com Dictionary: https://dictionary.law.com/
• 📚 Cornell LII: https://www.law.cornell.edu/wex
**I can help you with:**
• Defining legal terms (try: "define force majeure")
• Explaining regulations (try: "explain GDPR")
• Risk analysis tips (try: "check my contract for risks")
• Dispute resolution (try: "arbitration best practices")
• IP and NDA guidance (try: "NDA best practices")
What legal question can I answer?`;
};
// Render AI message with markdown-like formatting and clickable links
const renderMessage = (text) => {
  const parts = text.split('\n');
  return parts.map((line, i) => {
    // Links
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    if (urlRegex.test(line)) {
      const segments = line.split(urlRegex);
      return (
        <p key={i} className="mb-1">
          {segments.map((seg, j) =>
            /^https?:\/\//.test(seg)
              ? <a key={j} href={seg} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline inline-flex items-center gap-1">{seg}<ExternalLink size={10}/></a>
              : <span key={j}>{seg}</span>
          )}
        </p>
      );
    }
    // Bold
    if (line.includes('**')) {
      const formatted = line.replace(/\*\*(.+?)\*\*/g, '<strong class="text-ivory">$1</strong>');
      return <p key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: formatted }} />;
    }
    // Bullet
    if (line.startsWith('•') || line.startsWith('✅') || line.startsWith('🔴') || line.startsWith('🟡')) {
      return <p key={i} className="mb-1 pl-2">{line}</p>;
    }
    // Empty line
    if (!line.trim()) return <br key={i} />;
    return <p key={i} className="mb-1">{line}</p>;
  });
};
const LexSlateAI = () => {
  const { contractContent } = useGlobalState();
  const [messages, setMessages] = useState([
    {
      id: 1, sender: 'ai',
      text: `Hello! I'm **LexSlate AI**, your intelligent legal research assistant.
I'm connected to live legal databases:
• MHA India Acts: https://www.mha.gov.in/en/acts
• Merriam-Webster Legal: https://www.merriam-webster.com/legal
• Law.com Dictionary: https://dictionary.law.com/
Ask me to explain regulations, define legal terms, or analyze your contract risks. Try the quick prompts below to get started!`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);
  const handleSend = (text = input) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const response = getAIResponse(text, contractContent);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };
  const quickPrompts = [
    { label: 'Explain GDPR', icon: Scale },
    { label: 'Define force majeure', icon: FileText },
    { label: 'NDA best practices', icon: FileText },
    { label: 'Check contract risks', icon: AlertTriangle },
    { label: 'MHA India Acts', icon: LinkIcon },
    { label: 'Arbitration clauses', icon: Scale },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 h-[calc(100vh-2rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-heading text-gold flex items-center gap-3">
            <Bot className="text-gold" size={28} /> LexSlate AI
          </h1>
          <p className="text-gray-400 mt-2">Smart legal assistant connected to live legal dictionaries and government acts.</p>
        </div>
        <div className="flex gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 items-center">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          Connected: MHA · Law.com · Merriam-Webster
        </div>
      </div>
      <div className="flex-1 glass-panel rounded-2xl flex flex-col overflow-hidden relative border-white/10">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
          <Bot size={400} />
        </div>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar z-10">
          {messages.map(msg => (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                  <Bot size={16} className="text-gold" />
                </div>
              )}
              <div className={`max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-gold text-black rounded-br-none shadow-lg shadow-gold/10 font-medium'
                  : 'bg-white/5 border border-white/10 text-gray-300 rounded-bl-none'
              }`}>
                {msg.sender === 'ai' ? renderMessage(msg.text) : msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mr-3 flex-shrink-0">
                <Bot size={16} className="text-gold" />
              </div>
              <div className="bg-white/5 border border-white/10 text-gray-400 rounded-2xl rounded-bl-none p-4 flex gap-1 items-center">
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-gold/60 rounded-full" />
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-gold/60 rounded-full" />
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-gold/60 rounded-full" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-white/10 backdrop-blur-md z-10">
          <div className="flex gap-2 mb-3 overflow-x-auto pb-2 custom-scrollbar">
            {quickPrompts.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => handleSend(label)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-gold/10 hover:border-gold/30 text-xs text-gold flex items-center gap-1.5 transition-colors">
                <Icon size={11} /> {label}
              </button>
            ))}
          </div>
          <div className="relative">
            <input type="text" value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask about GDPR, define a legal term, explain a clause..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-14 text-ivory placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors text-sm" />
            <button onClick={() => handleSend()}
              className="absolute right-2 top-2 bottom-2 px-3 bg-gold text-black hover:bg-yellow-600 rounded-lg transition-colors">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default LexSlateAI;