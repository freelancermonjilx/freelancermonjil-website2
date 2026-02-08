
import React from 'react';
import { 
  Code, 
  Palette, 
  Zap, 
  Globe, 
  Layout, 
  Terminal, 
  ShieldCheck, 
  Smartphone,
  Trophy,
  Users,
  Briefcase,
  Star,
  Youtube,
  TrendingUp,
  Diamond,
  BookOpen,
  Clock,
  MessageCircle,
  ShoppingCart,
  Mail,
  BarChart3,
  FileText,
  Search,
  CheckCircle2,
  Lock,
  Cpu
} from 'lucide-react';
import { Language, TranslationStrings, Project, Service, Testimonial, BlogPost, Order, ContactMessage, AnalyticsStats } from './types';

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  EN: {
    heroTitle: "Monjil Monvect",
    heroSub: "The Visionary Architect behind High-Impact Brand Identities & Digital Growth",
    ctaWork: "Enter the Matrix",
    ctaTalk: "Initiate Link",
    servicesTitle: "Elite Capabilities",
    projectsTitle: "The Legacy Grid",
    aboutTitle: "Genesis & Authority",
    contactTitle: "Secure Signal",
    adminTitle: "Command Nexus",
    blogTitle: "Neural Intel",
    contactName: "Principal Name",
    contactEmail: "Encrypted Email",
    contactService: "Operational Sector",
    contactMessage: "Mission Parameters",
    contactSend: "Transmit Data",
    contactWhatsapp: "Encrypted Chat"
  },
  ES: {
    heroTitle: "Monjil Monvect",
    heroSub: "El arquitecto visionario detrás de identidades de marca de alto impacto",
    ctaWork: "Entrar en la Matriz",
    ctaTalk: "Iniciar Enlace",
    servicesTitle: "Capacidades de Élite",
    projectsTitle: "La Red del Legado",
    aboutTitle: "Génesis y Autoridad",
    contactTitle: "Señal Segura",
    adminTitle: "Nexo de Mando",
    blogTitle: "Intel Neural",
    contactName: "Nombre Principal",
    contactEmail: "Correo Encriptado",
    contactService: "Sector Operativo",
    contactMessage: "Parámetros de Misión",
    contactSend: "Transmitir Datos",
    contactWhatsapp: "Chat Encriptado"
  },
  DE: {
    heroTitle: "Monjil Monvect",
    heroSub: "Der visionäre Architekt hinter hochwirksamen Markenidentitäten",
    ctaWork: "Matrix betreten",
    ctaTalk: "Verbindung herstellen",
    servicesTitle: "Elite-Fähigkeiten",
    projectsTitle: "Das Vermächtnis-Netz",
    aboutTitle: "Genesis & Autorität",
    contactTitle: "Sicheres Signal",
    adminTitle: "Kommando-Nexus",
    blogTitle: "Neuronale Infos",
    contactName: "Name des Auftraggebers",
    contactEmail: "Verschlüsselte E-Mail",
    contactService: "Operativer Sektor",
    contactMessage: "Missionsparameter",
    contactSend: "Daten übertragen",
    contactWhatsapp: "Verschlüsselter Chat"
  },
  BN: {
    heroTitle: "মঞ্জিল মনভেক্ট",
    heroSub: "হাই-ইমপ্যাক্ট ব্র্যান্ড আইডেন্টিটি এবং ডিজিটাল গ্রোথের স্থপতি",
    ctaWork: "ম্যাট্রিক্সে প্রবেশ করুন",
    ctaTalk: "লিঙ্ক শুরু করুন",
    servicesTitle: "এলিট সক্ষমতা",
    projectsTitle: "লেগ্যাসি গ্রিড",
    aboutTitle: "জেনেসিস এবং অথরিটি",
    contactTitle: "সুরক্ষিত সংকেত",
    adminTitle: "কমান্ড নেক্সাস",
    blogTitle: "নিউরন ইন্টেল",
    contactName: "প্রধান নাম",
    contactEmail: "এনক্রিপ্ট করা ইমেল",
    contactService: "অপারেশনাল সেক্টর",
    contactMessage: "মিশন প্যারামিটার",
    contactSend: "ডেটা পাঠান",
    contactWhatsapp: "এনক্রিপ্ট করা চ্যাট"
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'PRJ-X1',
    title: 'Meta-Aura Ecosystem',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=100&w=1200',
    description: 'A 360-degree digital transformation for a $50M crypto hedge fund.',
    tools: ['Figma', 'React', 'Three.js'],
    clientType: 'FinTech Enterprise',
    year: '2024'
  },
  {
    id: 'PRJ-X2',
    title: 'Hyper-Growth Engine',
    category: 'YouTube SEO',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=100&w=1200',
    description: 'Scaling a tech creator from 10k to 500k subscribers via neural SEO.',
    tools: ['Algorithmic Data', 'Final Cut Pro', 'YouTube API'],
    clientType: 'Content Creator',
    year: '2023'
  },
  {
    id: 'PRJ-X3',
    title: 'Cyber-Elite SaaS',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=100&w=1200',
    description: 'High-density data visualization platform for cybersecurity monitoring.',
    tools: ['Figma', 'Next.js', 'D3.js'],
    clientType: 'Security Startup',
    year: '2024'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'branding',
    title: 'Cinematic Branding',
    description: 'Forging visual identities that command authority and define markets. We don\'t just design logos; we create legacies.',
    icon: 'Diamond',
    priceHint: 'Bespoke Development'
  },
  {
    id: 'marketing',
    title: 'Algorithmic Growth',
    description: 'Aggressive data-driven marketing strategies that dominate YouTube, Google, and Social Media through neural SEO.',
    icon: 'TrendingUp',
    priceHint: 'Performance Model'
  },
  {
    id: 'development',
    title: 'Luxury Web Platforms',
    description: 'Developing high-end digital experiences with sub-100ms response times and cinematic 3D visual fidelity.',
    icon: 'Cpu',
    priceHint: 'High-Ticket Solution'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'T1',
    content: "Monvect IT didn't just redesign our site; they redefined our entire digital presence. Our conversion rate tripled in six weeks.",
    author: "Alexander Vogt",
    location: "Zurich, CH",
    rating: 5
  },
  {
    id: 'T2',
    content: "The level of cinematic detail Monjil brings to UI/UX is unmatched. It feels like stepping into the future of the web.",
    author: "Sarah Jenkins",
    location: "Austin, TX",
    rating: 5
  },
  {
    id: 'T3',
    content: "YouTube SEO is a black box for most, but Monjil has the key. Our organic traffic skyrocketed within two months of engagement.",
    author: "David Chen",
    location: "Singapore",
    rating: 5
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'INTEL-001',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=100&w=800',
    date: 'Oct 24, 2024',
    readTime: '12 min',
    category: 'Future Tech',
    titles: {
      EN: "The Million-Dollar UI: Why Glassmorphism Wins",
      ES: "La UI de un millón de dólares: Por qué gana el glasmorfismo",
      DE: "Das Millionen-Dollar-UI: Warum Glasmorphismus gewinnt",
      BN: "মিলিয়ন ডলার ইউআই: কেন গ্লাসমরফিজম বিজয়ী"
    },
    excerpts: {
      EN: "Analyzing the psychological triggers behind premium digital aesthetics and how they drive enterprise conversion.",
      ES: "Analizando los disparadores psicológicos detrás de la estética digital premium y cómo impulsan la conversión empresarial.",
      DE: "Analyse der psychologischen Auslöser hinter erstklassiger digitaler Ästhetik und wie sie die Unternehmenskonversion fördern.",
      BN: "প্রিমিয়াম ডিজিটাল নান্দনিকতার পিছনের মনস্তাত্ত্বিক কারণ এবং কীভাবে এটি এন্টারপ্রাইজ রূপান্তরকে চালিত করে তার বিশ্লেষণ।"
    }
  }
];

