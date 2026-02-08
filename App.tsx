
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Send, Lock, Sparkles, Globe2, ChevronRight, Cpu, Mail, 
  Linkedin, Github, Twitter, Trophy, Star, BookOpen, Clock, 
  MessageCircle, ShieldCheck, ShoppingCart, BarChart3, FileText, 
  Trash2, Edit, Plus, Layers3, LogOut, ArrowRight, Youtube, Settings, Quote, Palette, Zap, TrendingUp
} from 'lucide-react';
import ThreeBackground from './ThreeBackground';
import { Language } from './types';
import { 
  TRANSLATIONS, PROJECTS, SERVICES, TESTIMONIALS, ICON_MAP, 
  SKILLS, TIMELINE, CATEGORIES, BLOG_POSTS, MOCK_ORDERS, 
  MOCK_MESSAGES, MOCK_ANALYTICS 
} from './constants';
import { GoogleGenAI } from "@google/genai";

const LangContext = createContext<{ lang: Language; setLang: (l: Language) => void }>({ 
  lang: 'EN', 
  setLang: () => {} 
});

const useSEO = (title: string, description: string) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [title, description]);
};

// --- Sub-Components ---

const AIChatAssistant = () => {
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      // Create a new instance of GoogleGenAI using the environment variable API_KEY.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: "You are the AI brain of Monvect IT. Monjil is a premier Creative Director. Be concise, extremely elite, and futuristic.",
        }
      });
      // Extract the generated text from the response object's 'text' property.
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "Neural connection interrupted." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Signal lost. Verify secure API link." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="glass rounded-[3rem] p-8 h-[650px] flex flex-col border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-3xl">
      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center border border-cyan-500/20 shadow-inner">
            <Sparkles className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest">Nexus AI Assistant</h4>
            <span className="text-[10px] text-green-400 font-black uppercase tracking-[0.2em] flex items-center">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span> Synchronized
            </span>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-6 mb-6 pr-4 custom-scrollbar">
        {messages.map((m, i) => (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed ${m.role === 'user' ? 'bg-cyan-600 text-white' : 'bg-white/5 text-gray-300 border border-white/10'}`}>
              {m.text}
            </div>
          </motion.div>
        ))}
        {isTyping && <div className="text-cyan-400 text-[10px] animate-pulse">Thinking...</div>}
      </div>
      <div className="relative">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} placeholder="Ask about the Monvect vision..." className="w-full bg-white/5 border border-white/10 rounded-[1.8rem] py-5 px-8 text-white focus:outline-none focus:border-cyan-500 pr-16" />
        <button onClick={sendMessage} className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-cyan-500 rounded-2xl flex items-center justify-center hover:bg-cyan-400 transition-all">
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};

// Fixed missing Hero component definition.
const Hero = () => {
  const { lang } = useContext(LangContext);
  const t = TRANSLATIONS[lang];
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <ThreeBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="inline-block px-6 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-[0.5em] mb-12">
            System Online: v4.2.0
          </span>
          <h1 className="text-[12vw] lg:text-[10rem] font-black text-white leading-none uppercase tracking-tighter mb-12">
            {t.heroTitle}
          </h1>
          <p className="text-gray-400 text-xl lg:text-3xl font-medium max-w-4xl mx-auto leading-relaxed mb-20">
            {t.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a href="#projects" className="group relative px-12 py-6 bg-cyan-600 rounded-[2rem] overflow-hidden transition-all hover:scale-105 active:scale-95">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative text-white font-black uppercase tracking-[0.3em] text-xs flex items-center">
                {t.ctaWork} <ArrowRight className="ml-4 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
            </a>
            <a href="#contact" className="px-12 py-6 glass rounded-[2rem] border border-white/10 hover:border-cyan-500/30 transition-all hover:scale-105 active:scale-95">
              <span className="text-white font-black uppercase tracking-[0.3em] text-xs">
                {t.ctaTalk}
              </span>
            </a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-cyan-500 to-transparent opacity-50" />
      </div>
    </section>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useContext(LangContext);
  const t = TRANSLATIONS[lang];
  const navLinks = [
    { name: t.aboutTitle, path: '/#about' },
    { name: t.servicesTitle, path: '/#services' },
    { name: t.projectsTitle, path: '/#projects' },
    { name: t.blogTitle, path: '/#blog' },
    { name: t.contactTitle, path: '/#contact' },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between h-24 items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center neon-border group-hover:rotate-12 transition-transform">
            <span className="text-white font-black text-2xl">M</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black tracking-widest text-xl">MONVECT IT</span>
            <span className="text-[10px] text-cyan-400 font-bold uppercase opacity-70">Freelancer Monjil</span>
          </div>
        </Link>
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className="text-gray-400 hover:text-cyan-400 transition-all text-[11px] font-black uppercase tracking-widest">
              {link.name}
            </a>
          ))}
          <div className="flex items-center space-x-3 glass px-3 py-1.5 rounded-full border border-white/10">
            {(['EN', 'BN'] as Language[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`px-2 py-0.5 rounded text-[9px] font-black ${lang === l ? 'bg-cyan-500 text-white' : 'text-gray-500'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-cyan-400"><Menu /></button>
      </div>
    </nav>
  );
};

const AboutSection = () => {
  const { lang } = useContext(LangContext);
  const t = TRANSLATIONS[lang];
  return (
    <section id="about" className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-7xl font-black text-white uppercase tracking-tighter mb-12 leading-none">{t.aboutTitle}</h2>
          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <div key={i} className="flex gap-10 group">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />
                  <div className="w-0.5 h-full bg-gradient-to-b from-white/10 to-transparent mt-4 group-last:hidden" />
                </div>
                <div className="pb-16">
                  <span className="text-cyan-400 font-mono text-sm font-bold">{item.year}</span>
                  <h4 className="text-white text-3xl font-black mt-3 leading-none">{item.title}</h4>
                  <p className="text-gray-500 mt-6 leading-relaxed text-lg max-w-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {SKILLS.map((skill, i) => (
            <motion.div whileHover={{ y: -10 }} key={i} className="glass p-12 rounded-[4rem] border border-white/5">
              <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-10 text-cyan-400">
                {ICON_MAP[skill.icon]}
              </div>
              <h4 className="text-white font-black text-[11px] uppercase mb-8">{skill.name}</h4>
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} className="h-full bg-cyan-500 shadow-[0_0_15px_cyan]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const { lang } = useContext(LangContext);
  return (
    <section id="services" className="py-24">
      <h2 className="text-7xl font-black text-white uppercase tracking-tighter leading-none text-center mb-24">Elite Capabilities</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {SERVICES.map((s) => (
          <div key={s.id} className="glass p-16 rounded-[4.5rem] border border-white/5 group hover:border-cyan-500/30 transition-all">
             <div className="w-24 h-24 bg-cyan-500/10 rounded-3xl flex items-center justify-center text-cyan-400 mb-12 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                {ICON_MAP[s.icon]}
             </div>
             <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">{s.title}</h3>
             <p className="text-gray-400 leading-relaxed mb-10 text-lg">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const { lang } = useContext(LangContext);
  const [filter, setFilter] = useState("All");
  const filteredProjects = PROJECTS.filter(p => filter === "All" || p.category === filter);
  return (
    <section id="projects" className="py-24">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
        <h2 className="text-7xl font-black text-white uppercase tracking-tighter leading-none">The Legacy Grid</h2>
        <div className="flex flex-wrap gap-4 glass p-2 rounded-3xl border border-white/10">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest ${filter === cat ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-white'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProjects.map((p) => (
          <motion.div layout key={p.id} className="group relative h-[600px] rounded-[4rem] overflow-hidden glass border border-white/5 shadow-2xl">
            <img src={p.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] grayscale group-hover:grayscale-0" alt={p.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 p-16 w-full transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
              <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">{p.category}</span>
              <h3 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">{p.title}</h3>
              <ChevronRight className="w-8 h-8 text-cyan-400" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section className="py-24">
      <h2 className="text-7xl font-black text-white uppercase tracking-tighter text-center mb-24">Global Endorsements</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="glass p-12 rounded-[4rem] border border-white/5 relative group">
            <Quote className="absolute -top-10 -right-10 w-40 h-40 text-cyan-500/5 group-hover:text-cyan-500/10 transition-all" />
            <div className="flex mb-8">
              {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
            </div>
            <p className="text-gray-400 text-lg leading-relaxed italic mb-10">"{t.content}"</p>
            <div>
              <span className="text-white font-black block text-xl">{t.author}</span>
              <span className="text-[10px] text-gray-500 font-black uppercase">{t.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const BlogSection = () => {
  const { lang } = useContext(LangContext);
  return (
    <section id="blog" className="py-24">
      <h2 className="text-7xl font-black text-white uppercase tracking-tighter text-center mb-24">Neural Intel</h2>
      <div className="lg:col-span-2 mb-12"><AIChatAssistant /></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        {BLOG_POSTS.map((post) => (
          <div key={post.id} className="glass p-12 rounded-[4rem] border border-white/5 group flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-64 h-64 rounded-[3rem] overflow-hidden shrink-0">
               <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" alt={post.titles[lang]} />
            </div>
            <div className="flex flex-col justify-center">
               <span className="px-5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[9px] font-black uppercase mb-6 inline-block">{post.category}</span>
               <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">{post.titles[lang]}</h3>
               <Link to="/" className="text-white text-[10px] font-black uppercase flex items-center group/btn">
                  Read Transmission <ArrowRight className="w-4 h-4 ml-4 group-hover/btn:translate-x-3 transition-transform text-cyan-400" />
               </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = () => {
  const { lang, setLang } = useContext(LangContext);
  const t = TRANSLATIONS[lang];
  return (
    <section id="contact" className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-7xl font-black text-white uppercase tracking-tighter leading-none mb-10">{t.contactTitle}</h2>
          <div className="space-y-10">
             <div className="flex items-center space-x-10 p-12 glass rounded-[4.5rem] border border-white/5 shadow-2xl">
                <Mail className="w-8 h-8 text-cyan-400" />
                <div>
                   <span className="text-[10px] text-gray-500 font-black uppercase block mb-3">Principal Terminal</span>
                   <span className="text-white font-black text-2xl tracking-tighter">monjil@monvect.it</span>
                </div>
             </div>
          </div>
          <div className="mt-20 flex space-x-8">
             {[Linkedin, Twitter, Github, Youtube].map((Icon, i) => (
               <a key={i} href="#" className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:scale-110 transition-all">
                 <Icon className="w-7 h-7" />
               </a>
             ))}
          </div>
        </div>
        <div className="glass p-16 rounded-[5rem] border border-white/5 relative backdrop-blur-3xl shadow-2xl">
           <h3 className="text-4xl font-black text-white mb-16 uppercase tracking-tighter">Signal Matrix</h3>
           <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder={t.contactName} className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-10 text-white focus:outline-none focus:border-cyan-500" />
              <input type="email" placeholder={t.contactEmail} className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-10 text-white focus:outline-none focus:border-cyan-500" />
              <textarea placeholder={t.contactMessage} rows={5} className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] py-8 px-10 text-white focus:outline-none focus:border-cyan-500"></textarea>
              <button className="w-full py-7 bg-cyan-600 text-white font-black rounded-[2.5rem] hover:bg-cyan-500 transition-all uppercase tracking-[0.5em] text-xs flex items-center justify-center space-x-5">
                <Send className="w-6 h-6" /> <span>{t.contactSend}</span>
              </button>
           </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-24 border-t border-white/5 text-center">
    <div className="flex items-center justify-center space-x-3 mb-12">
      <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-2xl"><span className="text-white font-black">M</span></div>
      <span className="text-white font-black tracking-widest">MONVECT IT</span>
    </div>
    <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.5em]">© 2024 Monvect IT. All Neural Systems Synchronized.</p>
  </footer>
);

const AdminPanel = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Monjil00' && password === 'Monjil10072') setIsAuthenticated(true);
    else alert('Neural access denied.');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] p-8 relative overflow-hidden">
        <ThreeBackground />
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="glass p-16 rounded-[4.5rem] w-full max-w-lg border border-cyan-500/20 z-10 shadow-2xl backdrop-blur-3xl">
          <div className="text-center mb-16">
            <Lock className="w-12 h-12 text-cyan-400 mx-auto mb-8" />
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Command Nexus</h2>
          </div>
          <form onSubmit={handleLogin} className="space-y-10">
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="User ID" className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-5 px-10 text-white focus:outline-none focus:border-cyan-500" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Secret Pass" className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-5 px-10 text-white focus:outline-none focus:border-cyan-500" />
            <button className="w-full py-6 bg-cyan-600 text-white font-black rounded-[2.5rem] hover:bg-cyan-500 uppercase tracking-widest text-xs">Verify Link</button>
          </form>
          <div className="mt-12 text-center"><Link to="/" className="text-gray-600 hover:text-cyan-400 text-[10px] uppercase font-black">Back to Public Grid</Link></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#020617] text-white">
      <aside className="w-80 glass border-r border-white/5 hidden lg:flex flex-col h-screen sticky top-0 transition-all z-50">
        <div className="p-12 border-b border-white/5 flex items-center space-x-5">
           <div className="w-12 h-12 bg-cyan-500 rounded-2xl flex items-center justify-center"><Cpu className="w-7 h-7 text-white" /></div>
           <span className="text-white font-black tracking-widest">MONVECT CMD</span>
        </div>
        <nav className="flex-1 p-10 space-y-6">
          {['dashboard', 'orders', 'portfolio', 'inbox', 'settings'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`w-full text-left p-5 rounded-[2rem] uppercase text-[10px] font-black tracking-widest ${activeTab === tab ? 'bg-cyan-600 text-white shadow-2xl' : 'text-gray-500 hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </nav>
        <div className="p-10 border-t border-white/5"><button onClick={() => setIsAuthenticated(false)} className="w-full text-red-400 hover:text-white transition-all text-[10px] font-black uppercase">Terminate</button></div>
      </aside>
      <main className="flex-1 p-8 md:p-24 overflow-y-auto">
        <h1 className="text-7xl font-black text-white uppercase tracking-tighter mb-24">Sector: <span className="text-cyan-400">{activeTab}</span></h1>
        {activeTab === 'dashboard' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"><div className="glass p-10 rounded-[3.5rem] border border-white/5 text-center"><span className="text-gray-500 text-[10px] font-black uppercase block mb-4">Capital Flow</span><span className="text-5xl font-black text-white">$142.9K</span></div></div>}
        {activeTab === 'orders' && <div className="glass rounded-[4.5rem] p-10 overflow-hidden"><table className="w-full text-left"><thead><tr className="text-gray-500 text-[11px] font-black uppercase tracking-widest"><th className="pb-10">Client</th><th className="pb-10">Value</th></tr></thead><tbody className="divide-y divide-white/5">{MOCK_ORDERS.map(o => (<tr key={o.id}><td className="py-10 text-white font-black">{o.clientName}</td><td className="py-10 text-cyan-400">{o.amount}</td></tr>))}</tbody></table></div>}
      </main>
    </div>
  );
};

const PublicLayout = () => {
  useSEO("Freelancer Monjil | Monvect IT - Ultra-Premium Creative Director", "World-class branding and digital growth strategy.");
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto px-6 space-y-48">
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ReviewsSection />
        <BlogSection />
        <ContactSection />
      </div>
      <Footer />
      <motion.a href="https://wa.me/your-number" target="_blank" whileHover={{ scale: 1.1 }} className="fixed bottom-12 right-12 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-2xl z-[60] border-4 border-white/10 cursor-pointer">
        <MessageCircle className="w-10 h-10 text-white fill-white/20" />
      </motion.a>
    </div>
  );
};

const App = () => {
  const [lang, setLang] = useState<Language>('EN');
  return (
    <Router>
      <LangContext.Provider value={{ lang, setLang }}>
        <div className="min-h-screen bg-[#020617] selection:bg-cyan-500/30">
          <Routes>
            <Route path="/" element={<PublicLayout />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </LangContext.Provider>
    </Router>
  );
};

export default App;
