'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  TrendingUp, TrendingDown, Target, ShieldAlert, PieChart, Activity, Zap, Globe,
  Briefcase, Info, Users, Radio, X, Clock, BarChart3, ChevronRight, Sparkles,
  Send, Loader2, Bot, Mail, Phone, Languages, DollarSign, Terminal, Lock,
  Network, Leaf, Heart, Percent, Building2
} from 'lucide-react';
import {
  ComposedChart, Bar, Line, Area, AreaChart, BarChart, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie,
  Cell, ReferenceLine, Legend
} from 'recharts';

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

const fullModel = [
  { year: '2023A', revenue: 7060, revGrowth: 26.0, ebitMargin: 11.0, ufcf: null as number | null, pvUfcf: null as number | null },
  { year: '2024E', revenue: 8543, revGrowth: 21.0, ebitMargin: 12.0, ufcf: 802, pvUfcf: 750 },
  { year: '2025E', revenue: 10337, revGrowth: 21.0, ebitMargin: 14.0, ufcf: 1134, pvUfcf: 990 },
  { year: '2026E', revenue: 12404, revGrowth: 20.0, ebitMargin: 16.0, ufcf: 1555, pvUfcf: 1269 },
  { year: '2027E', revenue: 14761, revGrowth: 19.0, ebitMargin: 18.0, ufcf: 2085, pvUfcf: 1591 },
  { year: '2028E', revenue: 17418, revGrowth: 18.0, ebitMargin: 20.0, ufcf: 2736, pvUfcf: 1951 },
  { year: '2029E', revenue: 20379, revGrowth: 17.0, ebitMargin: 21.0, ufcf: 3361, pvUfcf: 2240 },
  { year: '2030E', revenue: 23844, revGrowth: 17.0, ebitMargin: 22.0, ufcf: 4121, pvUfcf: 2566 },
  { year: '2031E', revenue: 27421, revGrowth: 15.0, ebitMargin: 23.0, ufcf: 4968, pvUfcf: 2891 },
  { year: '2032E', revenue: 31260, revGrowth: 14.0, ebitMargin: 24.0, ufcf: 5910, pvUfcf: 3215 },
  { year: '2033E', revenue: 35324, revGrowth: 13.0, ebitMargin: 25.0, ufcf: 6958, pvUfcf: 3537 },
];

const compsData = [
  { name: 'Twilio', mult: 8.5, isShop: false },
  { name: 'HubSpot', mult: 10.5, isShop: false },
  { name: 'ServiceNow', mult: 14.5, isShop: false },
  { name: 'CrowdStrike', mult: 16.0, isShop: false },
  { name: 'SHOP (Applied)', mult: 14.0, isShop: true },
];
const peerMedianMultiple = 12.5;

const equityBridge = {
  sumPvUfcf: 21000, pvTv: 122619, ev: 143619, cash: 5000, debt: 915,
  equityValue: 147704, shares: 1285, price: 114.94,
};

const rangeData = { low: 45.00, high: 90.00, compsPrice: 116, target: 115.00 };

function LightTooltip({ active, payload, label, prefix = '', suffix = '' }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2 text-xs">
      <div className="font-bold text-slate-700 mb-1">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2" style={{ color: p.color }}>
          <span className="font-semibold">{p.name}:</span>
          <span>{prefix}{p.value}{suffix}</span>
        </div>
      ))}
    </div>
  );
}