export const MOCK_ORDERS: Order[] = [
  { id: 'TXN-942', clientName: 'SpaceX Global', service: 'UI Overhaul', amount: '$12,500', date: '2024-10-24', status: 'New' },
  { id: 'TXN-911', clientName: 'Porsche Digital', service: 'Campaign SEO', amount: '$8,200', date: '2024-10-22', status: 'Pending' },
  { id: 'TXN-850', clientName: 'Vanguard Group', service: 'Visual Identity', amount: '$25,000', date: '2024-10-15', status: 'Completed' },
];

export const MOCK_MESSAGES: ContactMessage[] = [
  { id: 'MSG-001', name: 'Sundar Pichai', email: 'sundar@google.com', subject: 'Next Gen Search UI', message: 'Monjil, your cinematic approach is what we need for the new AI search overview. Project details inside.', date: '2024-10-25', read: false },
  { id: 'MSG-002', name: 'Elon Musk', email: 'elon@x.com', subject: 'X Visual Revamp', message: 'The current UI is cluttered. Needs your futuristic depth. When can we talk?', date: '2024-10-24', read: true },
];

export const MOCK_ANALYTICS: AnalyticsStats = {
  daily: [620, 840, 1100, 980, 1350, 1500, 1820],
  weekly: [12000, 15400, 13200, 18500, 21800, 24200, 29000],
  monthly: [65000, 82000, 98000, 115000, 145000, 165000, 192000],
  yearly: [1250000, 1820000, 2450000, 3190000, 4250000],
  countries: [
    { country: 'United States', visitors: 85200, flag: '🇺🇸' },
    { country: 'Germany', visitors: 42100, flag: '🇩🇪' },
    { country: 'United Kingdom', visitors: 35600, flag: '🇬🇧' },
    { country: 'Bangladesh', visitors: 28400, flag: '🇧🇩' },
    { country: 'Singapore', visitors: 15800, flag: '🇸🇬' },
  ],
  pageViews: [
    { page: '/command-center', views: 125400 },
    { page: '/portfolio/meta-aura', views: 98200 },
    { page: '/services/algorithmic-growth', views: 84500 },
    { page: '/blog/million-dollar-ui', views: 42100 },
    { page: '/contact/encrypted-terminal', views: 32500 },
  ]
};

export const CATEGORIES = ["All", "Brand Identity", "YouTube SEO", "UI/UX Design", "Digital Strategy"];
export const SKILLS = [
  { name: 'Creative Direction', level: 98, icon: 'Palette' },
  { name: 'Algorithmic Marketing', level: 96, icon: 'Zap' },
  { name: 'Full-Stack UI/UX', level: 94, icon: 'Layout' },
  { name: 'YouTube SEO', level: 99, icon: 'Youtube' },
];

export const TIMELINE = [
  { year: '2019', title: 'The Architect Rises', desc: 'Established Monvect IT, focusing on high-end graphic solutions for local startups.' },
  { year: '2021', title: 'Global Expansion', desc: 'Scaled operations to international markets, securing high-ticket clients in Europe and the US.' },
  { year: '2023', title: 'The Neural Pivot', desc: 'Integrated AI-driven marketing and 3D web experiences into the core agency offering.' },
  { year: '2024', title: 'Million-Dollar Standard', desc: 'Defining the gold standard for creative freelancers globally through cinematic digital ecosystems.' }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Palette: <Palette className="w-6 h-6" />,
  Layout: <Layout className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Youtube: <Youtube className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Diamond: <Diamond className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />
};
