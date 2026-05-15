/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Moon, 
  Sun, 
  MessageCircle, 
  Facebook, 
  Youtube, 
  Instagram, 
  Video,
  ShieldCheck,
  CreditCard,
  CloudUpload,
  ExternalLink,
  Monitor,
  Tv,
  Palette,
  Scissors,
  Lock,
  Shield,
  Bot,
  Sparkles,
  Mic2,
  GraduationCap,
  Globe,
  BookOpen,
  Mail,
  Phone
} from 'lucide-react';
import { services, type Service } from './services-data';

const getServiceIcon = (name: string, category: string) => {
  const lowercaseName = name.toLowerCase();
  const lowercaseCategory = category.toLowerCase();

  if (lowercaseName.includes('facebook') || lowercaseName.includes('fb')) return <Facebook className="w-4 h-4 text-blue-600" />;
  if (lowercaseName.includes('youtube') || lowercaseName.includes('yt')) return <Youtube className="w-4 h-4 text-red-600" />;
  if (lowercaseName.includes('instagram') || lowercaseName.includes('ig')) return <Instagram className="w-4 h-4 text-pink-600" />;
  if (lowercaseName.includes('tiktok') || lowercaseName.includes('tt')) return <Video className="w-4 h-4 text-slate-900 dark:text-white" />;
  if (lowercaseName.includes('netflix')) return <Tv className="w-4 h-4 text-red-600" />;
  if (lowercaseName.includes('capcut')) return <Scissors className="w-4 h-4 text-blue-400" />;
  if (lowercaseName.includes('canva')) return <Palette className="w-4 h-4 text-cyan-400" />;
  if (lowercaseName.includes('chatgpt') || lowercaseName.includes('grok')) return <Bot className="w-4 h-4 text-emerald-500" />;
  if (lowercaseName.includes('heygen') || lowercaseName.includes('elevenlabs')) return <Mic2 className="w-4 h-4 text-orange-500" />;
  if (lowercaseName.includes('vpn') || lowercaseName.includes('surfshark')) return <Shield className="w-4 h-4 text-sky-500" />;
  if (lowercaseName.includes('course')) return <GraduationCap className="w-4 h-4 text-indigo-500" />;
  if (lowercaseCategory.includes('streaming')) return <Tv className="w-4 h-4 text-red-500" />;
  if (lowercaseCategory.includes('ai')) return <Sparkles className="w-4 h-4 text-purple-500" />;
  
  return <Globe className="w-4 h-4 text-slate-400" />;
};

