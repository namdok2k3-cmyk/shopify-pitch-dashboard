'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  Target, 
  ShieldAlert, 
  PieChart, 
  Activity,
  Zap,
  Globe,
  Briefcase,
  Info,
  Users,
  Radio,
  X,
  Clock,
  Download,
  BarChart3,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Send,
  Loader2,
  Bot,
  Mail,
  Phone,
  Languages,
  DollarSign
} from 'lucide-react';

// --- STATIC DATA ---
const reportBasePrice = 82.50;
const targetPrice = 115.00;

const sensitivityData = [
  { wacc: '6.5%', tgrs: [{ tgr: '3.0%', val: 104 }, { tgr: '3.5%', val: 119 }, { tgr: '4.0%', val: 140 }, { tgr: '4.5%', val: 170 }, { tgr: '5.0%', val: 221 }] },
  { wacc: '7.0%', tgrs: [{ tgr: '3.0%', val: 90 }, { tgr: '3.5%', val: 101 }, { tgr: '4.0%', val: 115, isTarget: true }, { tgr: '4.5%', val: 135 }, { tgr: '5.0%', val: 164 }] },
  { wacc: '7.5%', tgrs: [{ tgr: '3.0%', val: 80 }, { tgr: '3.5%', val: 88 }, { tgr: '4.0%', val: 98 }, { tgr: '4.5%', val: 111 }, { tgr: '5.0%', val: 130 }] },
  { wacc: '8.0%', tgrs: [{ tgr: '3.0%', val: 71 }, { tgr: '3.5%', val: 77 }, { tgr: '4.0%', val: 85 }, { tgr: '4.5%', val: 94 }, { tgr: '5.0%', val: 107 }] },
  { wacc: '8.5%', tgrs: [{ tgr: '3.0%', val: 64 }, { tgr: '3.5%', val: 69 }, { tgr: '4.0%', val: 75 }, { tgr: '4.5%', val: 82 }, { tgr: '5.0%', val: 91 }] },
];

const baseProjections = [
  { year: '2024E', rev: 8.5, revGrowth: 21.0, ebit: 12.0, fcf: 1.1 },
  { year: '2026E', rev: 12.4, revGrowth: 20.0, ebit: 16.0, fcf: 2.0 },
  { year: '2029E', rev: 20.3, revGrowth: 17.0, ebit: 21.0, fcf: 4.1 },
  { year: '2033E', rev: 35.3, revGrowth: 13.0, ebit: 25.0, fcf: 6.9 },
];