function DarkTooltip({ active, payload, label, prefix = '', suffix = '' }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-black border border-emerald-900/50 rounded-lg shadow-xl px-3 py-2 text-xs font-mono">
      {label && <div className="font-bold text-emerald-400 mb-1">{label}</div>}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-slate-300">
          <span>{p.name}:</span>
          <span className="font-bold text-white">{prefix}{p.value}{suffix}</span>
        </div>
      ))}
    </div>
  );
}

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
    command: "Command Center",
    sector: "Sector",
    divYield: "Div. Yield",
    snapshotTitle: "Company Snapshot",
    snapshotDesc: "Shopify Inc. provides a cloud-based multi-channel commerce platform for merchants globally. Following the 2023 logistics divestiture, it operates as a pure-play, asset-light SaaS and fintech business.",
    viewCommand: "Open Command Center",
    commandBadge: "Live Trading Desk",
    commandTitle: "Market Command Center",
    commandDesc: "Every number from the pitch, synthesized in real time.",
    revenueLabel: "Revenue (FY24E)",
    revGrowthLabel: "Revenue Growth",
    ebitMarginLabel: "EBIT Margin",
    fcfYieldLabel: "FCF Yield",
    evNtmLabel: "EV / NTM Rev",
    netCashLabel: "Net Cash",
    priceSynthesis: "Price Target Synthesis",
    priceSynthesisDesc: "DCF, comps, and live market price on one scale",
    dcfPriceLabel: "DCF Price",
    compsPriceLabel: "Comps Price",
    blendedTargetLabel: "Blended Target",
    liveLabel: "Live",
    lowLabel: "52W Low",
    highLabel: "52W High",
    waccBuildTitle: "WACC Build",
    waccBuildDesc: "Bottom-up cost of capital",
    riskFreeLabel: "Risk-Free Rate",
    waccResultLabel: "WACC",
    compsChartTitle: "Comparable Company Multiples",
    compsChartDesc: "EV / NTM Revenue — peer set vs. applied multiple",
    peerMedianLabel: "Peer Median",
    tvCompTitle: "Terminal Value Concentration",
    tvCompDesc: "Share of enterprise value from the terminal period",
    tvPercent: "of Enterprise Value",
    explicitFcfLabel: "Explicit FCF (Yr 1–10)",
    terminalValLabel: "Terminal Value",
    bridgeTitle: "DCF → Equity Value Ledger",
    bridgeDesc: "From unlevered cash flows to price per share",
    bridgeSumPv: "Sum of PV of UFCF",
    bridgePvTv: "PV of Terminal Value",
    bridgeEv: "Enterprise Value",
    bridgeCash: "Plus: Cash",
    bridgeDebt: "Less: Total Debt",
    bridgeEquity: "Implied Equity Value",
    bridgeShares: "Diluted Shares",
    bridgePrice: "Implied DCF Price / Share",
    trajTitle: "Revenue & EBIT Margin Trajectory",
    trajDesc: "FY23A–FY33E — revenue scale vs. margin expansion",
    revChartRev: "Revenue",
    revChartMargin: "EBIT Margin",
    stressTitle: "Bear-Case Stress Test",
    stressDesc: "Downside floor under an elevated WACC scenario",
    stressFloor: "Implied Floor Price",
    stressNote: "Even in the bear scenario, the model holds near current trading levels — the thesis retains a margin of safety.",
    pvUfcfLabel: "PV of UFCF",
    chartFcfTitle: "Unlevered Free Cash Flow Build",
    chartFcfDesc: "UFCF and PV of UFCF, FY24E – FY33E (USD Millions)",
    economicMoatTitle: "Economic Moat",
    moat1Title: "Wide Moat — High Switching Costs",
    moat1Desc: "Once an enterprise integrates Shopify's APIs into its ERP and payment systems, migrating away is operationally prohibitive. Deep API entanglement creates structural lock-in that compounds over time.",
    moat2Title: "Two-Sided Network Effects",
    moat2Desc: "Shopify's 10,000+ app ecosystem means every new merchant increases value for developers. This Metcalfe's-law dynamic accelerates defensibility as enterprise penetration scales.",
    esgSectionTitle: "ESG Considerations",
    esg1Title: "Sustainability Fund",
    esg1Desc: "Shopify's proprietary fund automatically offsets carbon emissions for every delivery processed through Shop Pay — a differentiated, merchant-native ESG credential.",
    esg2Title: "Inclusive Commerce",
    esg2Desc: "Shopify's ecosystem disproportionately enables micro-entrepreneurs and minority-owned businesses, providing a tangible 'S' pillar that peer SaaS platforms lack.",
    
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
opLeverage: "Revenue & EBIT Margin Build (FY23A – FY33E)",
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
risk: "As Shop Pay scales off-platform, Shopify faces scrutiny from regulators (CFPB, OCC, BoC) regarding payment processing and potential designation as systemically important infrastructure.",        mitigant: "Operates as a payment facilitator, not a chartered bank. PCI-DSS Level 1 certification provides a clear compliance path."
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
    command: "Centre de Commande",
    sector: "Secteur",
    divYield: "Rendement du Dividende",
    snapshotTitle: "Aperçu de l'Entreprise",
    snapshotDesc: "Shopify Inc. fournit une plateforme de commerce multicanal infonuagique pour les marchands du monde entier. Depuis la cession de sa division logistique en 2023, l'entreprise fonctionne comme une entité SaaS et fintech pure, légère en actifs.",
    viewCommand: "Ouvrir le Centre de Commande",
    commandBadge: "Bureau de Négociation en Direct",
    commandTitle: "Centre de Commande du Marché",
    commandDesc: "Chaque chiffre du pitch, synthétisé en temps réel.",
    revenueLabel: "Revenu (EX24E)",
    revGrowthLabel: "Croissance du Revenu",
    ebitMarginLabel: "Marge EBIT",
    fcfYieldLabel: "Rendement FCF",
    evNtmLabel: "VE / Rev NTM",
    netCashLabel: "Trésorerie Nette",
    priceSynthesis: "Synthèse du Prix Cible",
    priceSynthesisDesc: "Prix DCF, comparables et marché en direct sur une même échelle",
    dcfPriceLabel: "Prix DCF",
    compsPriceLabel: "Prix Comparables",
    blendedTargetLabel: "Cible Pondérée",
    liveLabel: "En Direct",
    lowLabel: "Bas 52 Sem.",
    highLabel: "Haut 52 Sem.",
    waccBuildTitle: "Construction du CMPC",
    waccBuildDesc: "Coût du capital, méthode ascendante",
    riskFreeLabel: "Taux Sans Risque",
    waccResultLabel: "CMPC",
    compsChartTitle: "Multiples des Sociétés Comparables",
    compsChartDesc: "VE / Revenu NTM — ensemble de pairs vs multiple appliqué",
    peerMedianLabel: "Médiane des Pairs",
    tvCompTitle: "Concentration de la Valeur Terminale",
    tvCompDesc: "Part de la valeur d'entreprise provenant de la période terminale",
    tvPercent: "de la Valeur d'Entreprise",
    explicitFcfLabel: "FCF Explicite (An 1–10)",
    terminalValLabel: "Valeur Terminale",
    bridgeTitle: "Registre DCF → Valeur des Capitaux Propres",
    bridgeDesc: "Des flux de trésorerie non endettés au prix par action",
    bridgeSumPv: "Somme de la VA du UFCF",
    bridgePvTv: "VA de la Valeur Terminale",
    bridgeEv: "Valeur d'Entreprise",
    bridgeCash: "Plus : Trésorerie",
    bridgeDebt: "Moins : Dette Totale",
    bridgeEquity: "Valeur des Capitaux Propres Implicite",
    bridgeShares: "Actions Diluées",
    bridgePrice: "Prix DCF Implicite / Action",
    trajTitle: "Trajectoire du Revenu et de la Marge EBIT",
    trajDesc: "EX23A–EX33E — échelle de revenu vs expansion de la marge",
    revChartRev: "Revenu",
    revChartMargin: "Marge EBIT",
    stressTitle: "Test de Résistance (Scénario Pessimiste)",
    stressDesc: "Plancher de valorisation sous un CMPC élevé",
    stressFloor: "Prix Plancher Implicite",
    stressNote: "Même dans le scénario pessimiste, le modèle se maintient près des niveaux actuels — la thèse conserve une marge de sécurité.",
    pvUfcfLabel: "VA du UFCF",
    chartFcfTitle: "Construction du Flux de Trésorerie Non Endetté",
    chartFcfDesc: "UFCF et VA du UFCF, EX24E – EX33E (Millions USD)",
    economicMoatTitle: "Avantage Économique",
    moat1Title: "Avantage Large — Coûts de Transfert Élevés",
    moat1Desc: "Une fois qu'une entreprise intègre les API de Shopify à son ERP et à ses systèmes de paiement, migrer devient opérationnellement prohibitif. L'enchevêtrement technique profond crée un verrouillage structurel qui se renforce avec le temps.",
    moat2Title: "Effets de Réseau Bilatéraux",
    moat2Desc: "L'écosystème de plus de 10 000 applications de Shopify signifie que chaque nouveau marchand augmente la valeur pour les développeurs. Cette dynamique de type loi de Metcalfe accélère la défensabilité à mesure que la pénétration en entreprise progresse.",
    esgSectionTitle: "Considérations ESG",
    esg1Title: "Fonds de Durabilité",
    esg1Desc: "Le fonds propriétaire de Shopify compense automatiquement les émissions de carbone pour chaque livraison traitée via Shop Pay — un atout ESG différencié et propre aux marchands.",
    esg2Title: "Commerce Inclusif",
    esg2Desc: "L'écosystème de Shopify favorise de manière disproportionnée les micro-entrepreneurs et les entreprises appartenant à des minorités, offrant un pilier « S » tangible que les plateformes SaaS concurrentes n'ont pas.",
    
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
risk: "À mesure que Shop Pay se développe hors plateforme, Shopify fait face à la surveillance des régulateurs (CFPB, OCC, BdC) concernant le traitement des paiements et une possible désignation comme infrastructure d'importance systémique.",        mitigant: "Agit comme un facilitateur de paiement, non comme une banque agréée. La certification PCI-DSS de niveau 1 offre une voie de conformité claire."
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

  const liveFullModel = useMemo(() => {
    return fullModel.map(d => ({
      ...d,
      revenueB: parseFloat(((d.revenue / 1000) * volatilityMultiplier).toFixed(2)),
      ebitMargin: parseFloat((d.ebitMargin * (1 + (volatilityMultiplier - 1) * 0.2)).toFixed(1)),
      ufcf: d.ufcf ? Math.round(d.ufcf * volatilityMultiplier) : null,
      pvUfcf: d.pvUfcf ? Math.round(d.pvUfcf * volatilityMultiplier) : null,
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
const tickerItems = [
    { label: 'SHOP', value: `$${livePrice.toFixed(2)}`, color: marketTrend === 'down' ? 'text-red-400' : 'text-emerald-400' },
    { label: lang === 'en' ? 'TGT' : 'CIBLE', value: '$115.00', color: 'text-emerald-400' },
    { label: lang === 'en' ? 'UPSIDE' : 'HAUSSE', value: '+39%', color: 'text-emerald-400' },
    { label: 'WACC', value: '7.0%', color: 'text-amber-400' },
    { label: 'TGR', value: '4.0%', color: 'text-amber-400' },
    { label: 'β', value: '0.60', color: 'text-amber-400' },
    { label: 'EV/NTM', value: '11.0x', color: 'text-slate-300' },
    { label: lang === 'en' ? 'PEER MED' : 'MÉD. PAIRS', value: '12.5x', color: 'text-slate-300' },
    { label: lang === 'en' ? 'NET CASH' : 'TRÉS. NETTE', value: '$4.1B', color: 'text-slate-300' },
    { label: lang === 'en' ? 'FCF YIELD' : 'REND. FCF', value: '~2.8%', color: 'text-slate-300' },
  ];

  const keyMetricsData = [
    { label: t.revenueLabel, value: '$8.5B' },
    { label: t.revGrowthLabel, value: '21.0%' },
    { label: t.ebitMarginLabel, value: '12.0%' },
    { label: t.fcfYieldLabel, value: '~2.8%' },
    { label: t.evNtmLabel, value: '11.0x' },
    { label: t.netCashLabel, value: '$4.1B' },
  ];

  const waccChartData = [
    { label: t.riskFreeLabel, value: 4.0, isTotal: false },
    { label: 'β × ERP', value: 3.0, isTotal: false },
    { label: t.waccResultLabel, value: 7.0, isTotal: true },
  ];

  const tvPieData = [
    { name: t.explicitFcfLabel, value: equityBridge.sumPvUfcf },
    { name: t.terminalValLabel, value: equityBridge.pvTv },
  ];

  const bridgeRows = [
    { label: t.bridgeSumPv, value: `$${equityBridge.sumPvUfcf.toLocaleString()}M` },
    { label: t.bridgePvTv, value: `$${equityBridge.pvTv.toLocaleString()}M` },
    { label: t.bridgeEv, value: `$${equityBridge.ev.toLocaleString()}M`, bold: true },
    { label: t.bridgeCash, value: `+$${equityBridge.cash.toLocaleString()}M` },
    { label: t.bridgeDebt, value: `−$${equityBridge.debt.toLocaleString()}M` },
    { label: t.bridgeEquity, value: `$${equityBridge.equityValue.toLocaleString()}M`, bold: true },
    { label: t.bridgeShares, value: `${equityBridge.shares.toLocaleString()}M` },
    { label: t.bridgePrice, value: `$${equityBridge.price.toFixed(2)}`, highlight: true },
  ];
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
    
Data to rely on: Target Price $115.00 (+39% Upside), blended 50/50 from DCF and Comps. WACC 7.0% (Risk-Free 4.0% + Beta 0.60 x ERP 5.0%), TGR 4.0%.
    10-year DCF: Sum PV of UFCF $21,000M + PV of Terminal Value $122,619M (85.4% of EV) = Enterprise Value $143,619M; +Cash $5,000M -Debt $915M = Equity Value $147,704M / 1,285M diluted shares = $114.94 DCF price.
    Comps: EV/NTM Revenue multiples of Twilio 8.5x, HubSpot 10.5x, Peer Median 12.5x, ServiceNow 14.5x, CrowdStrike 16.0x; 14.0x applied to SHOP implies a $116 Comps price.
    Bear-case stress test at WACC 8.5% implies an ~$82/share floor.
    Market Cap ~$106B, FY24E Revenue $8.5B (+21% YoY), EBIT Margin 12.0%, FCF Yield ~2.8%, EV/NTM Rev 11.0x, Net Cash $4.1B.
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

      <style>{`
        @keyframes ticker-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .ticker-track { display: flex; width: max-content; animation: ticker-scroll 38s linear infinite; }
        .ticker-track:hover { animation-play-state: paused; }
      `}</style>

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
            { id: 'command', icon: Terminal, label: t.command, live: true },
            { id: 'financials', icon: PieChart, label: t.financials },
            { id: 'strategy', icon: Zap, label: t.moat },
            { id: 'risks', icon: ShieldAlert, label: t.risksTab },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
              }}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-bold transition-all duration-300 whitespace-nowrap outline-none ${
                activeTab === item.id 
                  ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] transform translate-x-0 md:translate-x-2' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'animate-pulse' : ''} />
              {item.label}
              {item.live && (
                <span className="ml-auto flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              )}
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
              <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-slate-300">
                 <Building2 size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.sector}</div>
                   <div className="font-extrabold text-white">Enterprise SaaS</div>
                 </div>
              </div>
              <div className="w-px h-10 bg-slate-700 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-slate-300">
                 <Percent size={18} className="text-emerald-500" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">{t.divYield}</div>
                   <div className="font-extrabold text-white">0.00%</div>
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

            <div className="mt-6 bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{t.snapshotTitle}</h3>
                <p className="text-slate-600 leading-relaxed max-w-2xl">{t.snapshotDesc}</p>
              </div>
              <button
                onClick={() => setActiveTab('command')}
                className="shrink-0 inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white font-bold px-5 py-3 rounded-xl transition-colors whitespace-nowrap"
              >
                <Terminal size={16} /> {t.viewCommand}
              </button>
            </div>
          </div>
{/* TAB 2: COMMAND CENTER (Live Trading / Market Command Center) */}
          <div className={`transition-all duration-500 ${activeTab === 'command' ? 'opacity-100 translate-y-0' : 'opacity-0 hidden translate-y-4'}`}>
            <div
              className="relative -mx-6 lg:-mx-12 -mt-6 lg:-mt-12 overflow-hidden bg-[#05070a] text-emerald-50"
              style={{
                backgroundImage: 'repeating-linear-gradient(180deg, rgba(16,185,129,0.035) 0px, rgba(16,185,129,0.035) 1px, transparent 1px, transparent 3px)'
              }}
            >
              <div className="border-b border-emerald-500/20 bg-black overflow-hidden">
                <div className="ticker-track py-2.5">
                  {[...tickerItems, ...tickerItems].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 px-6 whitespace-nowrap font-mono text-xs">
                      <span className="text-slate-500">{item.label}</span>
                      <span className={`font-bold ${item.color}`}>{item.value}</span>
                      <span className="text-emerald-900 ml-4">│</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 lg:p-12">
                <div className="flex items-center gap-3 mb-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-emerald-400 text-xs font-mono uppercase tracking-[0.3em]">{t.commandBadge}</span>
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">{t.commandTitle}</h2>
                <p className="text-emerald-200/50 text-lg font-light mb-10">{t.commandDesc}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                  {keyMetricsData.map((m, i) => (
                    <div key={i} className="bg-black/60 border border-emerald-900/40 rounded-xl p-4 hover:border-emerald-500/50 transition-colors">
                      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">{m.label}</div>
                      <div className="text-xl font-extrabold text-white font-mono">{m.value}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-16 flex-wrap gap-4">
                    <div>
                      <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.priceSynthesis}</h3>
                      <p className="text-xs text-slate-500">{t.priceSynthesisDesc}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">{t.liveLabel}</div>
                      <div className={`text-2xl font-extrabold font-mono ${marketTrend === 'down' ? 'text-red-400' : 'text-amber-400'}`}>
                        ${livePrice.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="relative h-1.5 bg-slate-800 rounded-full mx-4">
                    <div
                      className="absolute h-1.5 bg-slate-600 rounded-full"
                      style={{ left: `${(rangeData.low / 130) * 100}%`, width: `${((rangeData.high - rangeData.low) / 130) * 100}%` }}
                    ></div>

                    <div className="absolute flex flex-col items-center -translate-x-1/2" style={{ left: `${(rangeData.low / 130) * 100}%`, top: '14px' }}>
                      <div className="w-px h-3 bg-slate-500 mb-1"></div>
                      <div className="text-[9px] font-mono text-slate-500">{t.lowLabel}</div>
                      <div className="text-xs font-mono font-bold text-slate-300">${rangeData.low.toFixed(2)}</div>
                    </div>

                    <div className="absolute flex flex-col items-center -translate-x-1/2" style={{ left: `${(rangeData.high / 130) * 100}%`, top: '14px' }}>
                      <div className="w-px h-3 bg-slate-500 mb-1"></div>
                      <div className="text-[9px] font-mono text-slate-500">{t.highLabel}</div>
                      <div className="text-xs font-mono font-bold text-slate-300">${rangeData.high.toFixed(2)}</div>
                    </div>

                    <div
                      className="absolute -translate-x-1/2 flex flex-col items-center transition-all duration-1000 ease-out"
                      style={{ left: `${Math.min(97, Math.max(3, (livePrice / 130) * 100))}%`, top: '-34px' }}
                    >
                      <div className="text-[9px] font-mono font-bold text-amber-400 mb-1">{t.liveLabel}</div>
                      <div className={`w-3 h-3 rotate-45 ${marketTrend === 'down' ? 'bg-red-400' : 'bg-amber-400'} shadow-[0_0_10px_rgba(251,191,36,0.6)]`}></div>
                    </div>

                    <div className="absolute -translate-x-1/2 flex flex-col items-center" style={{ left: `${(rangeData.target / 130) * 100}%`, top: '-64px' }}>
                      <div className="bg-emerald-500 text-black text-[10px] font-mono font-extrabold px-2 py-1 rounded mb-1 shadow-[0_0_15px_rgba(16,185,129,0.5)] whitespace-nowrap">
                        {t.blendedTargetLabel} ${rangeData.target.toFixed(2)}
                      </div>
                      <div className="w-0.5 h-6 bg-emerald-500"></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 justify-center mt-10 pt-4 border-t border-slate-800 font-mono text-xs">
                    <div className="flex items-center gap-2"><span className="text-slate-500">{t.dcfPriceLabel}</span><span className="font-bold text-white">${equityBridge.price.toFixed(2)}</span></div>
                    <div className="flex items-center gap-2"><span className="text-slate-500">{t.compsPriceLabel}</span><span className="font-bold text-white">${rangeData.compsPrice.toFixed(2)}</span></div>
                    <div className="flex items-center gap-2"><span className="text-slate-500">{t.blendedTargetLabel}</span><span className="font-bold text-emerald-400">${rangeData.target.toFixed(2)}</span></div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6 mb-6">
                  <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.trajTitle}</h3>
                    <p className="text-xs text-slate-500 mb-4">{t.trajDesc}</p>
                    <ResponsiveContainer width="100%" height={240}>
                      <ComposedChart data={liveFullModel} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 9, fontFamily: 'monospace' }} axisLine={{ stroke: '#1e293b' }} tickLine={false} interval={1} />
                        <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} unit="B" />
                        <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} unit="%" />
                        <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(16,185,129,0.05)' }} />
                        <Bar yAxisId="left" dataKey="revenueB" fill="#0d9488" radius={[3, 3, 0, 0]} name={t.revChartRev} />
                        <Line yAxisId="right" type="monotone" dataKey="ebitMargin" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2, fill: '#f59e0b' }} name={t.revChartMargin} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.compsChartTitle}</h3>
                    <p className="text-xs text-slate-500 mb-4">{t.compsChartDesc}</p>
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={compsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9, fontFamily: 'monospace' }} axisLine={{ stroke: '#1e293b' }} tickLine={false} interval={0} angle={-15} textAnchor="end" height={45} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} unit="x" />
                        <Tooltip content={<DarkTooltip suffix="x" />} cursor={{ fill: 'rgba(16,185,129,0.05)' }} />
                        <ReferenceLine y={peerMedianMultiple} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: `${t.peerMedianLabel} ${peerMedianMultiple}x`, position: 'insideTopLeft', fill: '#f59e0b', fontSize: 9, fontFamily: 'monospace' }} />
                        <Bar dataKey="mult" radius={[6, 6, 0, 0]}>
                          {compsData.map((entry, i) => (
                            <Cell key={i} fill={entry.isShop ? '#10b981' : '#334155'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6 mb-6">
                  <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.waccBuildTitle}</h3>
                    <p className="text-xs text-slate-500 mb-4">{t.waccBuildDesc}</p>
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={waccChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 9, fontFamily: 'monospace' }} axisLine={{ stroke: '#1e293b' }} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} unit="%" />
                        <Tooltip content={<DarkTooltip suffix="%" />} cursor={{ fill: 'rgba(16,185,129,0.05)' }} />
                        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                          {waccChartData.map((entry, i) => (
                            <Cell key={i} fill={entry.isTotal ? '#10b981' : '#f59e0b'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.tvCompTitle}</h3>
                    <p className="text-xs text-slate-500 mb-4">{t.tvCompDesc}</p>
                    <div className="relative">
                      <ResponsiveContainer width="100%" height={180}>
                        <RePieChart>
                          <Pie data={tvPieData} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={3} stroke="none">
                            <Cell fill="#f59e0b" />
                            <Cell fill="#10b981" />
                          </Pie>
                          <Tooltip content={<DarkTooltip prefix="$" suffix="M" />} />
                        </RePieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <div className="text-xl font-extrabold text-emerald-400 font-mono">85.4%</div>
                        <div className="text-[8px] uppercase tracking-widest text-slate-500 text-center px-4">{t.tvPercent}</div>
                      </div>
                    </div>
                    <div className="flex justify-center gap-5 mt-1 font-mono text-[10px]">
                      <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span><span className="text-slate-400">{t.explicitFcfLabel}</span></div>
                      <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span><span className="text-slate-400">{t.terminalValLabel}</span></div>
                    </div>
                  </div>

                  <div className="bg-black/60 border border-red-900/30 rounded-2xl p-6 flex flex-col">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-red-400 mb-1">{t.stressTitle}</h3>
                    <p className="text-xs text-slate-500 mb-4">{t.stressDesc}</p>
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">WACC 8.5%</div>
                      <div className="text-4xl font-extrabold text-red-400 font-mono mb-1">$82</div>
                      <div className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">{t.stressFloor}</div>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-4 pt-4 border-t border-slate-800">{t.stressNote}</p>
                  </div>
                </div>

                <div className="bg-black/60 border border-emerald-900/40 rounded-2xl p-6">
                  <h3 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-1">{t.bridgeTitle}</h3>
                  <p className="text-xs text-slate-500 mb-6">{t.bridgeDesc}</p>
                  <div className="font-mono text-sm divide-y divide-slate-800">
                    {bridgeRows.map((row, i) => (
                      <div key={i} className={`flex justify-between items-center py-2.5 ${row.highlight ? 'bg-emerald-500/10 -mx-2 px-2 rounded-lg mt-1' : ''}`}>
                        <span className={`text-slate-400 ${row.bold ? 'font-bold text-slate-200' : ''}`}>{row.label}</span>
                        <span className={`${row.highlight ? 'text-emerald-400 text-lg font-extrabold' : row.bold ? 'text-white font-bold' : 'text-slate-300'}`}>{row.value}</span>
                      </div>
                    ))}
                  </div>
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
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-1 flex items-center gap-2">
                <BarChart3 size={18} className="text-emerald-600" /> {t.opLeverage}
              </h3>
              <p className="text-sm text-slate-500 mb-6">{t.trajDesc}</p>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={liveFullModel} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="B" />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip content={<LightTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
<Bar yAxisId="left" dataKey="revenueB" fill="#059669" radius={[4, 4, 0, 0]} name={t.rev} />
                  <Line yAxisId="right" type="monotone" dataKey="ebitMargin" stroke="#d97706" strokeWidth={2.5} dot={{ r: 3 }} name={t.margin} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm mb-8 overflow-hidden">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-1 flex items-center gap-2">
                <Activity size={18} className="text-emerald-600" /> {t.chartFcfTitle}
              </h3>
              <p className="text-sm text-slate-500 mb-6">{t.chartFcfDesc}</p>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={liveFullModel.filter(d => d.ufcf !== null)} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ufcfGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pvGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} unit="M" />
                  <Tooltip content={<LightTooltip prefix="$" suffix="M" />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="ufcf" name={t.ufcf} stroke="#10b981" fill="url(#ufcfGradient)" strokeWidth={2} />
                  <Area type="monotone" dataKey="pvUfcf" name={t.pvUfcfLabel} stroke="#6366f1" fill="url(#pvGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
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

            <div className="mt-12">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <Lock size={22} className="text-emerald-600" /> {t.economicMoatTitle}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-slate-900 text-white p-2.5 rounded-xl"><Lock size={20} /></div>
                    <h4 className="text-lg font-extrabold text-slate-900">{t.moat1Title}</h4>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{t.moat1Desc}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-slate-900 text-white p-2.5 rounded-xl"><Network size={20} /></div>
                    <h4 className="text-lg font-extrabold text-slate-900">{t.moat2Title}</h4>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{t.moat2Desc}</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <Leaf size={22} className="text-emerald-600" /> {t.esgSectionTitle}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-emerald-600 text-white p-2.5 rounded-xl"><Leaf size={20} /></div>
                    <h4 className="text-lg font-extrabold text-slate-900">{t.esg1Title}</h4>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{t.esg1Desc}</p>
                </div>
                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-emerald-600 text-white p-2.5 rounded-xl"><Heart size={20} /></div>
                    <h4 className="text-lg font-extrabold text-slate-900">{t.esg2Title}</h4>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{t.esg2Desc}</p>
                </div>
              </div>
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