export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('sky');

  const themes = {
    sky: { primary: 'sky', label: 'Sky' },
    emerald: { primary: 'emerald', label: 'Forest' },
    rose: { primary: 'rose', label: 'Ruby' },
    amber: { primary: 'amber', label: 'Gold' },
    purple: { primary: 'purple', label: 'Royal' },
    indigo: { primary: 'indigo', label: 'Deep Ocean' },
    fuchsia: { primary: 'fuchsia', label: 'Cyber' },
    cyan: { primary: 'cyan', label: 'Arctic' },
    orange: { primary: 'orange', label: 'Sunset' },
    slate: { primary: 'slate', label: 'Stealth' }
  };

  const themeKeys = Object.keys(themes);
  
  const cycleTheme = () => {
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setCurrentTheme(themeKeys[nextIndex]);
  };

  const getThemeClass = (light: string, dark: string) => {
    return isDarkMode ? dark : light;
  };

  const p = themes[currentTheme as keyof typeof themes].primary;

  const filteredServices = useMemo(() => {
    return services.filter(service => 
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const generateWhatsAppLink = (service: Service) => {
    const message = `Hello Manan Automation 👋

I want this service:

📌 Service: ${service.name}
💰 Price: PKR ${service.price}

I have completed payment and will send screenshot.

Please provide complete details.`;
    return `https://wa.me/923083046469?text=${encodeURIComponent(message)}`;
  };

  const categories = useMemo(() => {
    return Array.from(new Set(services.map(s => s.category)));
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 flex flex-col md:flex-row font-sans ${getThemeClass('bg-slate-50 text-slate-900', 'bg-slate-950 text-slate-100')}`}>
      
      {/* Sidebar */}
      <aside className={`w-full md:w-72 h-full flex flex-col shrink-0 border-r transition-colors duration-500 ${getThemeClass('bg-white border-slate-200', 'bg-slate-900 border-slate-800')}`}>
        <div className="p-8">
          <h1 className={`text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-${p}-500 to-${p}-700 underline decoration-4 underline-offset-8 decoration-${p}-500/20`}>MANAN</h1>
          <div className="flex items-center gap-2 mt-2">
            <div className={`w-2.5 h-2.5 rounded-full bg-${p}-500 animate-pulse shadow-lg shadow-${p}-500/50`} />
            <p className="text-[12px] font-black tracking-[0.15em] uppercase flex items-center">
              <span className="text-orange-500">MANAN</span>
              <span className="text-blue-500 ml-1.5">AUTOMATION</span>
            </p>
          </div>
        </div>

        <div className="px-5 mb-6">
          <div className="relative group">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${getThemeClass('text-slate-400', 'text-slate-500 group-focus-within:text-' + p + '-500')}`} />
            <input
              type="text"
              placeholder="Search premium services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-2.5 pl-10 pr-3 text-xs rounded-xl outline-none transition-all duration-300 border ${
                isDarkMode 
                  ? 'bg-slate-950 border-slate-800 focus:border-' + p + '-500/50' 
                  : 'bg-slate-50 border-slate-200 focus:border-' + p + '-500/50'
              }`}
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 space-y-8 pb-6 custom-scrollbar">
          {categories.map(category => {
            const categoryServices = filteredServices.filter(s => s.category === category);
            if (categoryServices.length === 0) return null;
            
            return (
              <div key={category} className="space-y-3">
                <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 opacity-50 ${getThemeClass('text-slate-600', 'text-slate-400')}`}>{category}</h3>
                <div className="space-y-1.5">
                  {categoryServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs transition-all duration-300 ${
                        selectedService?.id === service.id
                          ? `bg-${p}-500 text-white font-bold shadow-lg shadow-${p}-500/40 ring-1 ring-${p}-400/50`
                          : isDarkMode ? 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className={`p-1.5 rounded-lg transition-colors ${selectedService?.id === service.id ? 'bg-white/20' : isDarkMode ? 'bg-slate-800' : 'bg-white shadow-sm border border-slate-100'}`}>
                          {getServiceIcon(service.name, service.category)}
                        </div>
                        <span className="truncate">{service.name}</span>
                      </div>
                      <span className={`text-[9px] shrink-0 font-mono ${selectedService?.id === service.id ? 'text-white' : 'opacity-40'}`}>PKR {service.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-5 border-t border-slate-800/10 space-y-3">
          <button 
            onClick={() => {
              const url = window.location.href;
              navigator.clipboard.writeText(url);
              alert("App link copied to clipboard!");
            }}
            className={`w-full py-3 rounded-xl flex items-center justify-center gap-2.5 text-[10px] font-black transition-all active:scale-95 ${
              isDarkMode ? `bg-${p}-500/10 text-${p}-400 border border-${p}-500/20 hover:bg-${p}-500/20` : `bg-${p}-50 text-${p}-700 border border-${p}-100 hover:bg-${p}-100`
            }`}
          >
            <ExternalLink className="w-4 h-4" />
            SHARE EXPERIENCE
          </button>
          
          <div className={`p-4 rounded-xl border-l-4 ${isDarkMode ? 'bg-amber-500/5 border-amber-500/40' : 'bg-amber-50 border-amber-400/60'}`}>
            <p className={`text-[10px] font-medium leading-relaxed italic ${isDarkMode ? 'text-amber-500/80' : 'text-amber-800/80'}`}>
              Currency alert: Rates sync daily with global markets.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col h-screen">
        {/* Header */}
        <header className={`h-20 px-10 flex items-center justify-between shrink-0 border-b backdrop-blur-xl transition-colors duration-500 z-10 sticky top-0 ${getThemeClass('bg-white/80 border-slate-200', 'bg-slate-950/80 border-slate-800')}`}>
          <div className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 overflow-hidden">
            <span className={`hover:text-${p}-500 transition-colors cursor-pointer`}>Catalog</span>
            <span className="opacity-30">/</span>
            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-900'}>
              {selectedService ? selectedService.category : 'Welcome'}
            </span>
            {selectedService && (
              <>
                <span className="opacity-30">/</span>
                <span className={`text-${p}-500 font-extrabold truncate`}>{selectedService.name}</span>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            {/* Theme Rotation Button */}
            <button
              onClick={cycleTheme}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl transition-all duration-500 group relative overflow-hidden border ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <Sparkles className={`w-4 h-4 text-${p}-500 group-hover:rotate-12 transition-transform`} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {themes[currentTheme as keyof typeof themes].label}
              </span>
            </button>

            <div className="h-6 w-px bg-slate-800/20" />

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl transition-all duration-300 border ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-yellow-400 hover:bg-slate-800 hover:border-slate-700' 
                  : 'bg-white border-slate-200 text-indigo-600 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </header>

        <div className="flex-1 p-10 overflow-y-auto">
          <AnimatePresence mode="wait">
            {!selectedService ? (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center justify-center h-full max-w-3xl mx-auto text-center"
              >
                <div className={`w-24 h-24 bg-${p}-500/10 rounded-[2.5rem] flex items-center justify-center mb-10 rotate-6 ring-4 ring-${p}-500/5`}>
                  <ShieldCheck className={`w-12 h-12 text-${p}-500`} />
                </div>
                <h1 className="text-8xl font-black tracking-tightest mb-8 leading-[0.8] drop-shadow-2xl">
                  MANAN <br />
                  <span className={`text-transparent bg-clip-text bg-gradient-to-r from-${p}-500 to-${p}-700`}>AUTOMATION</span>
                </h1>
                <p className={`text-xl font-medium leading-relaxed max-w-xl ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Here you’ll learn: <br />
                  🚀 Best AI Tools <br />
                  📈 YouTube Growth Hacks <br />
                  💰 Online Income Automation <br />
                  Follow
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 w-full max-w-2xl">
                  {[
                    { text: "Amazing results! My channel's watchtime completed within days. - @Ali_K", icon: <Sparkles className="w-4 h-4" /> },
                    { text: "Best automation methods for USA copyright. Making $1k+ now. - @Sarah_M", icon: <Youtube className="w-4 h-4" /> },
                    { text: "Real results on Instagram. Highly professional support. - @Tech_Pro", icon: <Instagram className="w-4 h-4" /> },
                    { text: "Transparent rates and instant delivery. Truly the best! - @Bilal_H", icon: <ShieldCheck className="w-4 h-4" /> }
                  ].map((review, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border flex flex-col items-start gap-4 transition-all hover:-translate-y-1 ${
                      isDarkMode ? `bg-slate-900 border-slate-800 text-slate-300 hover:border-${p}-500/40` : 'bg-white border-slate-100 text-slate-700 shadow-xl shadow-slate-200/50'
                    }`}>
                      <div className={`p-2 rounded-lg bg-${p}-500/10 text-${p}-500`}>{review.icon}</div>
                      <p className="text-xs font-medium italic leading-relaxed text-left">"{review.text}"</p>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => <Sparkles key={i} className={`w-2.5 h-2.5 text-amber-500`} />)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={selectedService.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                className="max-w-6xl mx-auto space-y-12"
              >
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-800/10 pb-12">
                  <div className="flex items-start gap-8">
                    <div className={`w-24 h-24 rounded-3xl flex items-center justify-center shrink-0 border-2 ${isDarkMode ? `bg-slate-900 border-${p}-500/20` : `bg-white border-${p}-100 shadow-2xl shadow-${p}-500/10`}`}>
                      {React.cloneElement(getServiceIcon(selectedService.name, selectedService.category) as React.ReactElement, { className: "w-12 h-12" })}
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-${p}-500/10 text-${p}-500 border border-${p}-500/20`}>
                          {selectedService.category}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(i => <Sparkles key={i} className={`w-3 h-3 text-${p}-500/50`} />)}
                        </div>
                      </div>
                      <h2 className={`text-6xl font-black tracking-tightest leading-none ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                        {selectedService.name.split(' ').slice(0, 2).join(' ')} <br />
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r from-${p}-500 to-${p}-700`}>{selectedService.name.split(' ').slice(2).join(' ')}</span>
                      </h2>
                      <p className={`text-lg font-medium max-w-xl leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {selectedService.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-left md:text-right bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-3xl backdrop-blur-sm">
                    <span className="text-xs font-black text-emerald-500/60 uppercase tracking-[0.3em]">Commercial Plan</span>
                    <p className="text-6xl font-black text-emerald-500 tracking-tighter mt-1">PKR {selectedService.price}</p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-10">
                  {/* Features / Benefits */}
                  <div className={`rounded-[2.5rem] border p-12 space-y-10 transition-all ${
                    isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xl shadow-slate-200/50'
                  }`}>
                    <div>
                      <div className="flex items-center gap-4 mb-8">
                        <div className={`p-2.5 rounded-xl bg-${p}-500 text-white shadow-xl shadow-${p}-500/40`}>
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className={`text-xl font-black uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {selectedService.features ? 'Course Syllabus' : 'Service Specs'}
                        </h3>
                      </div>
                      <ul className="space-y-5">
                        {(selectedService.features || [
                          "Instant fulfillment post-verification",
                          "Full premium feature suite unlock",
                          "High-fidelity service deliverable",
                          "End-to-end encrypted protocol",
                          "Seamless multi-node sync"
                        ]).map((benefit) => (
                          <li key={benefit} className="flex items-start text-base font-medium text-slate-500 dark:text-slate-400 leading-tight">
                            <div className={`w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center mr-4 text-emerald-500 font-black text-[12px] mt-0.5 border border-emerald-500/20`}>✓</div>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-10 border-t border-slate-800/10">
                      <a 
                        href={generateWhatsAppLink(selectedService)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-5 bg-[#128C7E] hover:bg-[#075E54] text-white font-black rounded-2xl shadow-2xl shadow-emerald-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center text-sm tracking-widest gap-4 group"
                      >
                        INITIATE SECURE ORDER
                        <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      </a>
                      <p className="text-center mt-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Support: +92 308 3046469</p>
                    </div>
                  </div>

                  {/* Payment Hub */}
                  <div className="space-y-8">
                    <div className={`rounded-[2.5rem] border p-12 transition-all ${
                      isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xl shadow-slate-200/50'
                    }`}>
                      <div className="flex items-center gap-4 mb-8">
                        <div className={`p-2.5 rounded-xl bg-indigo-500 text-white shadow-xl shadow-indigo-500/40`}>
                          <CreditCard className="w-6 h-6" />
                        </div>
                        <h3 className={`text-xl font-black uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Payment Gateway</h3>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { bank: "Easypaisa", account: "0340-0028103", name: "Asma Bibi", color: 'emerald' },
                          { bank: "JazzCash", account: "0305-6917546", name: "Khursheed Bibi", color: 'amber' },
                          { bank: "NayaPay", account: "0311-9640899", name: "Hasnain", color: 'sky' }
                        ].map((method) => (
                          <div key={method.bank} className={`flex items-center justify-between p-6 rounded-2xl border transition-all hover:border-${method.color}-500/50 group ${
                            isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50'
                          }`}>
                            <div className="space-y-1">
                              <p className={`text-[10px] font-black uppercase tracking-widest text-${method.color}-500`}>{method.bank}</p>
                              <p className={`text-lg font-black tracking-tighter ${isDarkMode ? 'text-slate-100' : 'text-slate-950'}`}>{method.account}</p>
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight opacity-60">{method.name}</p>
                            </div>
                            <button 
                              onClick={() => copyToClipboard(method.account)}
                              className={`p-3 rounded-xl transition-all active:scale-90 ${
                                isDarkMode ? 'bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700' : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-900 shadow-sm'
                              }`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10 pt-10 border-t border-slate-800/10">
                        <div className={`flex flex-col items-center justify-center border-2 border-dashed rounded-[2rem] p-10 transition-all group hover:border-${p}-500/50 ${
                          isDarkMode ? 'border-slate-800 bg-slate-950/30' : 'border-slate-200 bg-slate-50'
                        }`}>
                          <div className={`p-4 rounded-2xl bg-${p}-500/10 text-${p}-500 mb-4 group-hover:scale-110 transition-transform`}>
                            <CloudUpload className="w-10 h-10" />
                          </div>
                          <p className={`text-sm font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Proof Required</p>
                          <p className="text-xs text-slate-500 mt-1">Upload screenshot in chat</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className={`py-16 px-10 border-t transition-colors duration-500 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Brand & Mission */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className={`text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-${p}-500 to-${p}-700`}>MANAN <br /> AUTOMATION</h2>
                <p className={`text-xs font-bold leading-relaxed uppercase tracking-widest ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Empowering your digital journey through <br />
                  next-gen growth hacks and AI-driven <br />
                  automation strategies.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className={`p-2.5 rounded-xl transition-all group-hover:scale-110 ${isDarkMode ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
                    <Mail className={`w-4 h-4 text-${p}-500`} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Official Mail</span>
                    <a href="mailto:mananautomation289@gmail.com" className={`text-sm font-black transition-colors hover:text-${p}-500 ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                      mananautomation289@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className={`p-2.5 rounded-xl transition-all group-hover:scale-110 ${isDarkMode ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
                    <Phone className={`w-4 h-4 text-${p}-500`} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Contact Line</span>
                    <a href="tel:+923083046469" className={`text-sm font-black transition-colors hover:text-${p}-500 ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                      +92 308 3046469
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Links Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Social Core</h3>
                <div className="flex flex-col gap-4">
                  <FooterLink href="https://www.facebook.com/share/1CdVmqydCN/" label="Facebook" themeColor={p} icon={<Facebook className="w-4 h-4" />} />
                  <FooterLink href="https://youtube.com/@mananautomation-28?si=WA5IevtloeGJoHj3" label="YouTube" themeColor={p} icon={<Youtube className="w-4 h-4" />} />
                  <FooterLink href="https://www.instagram.com/mananautomation289?igsh=bWs3dGQxZ2JpZ2pn" label="Instagram" themeColor={p} icon={<Instagram className="w-4 h-4" />} />
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Content Hub</h3>
                <div className="flex flex-col gap-4">
                  <FooterLink href="https://www.tiktok.com/@mananautomation?_r=1&_t=ZT-96NP996TecX" label="TikTok" themeColor={p} icon={<Video className="w-4 h-4" />} />
                  <FooterLink href="https://whatsapp.com/channel/0029VaDJi0k9sBI8eNbRqY0o" label="WA Channel" themeColor={p} icon={<MessageCircle className="w-4 h-4" />} />
                  <FooterLink href="https://chat.whatsapp.com/Ck1PQHKwNzUBWgOCmYgT6x" label="WA Group" themeColor={p} icon={<MessageCircle className="w-4 h-4" />} />
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Operations</h3>
                <div className="space-y-4">
                  <div className={`p-5 rounded-2xl border-2 border-dashed ${isDarkMode ? 'border-slate-800 bg-slate-950/20' : 'border-slate-100 bg-slate-50/50'}`}>
                    <p className="text-[10px] font-bold text-slate-500 leading-relaxed italic">
                      "Delivering excellence <br /> in every automation <br /> sequence we deploy."
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-${p}-500 animate-pulse`} />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">System Online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto pt-16 mt-16 border-t border-slate-800/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} Manan Automation. Crafted for Excellence.
            </p>
            <div className={`flex items-center gap-4 px-6 py-2.5 rounded-full border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
              <div className="flex items-center gap-2">
                <Sparkles className={`w-3.5 h-3.5 text-${p}-500`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Premium Tier Store</span>
              </div>
              <div className="w-px h-3 bg-slate-800/20" />
              <div className="flex items-center gap-2">
                <ShieldCheck className={`w-3.5 h-3.5 text-${p}-500`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Safe & Secure</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function FooterLink({ href, label, themeColor, icon }: { href: string; label: string; themeColor: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-${themeColor}-500 transition-all uppercase tracking-[0.2em] whitespace-nowrap group`}
    >
      <div className={`p-1.5 rounded-lg bg-slate-800/10 group-hover:bg-${themeColor}-500/10 transition-colors`}>
        {icon}
      </div>
      {label}
    </a>
  );
}