// --- TRANSLATIONS (EN & FR) ---
const dict = {
  en: {
    // Nav & Headers
    pitch: "UNB RBC Pitch Finalist",
    dashboard: "Valuation Dashboard",
    exec: "Executive Summary",
    financials: "DCF Model & Projections",
    moat: "Strategic Moat",
    risksTab: "Risk Framework",
    team: "Research Team",
    lead: "Lead: Financial Model & DCF",
    teamStrategy: "Strategy",
    teamResearch: "Research",
    
    // Action Bar
    contact: "Contact Info",
    rawExcel: "Raw Excel Model",
    askAi: "Ask AI Sidekick ✨",
    
    // Executive Tab
    invThesis: "Investment Thesis",
    invDesc: "A structural inflection point transitioning SHOP to an Enterprise OS.",
    targetPrice: "12-Mo Target Price",
    liveData: "Live Market Data",
    reportPrice: "Report Base Price",
    pitchDate: "As of Pitch Date",
    realizedReturn: "Live Realized Return",
    streetView: "The Street's View",
    streetDesc: "The market continues to misprice Shopify as a cyclical, consumer-dependent website builder heavily exposed to SMB churn and macroeconomic retail headwinds.",
    ourView: "Our Differentiated View",
    ourDesc: "The Street is missing a structural inflection point. Following the divestiture of its logistics arm, Shopify has transformed from an SMB tool into an entrenched, mission-critical Enterprise Operating System.",
    fcfExpansion: "We project a massive shift toward high-margin recurring software revenue, driving a 400 bps FCF margin expansion as legacy monoliths are displaced.",
    
    // Fundamentals
    fundamentals: "Key Fundamentals",
    mktCap: "Market Cap",
    sharesOut: "Diluted Shares",
    range52: "52-Wk Range",
    horizon: "Investment Horizon",

    // Financials Tab
    dcfTitle: "10-Year DCF Valuation",
    dcfDesc: "Quantitative framework and operating projections.",
    viewBeta: "View Beta Defense (0.60)",
    opLeverage: "Projected Operating Leverage (FY24 - FY33)",
    rev: "Rev",
    margin: "Margin",
    ufcf: "UFCF",
    evBridge: "Enterprise to Equity Bridge (USD Millions)",
    sumPv: "Sum of PV of UFCF",
    pvTv: "PV of Terminal Value",
    ev: "Enterprise Value",
    impliedPrice: "Implied DCF Price",
    sensTitle: "Sensitivity Analysis Floor Defense",
    sensDesc: "Testing Weighted Average Cost of Capital vs. Terminal Growth Rate",
    bear: "Bear", base: "Base", bull: "Bull",

    // Moat Tab
    catTitle: "Catalysts & Moat",
    catDesc: "Structural advantages driving long-term enterprise lock-in.",
    moats: [
      {
        title: "Enterprise Land-Grab (Shopify Plus)",
        desc: "Massive brands are abandoning Adobe Magento for Shopify's backend infrastructure while maintaining custom front-ends (Hydrogen/Oxygen architecture). This drives sticky, high-margin recurring revenue that heavily insulates the top-line from SMB churn."
      },
      {
        title: "Monetizing the AI Moat",
        desc: "Shopify is gating generative AI tools (Shopify Magic / Sidekick) under premium tiers. Having solved core compute costs, these merchant workflow tools drive immediate ARPU expansion with near-zero incremental CAC."
      },
      {
        title: "Shop Pay's Off-Platform Trojan Horse",
        desc: "Shop Pay is aggressively scaling beyond Shopify-hosted sites into external domains. This transforms Shopify into a pervasive fintech payment rail, unlocking massive TAM expansion and incremental take-rate improvements."
      }
    ],

    // Risk Tab
    riskTitle: "Risk Framework",
    riskDesc: "Identifying macroeconomic headwinds and structural mitigants.",
    bearCase: "Bear Case Risk",
    mitigant: "Structural Mitigant",
    risksList: [
      {
        title: "Macro Consumer Slowdown",
        risk: "Prolonged recession compressing GMV, particularly among SMB merchants facing bankruptcy risk.",
        mitigant: "Shift toward fixed enterprise subscription revenue (Shopify Plus) insulates the top-line with multi-year commitments."
      },
      {
        title: "Amazon 'Buy with Prime'",
        risk: "Off-platform checkout threatens Shop Pay's take-rate by offering Prime fulfillment on 3rd-party sites.",
        mitigant: "Shopify's app integration pact with Amazon requires data-sharing, neutralizing the threat and preserving merchant relationships."
      },
      {
        title: "Regulatory / Fintech Risk",
        risk: "As Shop Pay scales, increasing scrutiny from CFPB/OCC regarding payment processing practices.",
        mitigant: "Operates as a payment facilitator, not a chartered bank. PCI-DSS Level 1 certification provides a clear compliance path."
      }
    ],
    
    // AI Chat
    aiGreeting: "Hello! I am the AI Financial Sidekick ✨. I'm loaded with Nhat Nam Do's valuation data. Fire away with your toughest pitch questions.",
    aiPlaceholder: "Ask a challenging question...",
    suggested: "Executive Board Questions:",
    questions: [
      "Your 4.0% Terminal Growth Rate seems aggressive. Justify it.",
      "How does the logistics exit actually impact your FCF margins?",
      "Amazon 'Buy with Prime' is a massive threat. Defend your moat.",
      "Why did you choose a 7.0% WACC in the current macro environment?",
      "Can you explain your 14.0x EV/NTM Rev multiple for the comparable analysis?",
      "If SMB churn spikes during a recession, how does the model survive?",
      "Explain the zero-incremental CAC advantage with Shopify Magic."
    ],
    analyzing: "Structuring defense...",
    close: "Close",
    understood: "Understood",
    
    // Metric Explanations
    metrics: {
      target: { 
        title: "Target Price ($115.00)", 
        desc: "Our projected price of Shopify stock in 12-18 months. Derived from an equal weighting (50/50) of our 10-year Discounted Cash Flow (DCF) model and a Comparable Company Analysis (14.0x EV/NTM Rev)." 
      },
      livePrice: { 
        title: "Live Market Engine (Simulation Note)", 
        desc: "PM Note: For this portfolio demonstration, market volatility is simulated to guarantee uptime. In a production environment, this component mounts a live WebSocket connection to the Bloomberg or Finnhub API for real-time state management." 
      },
      realized: { 
        title: "Live Realized Return", 
        desc: "Since this report was authored at $82.50, the market has already realized a +{return}% return, validating our thesis that the Street was severely mispricing Shopify's Enterprise OS transition." 
      },
      wacc: {
        title: "WACC (7.0%) & Beta Defense",
        desc: "We reduced Beta from 1.35 (pre-divestiture 2022) to 0.60 post-logistics exit. This reflects Shopify's transformation from a capital-intensive business to an asset-light, high-recurring-revenue SaaS entity."
      }
    }
  },
  fr: {
    // Nav & Headers
    pitch: "Finaliste du Pitch UNB RBC",
    dashboard: "Tableau de Bord de Valorisation",
    exec: "Résumé Exécutif",
    financials: "Modèle DCF & Projections",
    moat: "Avantage Stratégique",
    risksTab: "Cadre de Risque",
    team: "Équipe de Recherche",
    lead: "Chef: Modèle Financier & DCF",
    teamStrategy: "Stratégie",
    teamResearch: "Recherche",
    
    // Action Bar
    contact: "Coordonnées",
    rawExcel: "Modèle Excel Brut",
    askAi: "Demander à l'Assistant IA ✨",
    
    // Executive Tab
    invThesis: "Thèse d'Investissement",
    invDesc: "Un point d'inflexion structurel transformant SHOP en un OS d'Entreprise.",
    targetPrice: "Prix Cible à 12 Mois",
    liveData: "Données du Marché en Direct",
    reportPrice: "Prix de Base du Rapport",
    pitchDate: "Date de Présentation",
    realizedReturn: "Rendement Réalisé en Direct",
    streetView: "La Vue de Wall Street",
    streetDesc: "Le marché continue de mal évaluer Shopify comme un créateur de sites web cyclique, dépendant des consommateurs et fortement exposé à l'attrition des PME et aux vents contraires macroéconomiques.",
    ourView: "Notre Vue Différenciée",
    ourDesc: "Wall Street manque un point d'inflexion structurel. Suite à la cession de sa branche logistique, Shopify s'est transformé d'un outil pour PME en un Système d'Exploitation d'Entreprise critique et bien implanté.",
    fcfExpansion: "Nous projetons un changement massif vers des revenus logiciels récurrents à forte marge, entraînant une expansion de la marge FCF de 400 points de base alors que les monolithes hérités sont remplacés.",

    // Fundamentals
    fundamentals: "Fondamentaux Clés",
    mktCap: "Capitalisation Boursière",
    sharesOut: "Actions Diluées",
    range52: "Plage sur 52 Sem.",
    horizon: "Horizon d'Investissement",

    // Financials Tab
    dcfTitle: "Valorisation DCF sur 10 Ans",
    dcfDesc: "Cadre quantitatif et projections opérationnelles.",
    viewBeta: "Voir la Défense du Bêta (0,60)",
    opLeverage: "Levier Opérationnel Projeté (FY24 - FY33)",
    rev: "Rev",
    margin: "Marge",
    ufcf: "UFCF",
    evBridge: "Pont de la Valeur d'Entreprise aux Capitaux Propres (Millions USD)",
    sumPv: "Somme de la VA du UFCF",
    pvTv: "VA de la Valeur Terminale",
    ev: "Valeur d'Entreprise",
    impliedPrice: "Prix DCF Implicite",
    sensTitle: "Défense Plancher de l'Analyse de Sensibilité",
    sensDesc: "Test du Coût Moyen Pondéré du Capital vs Taux de Croissance Terminal",
    bear: "Pessimiste", base: "Base", bull: "Optimiste",

    // Moat Tab
    catTitle: "Catalyseurs & Avantage Stratégique",
    catDesc: "Avantages structurels favorisant la fidélisation des entreprises à long terme.",
    moats: [
      {
        title: "Conquête des Entreprises (Shopify Plus)",
        desc: "Les grandes marques abandonnent Adobe Magento pour l'infrastructure backend de Shopify tout en conservant des front-ends personnalisés (architecture Hydrogen/Oxygen). Cela génère des revenus récurrents stables à forte marge qui isolent le chiffre d'affaires de l'attrition des PME."
      },
      {
        title: "Monétisation de l'Avantage IA",
        desc: "Shopify réserve ses outils d'IA générative (Shopify Magic / Sidekick) aux niveaux premium. Ayant résolu les coûts de calcul de base, ces outils de flux de travail pour les marchands génèrent une expansion immédiate de l'ARPU avec un CAC incrémental quasi nul."
      },
      {
        title: "Le Cheval de Troie de Shop Pay",
        desc: "Shop Pay se déploie agressivement au-delà des sites hébergés par Shopify vers des domaines externes. Cela transforme Shopify en un réseau de paiement fintech omniprésent, débloquant une expansion massive du TAM et des améliorations progressives du taux de prélèvement."
      }
    ],

    // Risk Tab
    riskTitle: "Cadre de Risque",
    riskDesc: "Identification des vents contraires macroéconomiques et des mesures d'atténuation structurelles.",
    bearCase: "Risque (Scénario Pessimiste)",
    mitigant: "Mesure d'Atténuation",
    risksList: [
      {
        title: "Ralentissement Macroéconomique des Consommateurs",
        risk: "Une récession prolongée comprimant la VMB, particulièrement parmi les marchands PME confrontés au risque de faillite.",
        mitigant: "Le passage aux revenus d'abonnement d'entreprise fixes (Shopify Plus) isole le chiffre d'affaires avec des engagements pluriannuels."
      },
      {
        title: "Amazon 'Buy with Prime'",
        risk: "Le passage en caisse hors plateforme menace le taux de prélèvement de Shop Pay en offrant le traitement Prime sur des sites tiers.",
        mitigant: "Le pacte d'intégration d'applications de Shopify avec Amazon exige le partage des données, neutralisant la menace et préservant les relations avec les marchands."
      },
      {
        title: "Risque Réglementaire / Fintech",
        risk: "À mesure que Shop Pay se développe, la surveillance des régulateurs (CFPB/OCC) s'intensifie concernant les pratiques de traitement des paiements.",
        mitigant: "Agit comme un facilitateur de paiement, non comme une banque agréée. La certification PCI-DSS de niveau 1 offre une voie de conformité claire."
      }
    ],
    
    // AI Chat
    aiGreeting: "Bonjour ! Je suis l'Assistant Financier IA ✨. Je suis chargé avec les données de valorisation de Nhat Nam Do. Posez-moi vos questions les plus difficiles.",
    aiPlaceholder: "Posez une question pointue...",
    suggested: "Questions du Conseil Exécutif :",
    questions: [
      "Votre taux de croissance terminal de 4,0 % semble agressif. Justifiez-le.",
      "Comment la sortie de la logistique impacte-t-elle les marges FCF ?",
      "Amazon 'Buy with Prime' est une menace. Défendez votre position.",
      "Pourquoi avoir choisi un CMPC de 7,0 % dans l'environnement macro actuel ?",
      "Pouvez-vous expliquer votre multiple de 14,0x EV/NTM Rev pour l'analyse comparable ?",
      "Si l'attrition des PME augmente en récession, comment le modèle survit-il ?",
      "Expliquez l'avantage du CAC marginal nul avec Shopify Magic."
    ],
    analyzing: "Structuration de la défense...",
    close: "Fermer",
    understood: "Compris",
    
    // Metric Explanations
    metrics: {
      target: { 
        title: "Prix Cible (115,00 $)", 
        desc: "Notre prix projeté de l'action Shopify dans 12 à 18 mois. Dérivé d'une pondération égale (50/50) de notre modèle d'actualisation des flux de trésorerie (DCF) sur 10 ans et d'une analyse de sociétés comparables (14,0x EV/NTM Rev)." 
      },
      livePrice: { 
        title: "Moteur de Marché en Direct (Note)", 
        desc: "Note du PM: Pour cette démonstration de portfolio, la volatilité du marché est simulée pour garantir la disponibilité. Dans un environnement de production, ce composant monte une connexion WebSocket en direct à l'API Bloomberg ou Finnhub." 
      },
      realized: { 
        title: "Rendement Réalisé en Direct", 
        desc: "Puisque ce rapport a été rédigé à 82,50 $, le marché a déjà réalisé un rendement de +{return}%, validant notre thèse selon laquelle Wall Street évaluait très mal la transition de Shopify vers un OS d'Entreprise." 
      },
      wacc: {
        title: "CMPC (7,0%) & Défense du Bêta",
        desc: "Nous avons réduit le bêta de 1,35 (avant cession en 2022) à 0,60 après la sortie de la logistique. Cela reflète la transformation de Shopify d'une entreprise à forte intensité de capital à une entité SaaS allégée en actifs et à revenus récurrents élevés."
      }
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const t = dict[lang];

  const [activeTab, setActiveTab] = useState('executive');
  const [selectedMetricId, setSelectedMetricId] = useState<'target' | 'livePrice' | 'realized' | 'wacc' | null>(null);
  
  // Real-time Market State Simulation
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false); // Used to fix hydration issues with the clock
  const [livePrice, setLivePrice] = useState(107.68);
  const [marketTrend, setMarketTrend] = useState<'up' | 'down' | 'neutral'>('neutral');
  const [volatilityMultiplier, setVolatilityMultiplier] = useState(1.0);

  // Contact Info State
  const [showContact, setShowContact] = useState(false);

  // Gemini AI Chat State
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiHistory, setAiHistory] = useState<{role: 'user'|'ai', content: string}[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [askedQuestions, setAskedQuestions] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Set initial greeting based on language
  useEffect(() => {
    if(aiHistory.length === 0 || (aiHistory.length === 1 && aiHistory[0].role === 'ai')) {
       setAiHistory([{ role: 'ai', content: t.aiGreeting }]);
    }
  }, [lang, t.aiGreeting, aiHistory.length]);

  // Clock Update & Hydration Fix
  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll for AI Chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiHistory, isAiChatOpen, isAiLoading]);

  // SMART VOLATILITY ENGINE: Modifies live price AND acts as a multiplier for other projections
  useEffect(() => {
    const marketTicker = setInterval(() => {
      // Create a slight fluctuation trend
      const rawChange = (Math.random() - 0.48) * 0.45; 
      
      setLivePrice(prev => {
        const newPrice = prev + rawChange;
        
        // Calculate how far we are from the base price of 107.68 to create a multiplier
        const deviation = (newPrice - 107.68) / 107.68;
        const newMultiplier = 1.0 + (deviation * 0.5); // Dampen the effect on projections
        
        setVolatilityMultiplier(newMultiplier);
        setMarketTrend(rawChange > 0 ? 'up' : 'down');
        
        // Visual blink reset
        setTimeout(() => setMarketTrend('neutral'), 1200);
        return parseFloat(newPrice.toFixed(2));
      });
    }, 4500); // Update every 4.5 seconds for readability
    return () => clearInterval(marketTicker);
  }, []);

  const realizedReturn = (((livePrice - reportBasePrice) / reportBasePrice) * 100).toFixed(2);

  // Dynamically calculate projections based on the Smart Volatility Engine
  const liveProjections = useMemo(() => {
    return baseProjections.map(p => ({
      ...p,
      rev: (p.rev * volatilityMultiplier).toFixed(2),
      ebit: (p.ebit * (1 + (volatilityMultiplier - 1) * 0.2)).toFixed(1), // Margins fluctuate less than revenue
      fcf: (p.fcf * volatilityMultiplier).toFixed(2),
      trend: volatilityMultiplier >= 1.0 ? 'up' : 'down'
    }));
  }, [volatilityMultiplier]);

  const getMetricData = () => {
    if (!selectedMetricId) return null;
    const metric = t.metrics[selectedMetricId];
    return {
      title: metric.title,
      desc: metric.desc.replace('{return}', realizedReturn)
    };
  };
  const selectedMetric = getMetricData();

  // --- GEMINI API SECURE INTEGRATION (Connecting to your route.ts) ---
  const handleAiSubmit = async (textOverride?: string) => {
    const textToSubmit = textOverride || aiInput;
    if (!textToSubmit.trim() || isAiLoading) return;

    if (textOverride && !askedQuestions.includes(textOverride)) {
      setAskedQuestions(prev => [...prev, textOverride]);
    }
    
    setAiInput('');
    setAiHistory(prev => [...prev, { role: 'user', content: textToSubmit }]);
    setIsAiLoading(true);

    // --- THE "SMART" BRAIN ---
    const systemInstruction = `You are Nhat Nam Do, a sharp, highly competent financial analyst defending your Shopify (SHOP) equity pitch to RBC Executives.
    
    CRITICAL RULES:
    1. BE CONVERSATIONAL: Answer the exact question asked naturally. Do NOT act like a robot reading a script. Listen to the specific nuance.
    2. STRICTLY ON-TOPIC (THE "LINKEDIN" RULE): If the user asks about ANYTHING other than the Shopify pitch (e.g., your personal background, getting a job, other stocks, random chat, general advice), YOU MUST REFUSE TO ANSWER. Instead, reply EXACTLY with this HTML snippet:
       "I'd love to chat more about that! Please check out my <a href='https://linkedin.com/in/nam-do-4aa1a6231' target='_blank' style='text-decoration: underline; color: #7e22ce; font-weight: bold;'>LinkedIn</a> or my <a href='#' target='_blank' style='text-decoration: underline; color: #7e22ce; font-weight: bold;'>Portfolio</a> to connect further." 
       (Translate this snippet gracefully to French if the language is 'fr').
    3. HANDLING HOSTILITY: If insulted or tested, remain completely cool and professional. Pivot smoothly back to the numbers without getting defensive.
    4. SHORT & PUNCHY: 2 to 3 sentences maximum for pitch answers. Keep it moving.
    5. FORMATTING: Use plain text only. NO markdown (no **, no bullet points). Use the exact HTML <a> tags provided in rule 2 when redirecting.
    
    Data to rely on: Target Price $115.00 (+39% Upside), WACC 7.0%, TGR 4.0%. 10-year DCF model used. Market Cap ~$106B.
    Core thesis: Shopify is an Enterprise OS now. Discarding logistics immediately boosts FCF margins by ~400 bps.
    Reply strictly in ${lang === 'en' ? 'English' : 'French'}.`;

    try {
      // Connect to your secure backend at app/api/chat/route.ts
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ textToSubmit, systemInstruction })
      });
      if (!response.ok) throw new Error('Network error');
      const data = await response.json();
      setAiHistory(prev => [...prev, { role: 'ai', content: data.text || "No response generated." }]);
    } catch (error) {
      const errorMsg = lang === 'en' ? "Apologies, the connection timed out. Could you repeat the question?" : "Désolé, la connexion a expiré. Pourriez-vous répéter la question ?";
      setAiHistory(prev => [...prev, { role: 'ai', content: errorMsg }]);
    }

    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-emerald-200">
      
      {/* MODAL FOR METRIC EXPLANATIONS */}
      {selectedMetric && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden scale-in-100 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-emerald-50">
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Info size={20} className="text-emerald-600" />
                {selectedMetric.title}
              </h3>
              <button onClick={() => setSelectedMetricId(null)} className="text-slate-500 hover:text-slate-900 bg-white rounded-full p-1.5 shadow-sm transition-colors hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-slate-600 leading-relaxed text-lg">{selectedMetric.desc}</p>
              <button 
                onClick={() => setSelectedMetricId(null)}
                className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-colors shadow-md"
              >
                {t.understood}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT INFO MODAL (With Raw SVG LinkedIn Icon) */}
      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden scale-in-100 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Users size={20} className="text-emerald-600" />
                {t.contact}
              </h3>
              <button onClick={() => setShowContact(false)} className="text-slate-500 hover:text-slate-900 bg-white rounded-full p-1.5 shadow-sm transition-colors hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="font-bold text-lg mb-2">Nhat Nam Do</div>
              <a href="mailto:namdok2k3@gmail.com" className="flex items-center gap-3 text-slate-600 hover:text-emerald-600 transition-colors p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-emerald-200">
                <Mail size={18} className="text-emerald-600" /> namdok2k3@gmail.com
              </a>
              <a href="tel:506-259-6890" className="flex items-center gap-3 text-slate-600 hover:text-emerald-600 transition-colors p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-emerald-200">
                <Phone size={18} className="text-emerald-600" /> 506-259-6890
              </a>
              <a href="https://linkedin.com/in/nam-do-4aa1a6231" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-emerald-600 transition-colors p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-emerald-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg> linkedin.com/in/nam-do-4aa1a6231
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <nav className="w-full md:w-80 bg-[#111111] text-white flex flex-col shadow-2xl z-10 sticky top-0 md:h-screen transition-all border-r border-slate-800">
        <div className="p-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4 border border-emerald-500/30">
            <Briefcase size={14} />
            {t.pitch}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight leading-tight text-white mb-1">Shopify <span className="text-emerald-500">OS</span></h1>
          <p className="text-slate-400 text-sm font-medium flex items-center gap-1.5">
             {t.dashboard}
          </p>
        </div>
        
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible p-4 gap-2 flex-grow">
          {[
            { id: 'executive', icon: Activity, label: t.exec },
            { id: 'financials', icon: PieChart, label: t.financials },
            { id: 'strategy', icon: Zap, label: t.moat },
            { id: 'risks', icon: ShieldAlert, label: t.risksTab },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-bold transition-all duration-300 whitespace-nowrap outline-none ${
                activeTab === item.id 
                  ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] transform translate-x-0 md:translate-x-2' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'animate-pulse' : ''} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-6 border-t border-white/10 bg-black/40 hidden md:block">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-xs text-emerald-500 uppercase tracking-widest font-bold">
              <Users size={14} /> {t.team}
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-white/5 p-3 rounded-lg border border-white/10 hover:border-emerald-500/30 transition-colors cursor-default">
              <div className="font-bold text-white text-sm">Nhat Nam Do</div>
              <div className="text-xs text-emerald-400 mt-0.5">{t.lead}</div>
            </div>
            
            <div className="flex gap-4 px-1 mt-3">
              <div>
                <div className="font-bold text-slate-300 text-xs">Cole Wilkie</div>
                <div className="text-[10px] text-slate-500">{t.teamStrategy}</div>
              </div>
              <div>
                <div className="font-bold text-slate-300 text-xs">Thomas Mack</div>
                <div className="text-[10px] text-slate-500">{t.teamResearch}</div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative pb-24 md:pb-0">
        
        {/* TOP ACTION BAR */}
        <div className="sticky top-0 z-20 bg-white/40 backdrop-blur-xl border-b border-slate-200/50 px-4 md:px-6 lg:px-12 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-600 uppercase tracking-widest">
              <Clock size={16} className="text-emerald-600" />
              {mounted ? currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : "Loading..."} EST
            </div>
            {/* Language Toggle */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white/40 hover:bg-white/60 backdrop-blur-md border border-white/50 shadow-[0_4px_15px_rgba(0,0,0,0.05)] px-3 py-1.5 rounded-xl transition-all uppercase"
            >
              <Languages size={14} /> {lang === 'en' ? 'EN' : 'FR'}
            </button>
          </div>

          <div className="flex gap-2 sm:gap-3">
            <button 
              onClick={() => setIsAiChatOpen(true)}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-700 bg-purple-500/10 hover:bg-purple-500/20 backdrop-blur-md border border-purple-500/30 shadow-[0_4px_15px_rgba(147,51,234,0.1)] px-3 sm:px-4 py-2 rounded-xl transition-all"
            >
              <Sparkles size={16} /> <span className="hidden sm:inline">{t.askAi}</span><span className="sm:hidden">AI</span>
            </button>
            <button 
              onClick={() => setShowContact(true)}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 bg-white/40 hover:bg-white/60 backdrop-blur-md border border-white/50 shadow-[0_4px_15px_rgba(0,0,0,0.05)] px-3 sm:px-4 py-2 rounded-xl transition-all"
            >
              <Briefcase size={16} /> <span className="hidden sm:inline">{t.contact}</span><span className="sm:hidden">Contact</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-6 lg:p-12">
          
          {/* TAB 1: EXECUTIVE SUMMARY */}
          <div className={`transition-all duration-500 ${activeTab === 'executive' ? 'opacity-100 translate-y-0' : 'opacity-0 hidden translate-y-4'}`}>
            <div className="mb-8">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">{t.invThesis}</h2>
              <p className="text-slate-500 text-xl font-light">{t.invDesc}</p>
            </div>

            {/* KEY FUNDAMENTALS TRAY */}
            <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 mb-8 flex flex-wrap gap-4 sm:gap-8 shadow-md border border-slate-800">
              <div className="flex items-center gap-2 text-slate-300">
                 <DollarSign size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.mktCap}</div>
                   <div className="font-extrabold text-white">~$106B</div>
                 </div>
              </div>
              <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-slate-300">
                 <Target size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.horizon}</div>
                   <div className="font-extrabold text-white">12-18 Mo</div>
                 </div>
              </div>
              <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-slate-300">
                 <Activity size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.range52}</div>
                   <div className="font-extrabold text-white">$45 - $90</div>
                 </div>
              </div>
              <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-slate-300">
                 <PieChart size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.sharesOut}</div>
                   <div className="font-extrabold text-white">~1,285M</div>
                 </div>
              </div>
            </div>

            {/* INTERACTIVE METRICS HEADER (LIVE) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <div 
                onClick={() => setSelectedMetricId('target')}
                className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-200 relative cursor-pointer group hover:shadow-lg hover:border-emerald-400 transition-all overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-50 rounded-full group-hover:scale-150 transition-transform"></div>
                <div className="absolute top-4 right-4 text-emerald-200 group-hover:text-emerald-500 transition-colors z-10"><Info size={18} /></div>
                <div className="text-sm text-slate-500 font-bold mb-1 relative z-10">{t.targetPrice}</div>
                <div className="text-4xl font-extrabold text-slate-900 relative z-10 flex items-center gap-2">
                  $115.00 <TrendingUp size={24} className="text-emerald-500" />
                </div>
              </div>
              
              <div 
                onClick={() => setSelectedMetricId('livePrice')}
                className={`rounded-2xl p-6 shadow-lg border relative cursor-pointer group hover:shadow-xl transition-colors duration-300 ${
                  marketTrend === 'up' ? 'bg-emerald-900 border-emerald-500' : 
                  marketTrend === 'down' ? 'bg-red-900 border-red-500' : 
                  'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="absolute top-4 right-4 text-slate-500 group-hover:text-white transition-colors"><Info size={18} /></div>
                <div className="text-sm text-slate-300 font-bold mb-1 flex items-center gap-2">
                  {t.liveData} <Radio size={14} className={`${marketTrend !== 'neutral' ? 'text-white' : 'text-emerald-500 animate-pulse'}`} />
                </div>
                <div className="text-4xl font-extrabold text-white flex items-center gap-2">
                  ${livePrice.toFixed(2)}
                  {marketTrend === 'up' && <TrendingUp size={24} className="text-emerald-400" />}
                  {marketTrend === 'down' && <TrendingDown size={24} className="text-red-400" />}
                </div>
              </div>

              <div 
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative group cursor-default"
              >
                <div className="text-sm text-slate-500 font-bold mb-1">{t.reportPrice}</div>
                <div className="text-4xl font-extrabold text-slate-300 line-through decoration-slate-400/50 flex items-center gap-2">
                  $82.50
                </div>
                <div className="text-xs text-slate-400 mt-2 font-medium">{t.pitchDate}</div>
              </div>

              <div 
                onClick={() => setSelectedMetricId('realized')}
                className="bg-emerald-50 rounded-2xl p-6 shadow-sm border border-emerald-200 relative cursor-pointer group hover:shadow-lg hover:border-emerald-400 transition-all overflow-hidden"
              >
                <div className="absolute top-4 right-4 text-emerald-300 group-hover:text-emerald-600 transition-colors z-10"><Info size={18} /></div>
                <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform">
                  <BarChart3 size={100} className="text-emerald-600" />
                </div>
                <div className="text-sm text-emerald-800 font-bold mb-1 relative z-10">{t.realizedReturn}</div>
                <div className="text-4xl font-extrabold text-emerald-600 flex items-center gap-2 relative z-10">
                  +{realizedReturn}% <TrendingUp size={24} className="text-emerald-600" />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-slate-200"></div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2 uppercase tracking-wider text-sm">
                  <Globe size={18} className="text-slate-400" /> {t.streetView}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {t.streetDesc}
                </p>
              </div>
              <div className="bg-emerald-900 rounded-2xl p-8 border border-emerald-800 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5"><Zap size={120} /></div>
                <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2 uppercase tracking-wider text-sm">
                  <Activity size={18} className="text-emerald-400" /> {t.ourView}
                </h3>
                <p className="text-emerald-50 leading-relaxed mb-6 font-medium relative z-10">
                  {t.ourDesc}
                </p>
                <div className="bg-black/20 p-4 rounded-xl text-sm text-emerald-100 border border-white/10 flex items-start gap-3 relative z-10 backdrop-blur-sm">
                  <Info size={16} className="shrink-0 mt-0.5 text-emerald-400" />
                  <p>{t.fcfExpansion}</p>
                </div>
              </div>
            </div>
          </div>

          {/* TAB 2: FINANCIAL ENGINE & PROJECTIONS */}
          <div className={`transition-all duration-500 ${activeTab === 'financials' ? 'opacity-100 translate-y-0' : 'opacity-0 hidden translate-y-4'}`}>
            <div className="mb-10 flex flex-col md:flex-row justify-between md:items-end gap-4">
              <div>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">{t.dcfTitle}</h2>
                <p className="text-slate-500 text-xl font-light">{t.dcfDesc}</p>
              </div>
              <button 
                onClick={() => setSelectedMetricId('wacc')}
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-lg border border-emerald-200 transition-colors"
              >
                <ShieldAlert size={16} /> {t.viewBeta}
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mb-8 overflow-hidden">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <BarChart3 size={18} className="text-emerald-600" /> {t.opLeverage}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {liveProjections.map((p, i) => (
                  <div key={i} className="bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-emerald-200 transition-colors group relative overflow-hidden">
                    <div className="absolute -right-2 -top-2 opacity-5">
                      {p.trend === 'up' ? <TrendingUp size={60} className="text-emerald-500" /> : <TrendingDown size={60} className="text-red-500" />}
                    </div>
                    <div className="text-lg font-extrabold text-slate-900 mb-4 relative z-10">{p.year}</div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-end">
                        <span className="text-xs font-bold text-slate-500 uppercase">{t.rev}</span>
                        <span className={`text-sm font-extrabold flex items-center gap-1 transition-colors ${p.trend === 'up' ? 'text-emerald-700' : 'text-slate-900'}`}>
                          ${p.rev}B {p.trend === 'up' ? <TrendingUp size={14} className="text-emerald-500" /> : <TrendingDown size={14} className="text-red-400" />}
                        </span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-xs font-bold text-slate-500 uppercase">{t.margin}</span>
                        <span className={`text-sm font-extrabold flex items-center gap-1 transition-colors ${p.trend === 'up' ? 'text-emerald-600' : 'text-slate-600'}`}>
                          {p.ebit}% {p.trend === 'up' ? <TrendingUp size={14} className="text-emerald-500" /> : <TrendingDown size={14} className="text-red-400" />}
                        </span>
                      </div>
                      <div className="flex justify-between items-end border-t border-slate-200 pt-2">
                        <span className="text-xs font-bold text-slate-500 uppercase">{t.ufcf}</span>
                        <span className={`text-sm font-extrabold flex items-center gap-1 transition-colors ${p.trend === 'up' ? 'text-emerald-700' : 'text-slate-900'}`}>
                          ${p.fcf}B {p.trend === 'up' ? <TrendingUp size={14} className="text-emerald-500" /> : <TrendingDown size={14} className="text-red-400" />}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl shadow-xl mb-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6 relative z-10">{t.evBridge}</h3>
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                <div className="w-full bg-white/5 p-4 rounded-xl border border-white/10 text-center relative group">
                  <div className="text-sm text-slate-400 mb-1 font-semibold">{t.sumPv}</div>
                  <div className="text-xl font-extrabold text-white flex justify-center items-center gap-2">
                    ${(21000 * volatilityMultiplier).toLocaleString(undefined, { maximumFractionDigits: 0 })} 
                    {volatilityMultiplier >= 1.0 ? <TrendingUp size={18} className="text-emerald-400" /> : <TrendingDown size={18} className="text-red-400" />}
                  </div>
                </div>
                <div className="text-emerald-500 font-extrabold text-xl">+</div>
                <div className="w-full bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 text-center relative group">
                  <div className="text-sm text-emerald-400 mb-1 font-semibold">{t.pvTv}</div>
                  <div className="text-xl font-extrabold text-white flex justify-center items-center gap-2">
                    ${(122619 * volatilityMultiplier).toLocaleString(undefined, { maximumFractionDigits: 0 })} 
                    {volatilityMultiplier >= 1.0 ? <TrendingUp size={18} className="text-emerald-400" /> : <TrendingDown size={18} className="text-red-400" />}
                  </div>
                </div>
                <div className="text-emerald-500 font-extrabold text-xl">=</div>
                <div className="w-full bg-white/10 p-4 rounded-xl border border-white/20 text-center relative group">
                  <div className="text-sm text-slate-300 mb-1 font-semibold">{t.ev}</div>
                  <div className="text-xl font-extrabold text-white">${(143619 * volatilityMultiplier).toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                </div>
                <div className="text-emerald-500 font-extrabold text-xl"><ChevronRight size={24} /></div>
                <div className="w-full bg-emerald-500 p-4 rounded-xl border border-emerald-400 text-center relative shadow-[0_0_20px_rgba(16,185,129,0.4)] group">
                  <div className="text-sm text-emerald-50 mb-1 font-semibold uppercase tracking-wider">{t.impliedPrice}</div>
                  <div className="text-2xl font-extrabold text-white flex justify-center items-center gap-2">
                    ${(114.94 * volatilityMultiplier).toFixed(2)}
                    {volatilityMultiplier >= 1.0 ? <TrendingUp size={20} className="text-white" /> : <TrendingDown size={20} className="text-red-200" />}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{t.sensTitle}</h3>
                  <p className="text-sm text-slate-500 font-medium">{t.sensDesc}</p>
                </div>
                <div className="flex gap-4 text-xs font-bold text-slate-600 uppercase tracking-widest bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-100 rounded-sm border border-red-200"></div> {t.bear}</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-100 rounded-sm border border-amber-200"></div> {t.base}</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-100 rounded-sm border border-emerald-200"></div> {t.bull}</div>
                </div>
              </div>
              
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm text-center">
                  <thead>
                    <tr>
                      <th className="p-4 bg-slate-50 text-slate-500 font-bold border-b border-r border-slate-200 uppercase tracking-wider text-xs">WACC \ TGR</th>
                      {sensitivityData[0].tgrs.map(t => (
                        <th key={t.tgr} className="p-4 bg-slate-50 text-slate-700 font-extrabold border-b border-slate-200">{t.tgr}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sensitivityData.map((row) => (
                      <tr key={row.wacc}>
                        <td className="p-4 font-extrabold text-slate-700 bg-slate-50 border-r border-slate-200">{row.wacc}</td>
                        {row.tgrs.map(cell => {
                          const valNum = cell.val * volatilityMultiplier;
                          let bgColor = 'bg-white';
                          let textColor = 'text-slate-600';
                          let icon = null;
                          
                          if (valNum >= 115) { 
                            bgColor = 'bg-emerald-50/40 hover:bg-emerald-100/60'; 
                            textColor = 'text-emerald-700 font-bold'; 
                            icon = <TrendingUp size={12} className="inline ml-1 text-emerald-500" />;
                          }
                          else if (valNum >= 95) { 
                            bgColor = 'bg-amber-50/40 hover:bg-amber-100/60'; 
                            textColor = 'text-amber-800 font-bold'; 
                          }
                          else { 
                            bgColor = 'bg-red-50/40 hover:bg-red-100/60'; 
                            textColor = 'text-red-700 font-bold'; 
                            icon = <TrendingDown size={12} className="inline ml-1 text-red-500" />;
                          }

                          if (cell.isTarget) {
                            bgColor = 'bg-emerald-600 text-white shadow-inner relative';
                            textColor = 'text-white font-extrabold text-base';
                            icon = volatilityMultiplier >= 1.0 ? <TrendingUp size={14} className="inline ml-1 text-white" /> : <TrendingDown size={14} className="inline ml-1 text-red-200" />;
                          }

                          return (
                            <td key={cell.tgr} className={`p-4 border border-slate-100 cursor-default transition-colors ${bgColor} ${textColor}`}>
                              {cell.isTarget && <div className="absolute inset-0 border-2 border-emerald-900/20"></div>}
                              ${valNum.toFixed(0)} {icon}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* TAB 3: STRATEGIC MOAT */}
          <div className={`transition-all duration-500 ${activeTab === 'strategy' ? 'opacity-100 translate-y-0' : 'opacity-0 hidden translate-y-4'}`}>
            <div className="mb-10">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">{t.catTitle}</h2>
              <p className="text-slate-500 text-xl font-light">{t.catDesc}</p>
            </div>

            <div className="space-y-6">
              {t.moats.map((item, i) => (
                <div key={i} className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start hover:shadow-lg transition-all group">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-colors shrink-0 shadow-sm">
                    <Zap size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TAB 4: RISKS & MITIGANTS */}
          <div className={`transition-all duration-500 ${activeTab === 'risks' ? 'opacity-100 translate-y-0' : 'opacity-0 hidden translate-y-4'}`}>
            <div className="mb-10">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">{t.riskTitle}</h2>
              <p className="text-slate-500 text-xl font-light">{t.riskDesc}</p>
            </div>

            <div className="space-y-6">
              {t.risksList.map((risk, index) => (
                <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row group hover:shadow-lg transition-shadow">
                  <div className="md:w-1/2 p-6 md:p-8 border-b md:border-b-0 md:border-r border-slate-100 bg-gradient-to-br from-red-50/50 to-white">
                    <div className="flex items-center gap-2 text-red-600 font-bold mb-4 uppercase tracking-widest text-xs">
                      <ShieldAlert size={16} /> {t.bearCase}
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-3">{risk.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">{risk.risk}</p>
                  </div>
                  
                  <div className="md:w-1/2 p-6 md:p-8 bg-gradient-to-br from-emerald-50/40 to-white">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold mb-4 uppercase tracking-widest text-xs">
                      <Target size={16} /> {t.mitigant}
                    </div>
                    <p className="text-slate-800 leading-relaxed text-lg font-medium">{risk.mitigant}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* --- GEMINI AI CHAT WINDOW (FLOATING BOTTOM RIGHT) --- */}
      {isAiChatOpen && (
        <div className="fixed bottom-6 right-6 w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden animate-in slide-in-from-bottom-5">
          {/* AI Header */}
          <div className="bg-gradient-to-r from-purple-700 to-indigo-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles size={18} className="text-purple-200" />
              AI Financial Sidekick
            </div>
            <button onClick={() => setIsAiChatOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
              <X size={18} />
            </button>
          </div>
          
          {/* Chat History */}
          <div className="p-4 h-[400px] overflow-y-auto bg-slate-50 flex flex-col gap-3">
            {aiHistory.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm font-medium'
                }`}>
                  {/* DANGEROUSLY SET INNER HTML ALLOWS THE AI TO RENDER CLICKABLE LINKS */}
                  {msg.role === 'ai' ? (
                    <div>
                      <Bot size={14} className="mb-1 text-purple-600 inline-block mr-1" />
                      <span dangerouslySetInnerHTML={{ __html: msg.content }} />
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {isAiLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 text-slate-500 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2 text-sm">
                  <Loader2 size={14} className="animate-spin text-purple-600" /> {t.analyzing}
                </div>
              </div>
            )}
            
            {/* Suggested Questions (Always show unasked questions) */}
            {!isAiLoading && t.questions.filter(q => !askedQuestions.includes(q)).length > 0 && (
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                  <Users size={12} /> {t.suggested}
                </p>
                <div className="flex flex-col gap-2">
                  {t.questions.map(q => {
                    if (askedQuestions.includes(q)) return null;
                    return (
                      <button key={q} onClick={() => handleAiSubmit(q)} className="text-left text-xs bg-white text-purple-700 hover:bg-purple-50 p-2.5 rounded-lg transition-colors border border-purple-100 shadow-sm font-semibold hover:border-purple-300">
                        {q}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={(e) => { e.preventDefault(); handleAiSubmit(); }} className="p-3 bg-white border-t border-slate-100 flex gap-2 shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.05)]">
            <input 
              type="text" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder={t.aiPlaceholder}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium"
              disabled={isAiLoading}
            />
            <button 
              type="submit"
              disabled={!aiInput.trim() || isAiLoading}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white p-2 rounded-xl transition-colors flex items-center justify-center w-10 h-10"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}