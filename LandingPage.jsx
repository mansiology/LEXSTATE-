import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Scale, ChevronRight, CheckCircle2, X, ArrowUpRight, Phone, BookOpen, Users, Gavel, FileText, AlertTriangle, Shield, Globe, Award, Briefcase, ArrowRight, Star, Play } from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';
const LandingPage = () => {
  const navigate = useNavigate();
  const [showSubscription, setShowSubscription] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { setUserProfile, userProfile } = useGlobalState();
  const playSound = useCallback(() => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) { /* silent */ }
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600 && !hasScrolled) {
        setHasScrolled(true);
        setShowSubscription(true);
        playSound();
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolled, playSound]);
  const selectPlan = (planName) => {
    setUserProfile({ ...userProfile, plan: planName });
    setShowSubscription(false);
    navigate('/app');
  };
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1A1A] font-body overflow-x-hidden">
      {/* ═══════════ NAVBAR ═══════════ */}
      <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 py-3 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-heading text-black flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <Scale size={24} className="text-[#a8824b]" />
            <span className="tracking-wide">LexSlate</span>
          </div>
          <div className="hidden md:flex gap-10 text-sm font-medium text-gray-500">
            {['About us','Services','Cases','Practice','Clients'].map(item => (
              <a key={item} href={'#' + item.toLowerCase().replace(' ','-')} className="hover:text-[#a8824b] transition-colors">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/app')} className="hidden md:block text-sm font-medium text-black hover:text-[#a8824b] transition-colors">Dashboard</button>
            <button className="px-5 py-2.5 bg-[#1C1C1C] text-white hover:bg-[#a8824b] rounded-full text-sm font-medium transition-colors flex items-center gap-2 shadow-lg">
              <Phone size={14} /> Call us
            </button>
          </div>
        </div>
      </nav>
      {/* ═══════════ SUBSCRIPTION MODAL ═══════════ */}
      <AnimatePresence>
        {showSubscription && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{scale:0.9,y:50}} animate={{scale:1,y:0}} exit={{scale:0.9,y:50}} className="bg-white rounded-3xl p-8 max-w-5xl w-full relative shadow-2xl">
              <button onClick={() => setShowSubscription(false)} className="absolute right-6 top-6 text-gray-400 hover:text-black bg-gray-100 rounded-full p-2"><X size={20}/></button>
              <div className="text-center mb-10">
                <h2 className="text-4xl font-heading text-black mb-3">Upgrade Your Legal Practice</h2>
                <p className="text-gray-500 text-lg">Choose the perfect tier for comprehensive contract management.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow bg-[#FAFAFA]">
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-800">Basic</h3>
                  <div className="text-4xl font-bold mb-6 text-black">$49<span className="text-base text-gray-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> 10 Contract Analyses/mo</li>
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> Basic Risk Scoring</li>
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> Standard Rulebook</li>
                  </ul>
                  <button onClick={() => selectPlan('Basic')} className="w-full py-3 border border-black text-black hover:bg-black hover:text-white transition-colors rounded-xl font-medium">Select Basic</button>
                </div>
                <div className="border-2 border-[#a8824b] rounded-2xl p-8 shadow-2xl relative transform md:scale-105 bg-[#1C1C1C] text-white">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#a8824b] text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">Most Popular</div>
                  <h3 className="text-xl font-heading font-bold mb-2">Premium</h3>
                  <div className="text-4xl font-bold mb-6">$99<span className="text-base text-gray-400 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 size={18} className="text-[#a8824b]"/> Unlimited Analyses</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 size={18} className="text-[#a8824b]"/> Advanced Risk Scoring</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 size={18} className="text-[#a8824b]"/> Full Regulatory Linker</li>
                    <li className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 size={18} className="text-[#a8824b]"/> Formatting Safety</li>
                  </ul>
                  <button onClick={() => selectPlan('Premium')} className="w-full py-3 bg-[#a8824b] text-white hover:bg-[#8f6e3d] transition-colors rounded-xl font-medium shadow-lg shadow-[#a8824b]/30">Select Premium</button>
                </div>
                <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow bg-[#FAFAFA]">
                  <h3 className="text-xl font-heading font-bold mb-2 text-gray-800">Enterprise</h3>
                  <div className="text-4xl font-bold mb-6 text-black">$299<span className="text-base text-gray-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> Everything in Premium</li>
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> Custom Rulebook Hub</li>
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> White-label Reports</li>
                    <li className="flex items-center gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-gray-400"/> API Access</li>
                  </ul>
                  <button onClick={() => selectPlan('Enterprise')} className="w-full py-3 border border-black text-black hover:bg-black hover:text-white transition-colors rounded-xl font-medium">Contact Sales</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ═══════════ HERO SECTION (Reference 1 match) ═══════════ */}
      <section className="pt-28 min-h-screen relative overflow-hidden">
        {/* Warm gradient background on right */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#d4b88a]/20 via-[#e8d5b5]/10 to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center min-h-[calc(100vh-7rem)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-center">
            {/* Left side */}
            <motion.div initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{duration:0.8}} className="max-w-xl z-10">
              <h1 className="text-5xl md:text-[62px] font-heading font-bold text-[#2A2A2A] leading-[1.08] mb-6">
                Unraveling Complexities{' '}
                <span className="text-[#a8824b]">Together</span>
              </h1>
              <p className="text-[#6A6A6A] text-lg mb-10 leading-relaxed max-w-md">
                At LexSlate, we transform legal complexities into strategic opportunities. Our seasoned team delivers exceptional, personalized legal services to protect and empower you.
              </p>
              <div className="flex items-center gap-6 mb-16">
                <button onClick={() => navigate('/app')} className="bg-[#a8824b] text-white px-8 py-4 rounded-full font-medium shadow-[0_10px_30px_rgba(168,130,75,0.35)] hover:bg-[#8f6e3d] transition-all text-sm">
                  Launch Dashboard
                </button>
                <button className="text-[#1C1C1C] font-semibold flex items-center gap-2 hover:text-[#a8824b] transition-colors text-sm">
                  Explore <ChevronRight size={16} />
                </button>
              </div>
              {/* Trust logos */}
              <div className="flex items-center gap-8 text-gray-400">
                <span className="font-bold text-lg">FactFix</span>
                <span className="font-bold text-lg">Pr&ouml;biz</span>
                <span className="font-bold text-lg flex items-center gap-1"><BookOpen size={18}/> MeetHub</span>
              </div>
            </motion.div>
            {/* Right side - Statue of Justice */}
            <motion.div initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{duration:0.8,delay:0.2}} className="relative hidden lg:flex justify-center items-end h-[600px]">
              {/* STATUE IMAGE — local file, guaranteed to load */}
              <img
                src="/images/lady-justice.png"
                alt="Lady Justice Statue"
                className="h-[580px] w-auto object-contain drop-shadow-2xl z-10 relative"
              />
              {/* Floating icons top-right */}
              <div className="absolute top-8 right-4 flex gap-3 z-20">
                {[FileText, Scale, Gavel, Users].map((Icon, i) => (
                  <motion.div key={i} initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{delay:0.5+i*0.1}}
                    className={'w-11 h-11 rounded-full flex items-center justify-center shadow-lg ' + (i===0 ? 'bg-[#a8824b] text-white' : 'bg-white border border-gray-200 text-[#a8824b]')}>
                    <Icon size={18}/>
                  </motion.div>
                ))}
              </div>
              {/* Floating service card */}
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.7}}
                className="absolute top-28 right-0 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl max-w-[240px] z-20 border border-gray-100">
                <h4 className="font-bold text-sm text-[#1C1C1C] flex items-center gap-2 mb-2"><ArrowUpRight size={14} className="text-[#a8824b]"/> Corporate Law Services</h4>
                <p className="text-xs text-gray-500 mb-3 leading-relaxed">Guiding businesses through legal complexities with unparalleled expertise.</p>
                <ul className="space-y-1.5">
                  {['Family Law Consultation','Intellectual Property Protection','Criminal Defense Services'].map(s => (
                    <li key={s} className="text-xs text-gray-400 flex items-center gap-1.5">&rarr; {s}</li>
                  ))}
                </ul>
              </motion.div>
              {/* Floating stats bottom */}
              <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.9}}
                className="absolute bottom-4 right-0 flex gap-10 bg-white p-5 rounded-2xl shadow-2xl z-20 border border-gray-100">
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">cases handled</div>
                  <div className="text-3xl font-bold text-[#1C1C1C]">10K+</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">satisfied rate</div>
                  <div className="text-3xl font-bold text-[#1C1C1C]">98%</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ═══════════ STATS BAR (Ref 3 match) ═══════════ */}
      <section className="relative overflow-hidden">
        <div className="relative">
          <img src="/images/courtroom.png" alt="Courtroom" className="w-full h-[300px] object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-5xl w-full px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                {num:'1K+', label:'Completed Projects'},
                {num:'358+', label:'Happy Clients'},
                {num:'25+', label:'Winning Awards'},
                {num:'10+', label:'Worldwide Offices'}
              ].map((s,i) => (
                <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}}>
                  <div className="text-4xl md:text-5xl font-heading font-bold text-[#a8824b] mb-2">{s.num}</div>
                  <div className="text-sm text-gray-300">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ═══════════ ABOUT US (Ref 2 match) ═══════════ */}
      <section id="about-us" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/courtroom.png" alt="Courtroom" className="w-full h-56 object-cover rounded-2xl shadow-md"/>
              <img src="/images/gavel.png" alt="Gavel" className="w-full h-56 object-cover rounded-2xl shadow-md mt-8"/>
              <div className="col-span-2">
                <img src="/images/meeting.png" alt="Legal Team" className="w-full h-48 object-cover rounded-2xl shadow-md"/>
              </div>
            </div>
            <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4 border-b border-[#a8824b] inline-block pb-1">About Us.</h3>
              <h2 className="text-4xl font-heading font-bold text-[#1C1C1C] mb-6 leading-tight">Since our inception in 2016, we have redefined legal services</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                We provide legal services by combining strategic foresight, meticulous analysis, and a commitment to meaningful results. Our AI-powered platform streamlines contract management, risk analysis, and compliance.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Committed to excellence in legal practice',
                  'Act with honesty and uphold ethical principles',
                  'Road Test Preparation with 98% success',
                  'Meeting clients\' needs is our priority'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium text-sm">
                    <CheckCircle2 className="text-[#a8824b] flex-shrink-0" size={18}/> {item}
                  </li>
                ))}
              </ul>
              <button className="bg-[#1C1C1C] text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-[#a8824b] transition-colors flex items-center gap-2">
                Learn More <ArrowRight size={16}/>
              </button>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ═══════════ OUR SERVICES (Ref 2 match) ═══════════ */}
      <section id="services" className="py-24 px-6 md:px-12 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4 border-b border-[#a8824b] inline-block pb-1">Our Service.</h3>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1C1C1C] leading-tight">Comprehensive Legal Services<br/>Tailored to Your Needs</h2>
            </div>
            <ArrowUpRight size={28} className="text-[#a8824b] hidden md:block"/>
          </div>
          <div className="space-y-0">
            {[
              {num:'01', title:'Corporate Advisory', desc:'Comprehensive legal guidance for business formations, contracts, mergers, and compliance at competitive rates.', img:'/images/meeting.png'},
              {num:'02', title:'Intellectual Property Protection', desc:'Protect your innovations with patents, trademarks, copyrights, and trade secret counsel.', img:'/images/gavel.png'},
              {num:'03', title:'Criminal Defense', desc:'Aggressive defense representation for all criminal matters with proven track record.', img:'/images/courtroom.png'},
            ].map((service, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-b border-gray-200 items-center group hover:bg-white/50 transition-colors px-4 rounded-xl">
                <div className="md:col-span-2">
                  <img src={service.img} alt={service.title} className="w-full h-32 object-cover rounded-xl shadow-sm"/>
                </div>
                <div className="md:col-span-1">
                  <span className="text-3xl font-heading font-bold text-[#a8824b]">{service.num}.</span>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-2xl font-heading font-bold text-[#1C1C1C] group-hover:text-[#a8824b] transition-colors">{service.title}</h4>
                </div>
                <div className="md:col-span-5">
                  <p className="text-gray-500 leading-relaxed">{service.desc}</p>
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button className="border border-gray-300 hover:border-[#a8824b] hover:bg-[#a8824b] hover:text-white text-gray-600 px-4 py-2 rounded-lg text-xs font-medium transition-all">
                    Get a Quote
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══════════ VIDEO / CTA BANNER ═══════════ */}
      <section className="relative">
        <img src="/images/courtroom.png" alt="Courtroom" className="w-full h-[350px] object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/90 to-[#1C1C1C]/70 flex items-center">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 w-full">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight mb-4">We ensure clear communication and accountability at every stage of the legal process.</h2>
            </div>
            <button className="w-20 h-20 rounded-full bg-white/20 border-2 border-white flex items-center justify-center hover:bg-[#a8824b] hover:border-[#a8824b] transition-colors flex-shrink-0 group">
              <Play size={32} className="text-white ml-1 group-hover:scale-110 transition-transform"/>
            </button>
            <div className="text-white text-sm">
              <span className="font-semibold">Let&rsquo;s Take Video Tour &rarr;</span>
            </div>
          </div>
        </div>
      </section>
      {/* ═══════════ LEGAL PRACTICE AREAS ═══════════ */}
      <section id="practice" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4">Our Services</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1C1C1C]">Legal Practice Areas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {icon: Briefcase, title:'Corporate Law', desc:'Business formations, mergers, acquisitions, and corporate governance.'},
              {icon: Scale, title:'Litigation', desc:'Civil and commercial disputes, arbitration, and trial advocacy.'},
              {icon: Users, title:'Civil Law', desc:'Property disputes, family matters, consumer protection, and rights.'},
              {icon: Gavel, title:'Arbitration Law', desc:'Alternative dispute resolution, mediation, and arbitration proceedings.'},
            ].map((area, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className="bg-[#FAFAF7] p-8 rounded-2xl hover:shadow-xl transition-all border border-gray-100 group text-center hover:-translate-y-1">
                <div className="w-16 h-16 bg-[#F5F1EA] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#a8824b] transition-colors">
                  <area.icon className="text-[#a8824b] group-hover:text-white transition-colors" size={28}/>
                </div>
                <h4 className="text-xl font-heading font-bold mb-3 text-gray-800">{area.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══════════ OUR ADVANTAGE ═══════════ */}
      <section className="py-24 px-6 md:px-12 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4 border-b border-[#a8824b] inline-block pb-1">Our Advantage.</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1C1C1C] mt-4">The Strategic Edge That Sets Us Apart</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {icon: Award, title:'Experienced Attorneys', desc:'Over 50+ legal specialists with proven expertise in diverse fields.'},
              {icon: CheckCircle2, title:'Proven Track Record', desc:'1,200+ cases resolved with a 95% client satisfaction rate.'},
              {icon: Shield, title:'Dedicated Support', desc:'24/7 client support with personalized case management teams.'},
              {icon: Globe, title:'Global Reach', desc:'Active in 5+ countries with cross-border legal expertise.'},
            ].map((adv, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-[#a8824b]/10 rounded-xl flex items-center justify-center mb-5">
                  <adv.icon className="text-[#a8824b]" size={22}/>
                </div>
                <h4 className="text-lg font-heading font-bold mb-2 text-gray-800">{adv.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══════════ DASHBOARD FEATURES ═══════════ */}
      <section id="cases" className="py-24 px-6 md:px-12 bg-[#1C1C1C]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4">Platform Features</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">Everything in Your Dashboard</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">LexSlate packs every tool a modern lawyer needs into one AI-powered platform.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {icon: FileText, title:'Contract Editor', desc:'Write, format, bold, italic, underline, H1/H2, save drafts, export PDF.'},
              {icon: AlertTriangle, title:'Risk Analyzer', desc:'AI-powered clause risk scoring with auto-fix suggestions.'},
              {icon: CheckCircle2, title:'Review Queue', desc:'Track contract reviews with priority levels and status updates.'},
              {icon: BookOpen, title:'Clause Viewer', desc:'Browse 25+ distinct legal clauses with upload & analyze.'},
              {icon: Shield, title:'Formatting Safety', desc:'Sanitize raw text to prevent formatting errors and crashes.'},
              {icon: Scale, title:'Regulatory Linker', desc:'Link contract clauses to international legal codes and policies.'},
              {icon: Gavel, title:'Rulebook Hub', desc:'Manage GDPR, CCPA, and custom compliance regulations.'},
              {icon: Globe, title:'Legal Word Index', desc:'Search legal terms with Merriam-Webster & Law.com integration.'},
            ].map((feat, i) => (
              <motion.div key={i} initial={{opacity:0,scale:0.95}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*0.05}}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-[#a8824b]/30 transition-all group">
                <div className="w-10 h-10 bg-[#a8824b]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#a8824b] transition-colors">
                  <feat.icon className="text-[#a8824b] group-hover:text-white transition-colors" size={20}/>
                </div>
                <h4 className="text-base font-heading font-bold text-white mb-2">{feat.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => navigate('/app')} className="bg-[#a8824b] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-[#8f6e3d] transition-colors text-sm inline-flex items-center gap-2">
              Launch Dashboard Now <ArrowRight size={18}/>
            </button>
          </div>
        </div>
      </section>
      {/* ═══════════ CLIENTS / TESTIMONIALS ═══════════ */}
      <section id="clients" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4">Client&rsquo;s Review</h3>
            <h2 className="text-4xl font-heading font-bold text-[#1C1C1C]">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {name:'Sarah Mitchell', role:'CEO, TechNova Inc.', text:'LexSlate transformed our entire contract workflow. The AI risk analyzer caught critical clauses we missed for years.'},
              {name:'David Chen', role:'Partner, Chen & Associates', text:'The regulatory linker is a game-changer. Connecting contract clauses to international legal codes in seconds.'},
              {name:'Maria Garcia', role:'Legal Director, GlobalHealth', text:'From formatting safety to the undo history — every feature feels like it was built by someone who understands legal work.'},
            ].map((t, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}}
                className="bg-[#FAFAF7] p-8 rounded-2xl border border-gray-100 relative">
                <div className="text-6xl font-heading text-[#a8824b]/20 absolute top-4 right-6">&ldquo;</div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_,j) => <Star key={j} size={16} className="text-[#a8824b] fill-[#a8824b]"/>)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#a8824b]/20 flex items-center justify-center text-[#a8824b] font-bold text-sm">{t.name[0]}</div>
                  <div>
                    <div className="font-bold text-sm text-[#1C1C1C]">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══════════ CONSULTATION CTA ═══════════ */}
      <section className="py-24 px-6 md:px-12 bg-[#FAFAF7]">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#a8824b] mb-4">Schedule Consultation</h3>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1C1C1C] mb-12">Schedule A Free Consultation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {num:'01', title:'Schedule A Time', desc:'Choose a convenient date and time that works best for you.'},
              {num:'02', title:'Meet with a Consultation', desc:'During your consultation, you\'ll have the opportunity to discuss your case.'},
              {num:'03', title:'Plan for Success', desc:'Based on the information gathered, we\'ll develop a tailored strategy.'},
            ].map((step, i) => (
              <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.15}} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#a8824b]/10 border-2 border-[#a8824b] flex items-center justify-center mx-auto mb-6 text-[#a8824b] font-heading font-bold text-xl">{step.num}</div>
                <h4 className="text-lg font-heading font-bold mb-3 text-[#1C1C1C]">{step.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="bg-[#1C1C1C] text-white py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/images/courtroom.png" alt="" className="w-full h-full object-cover"/>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-heading flex items-center gap-2 mb-4"><Scale size={22} className="text-[#a8824b]"/> LexSlate</div>
              <p className="text-gray-400 text-sm leading-relaxed">AI-powered legal contract management and compliance platform for the modern legal practice.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#a8824b]">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['About Us','Services','Cases','Contact'].map(l => <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#a8824b]">Practice Areas</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Corporate Law','Criminal Defense','Family Law','Real Estate'].map(l => <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#a8824b]">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>info@lexslate.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Legal Avenue, Suite 400</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">&copy; 2026 LexSlate. All rights reserved.</p>
            <button onClick={() => navigate('/app')} className="bg-[#a8824b] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#8f6e3d] transition-colors text-sm">
              Launch Dashboard
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;