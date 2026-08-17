import { Project } from '../types';

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'lumina-tracking-capi',
    title: 'Enterprise Server-Side Tracking & Meta CAPI Architecture',
    client: 'Lumina Direct Global',
    category: 'Server-Side Tracking',
    year: '2025',
    tagline: '100% signal recovery, 9.4/10 Event Match Quality, and iOS14+ ad tracking resilience',
    summary: 'We architected a server-side Google Tag Manager container on Cloud Run with Stape.io DNS cloaking, first-party cookie extensions, and Meta Conversions API (CAPI) deduplication for an 8-figure DTC brand.',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Event Match Quality (EMQ)', value: '9.4/10', change: 'up from 4.2/10' },
      { label: 'Attributed Revenue Signal', value: '+38.5%', change: 'recovered conversions' },
      { label: 'Meta Ads ROAS Uplift', value: '4.2x', change: 'from 2.6x pre-setup' }
    ],
    challenge: 'Lumina was losing over 35% of their iOS purchase events due to Safari ITP restrictions, ad blockers, and cookie decay. Their Meta Ads algorithm was operating on stale, incomplete data.',
    solution: 'Engineered a custom server-side GTM environment with first-party DNS proxying, automated user data hashing (SHA-256), exact event_id deduplication across browser & server, and webhook offline conversion triggers.',
    deliverables: [
      'Server-Side GTM Container & Custom Cloud Gateway',
      'Meta Conversions API (CAPI) Integration with Deduplication',
      'First-Party Cookie Lifetime Preserver (DNS Cloaking)',
      'Offline Lead & Refund Webhook Sync System'
    ],
    technologies: ['GTM Server-Side', 'Meta CAPI', 'Stape.io', 'Google Cloud Run', 'DataLayer JS', 'Webhooks'],
    featured: true,
    award: 'Best Technical Tracking Implementation 2025',
    clientQuote: {
      text: 'SkyUp restored our attribution visibility within 48 hours. Our Meta ad algorithm began finding profitable customers again because it finally received clean, deduplicated purchase data.',
      author: 'Marcus Vance',
      role: 'VP of Growth, Lumina Direct'
    },
    demoDetails: {
      type: 'tracking',
      primaryColor: '#0ea5e9',
      headline: 'Server-Side Signal Recovery Engine',
      subheadline: '9.4/10 Event Match Quality Active • 0% Signal Loss'
    }
  },
  {
    id: 'velour-shopify-plus',
    title: 'Velour Luxury Custom Shopify Plus Storefront',
    client: 'Velour Goods Co.',
    category: 'Shopify Web Dev',
    year: '2025',
    tagline: 'Ultra-fast custom Liquid 2.0 theme, 99 Lighthouse performance, and custom checkout funnels',
    summary: 'Built a bespoke Shopify 2.0 theme with custom Liquid architecture, checkout extensibility upsells, predictive search, and sub-second page loads.',
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Store Conversion Rate', value: '4.85%', change: 'up from 1.95%' },
      { label: 'Mobile PageSpeed Score', value: '98/100', change: 'Core Web Vitals Pass' },
      { label: 'Average Order Value (AOV)', value: '+$34.00', change: 'via custom checkout upsells' }
    ],
    challenge: 'Velour had an off-the-shelf bloated Shopify theme loaded with 28 conflicting apps that slowed mobile load times to 6.2 seconds and caused cart abandonment.',
    solution: 'Coded a zero-dependency custom Liquid 2.0 theme, replaced 14 apps with native Liquid sections, implemented 1-click cart drawers, and engineered custom checkout extensibility blocks.',
    deliverables: [
      'Custom Shopify 2.0 Theme (Zero Bloat)',
      'Shopify Plus Checkout Extensibility & Dynamic Upsells',
      'Custom Bundle Builder & Color Swatch Filter Engine',
      'Full Technical SEO & Microdata Schema Setup'
    ],
    technologies: ['Shopify Liquid', 'Shopify Plus', 'Tailwind CSS', 'Alpine.js', 'Shopify GraphQL', 'Klaviyo'],
    featured: true,
    award: 'Shopify Design & Performance Excellence 2025',
    clientQuote: {
      text: 'SkyUp rebuilt our entire Shopify store in four weeks. Our site speed tripled and our checkout conversion skyrocketed. They are the top Shopify engineers in the business.',
      author: 'Henri de Montmirail',
      role: 'Creative Director, Velour Goods'
    },
    demoDetails: {
      type: 'ecommerce',
      primaryColor: '#38bdf8',
      headline: 'High-Conversion Liquid 2.0 Architecture',
      subheadline: 'Sub-second mobile rendering with custom checkout extensions'
    }
  },
  {
    id: 'nexis-ads-scaling',
    title: 'Meta Ads & Google Ads Full-Funnel Scaling Engine',
    client: 'Nexis Tech & Hardware',
    category: 'Google & Meta Ads',
    year: '2025',
    tagline: 'Scaled monthly ad spend from $25,000 to $320,000 profitably at a 3.8x blended ROAS',
    summary: 'Multi-channel acquisition strategy pairing high-intent Google Search & PMax campaigns with high-converting Meta UGC video hooks and automated bid caps.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Monthly Profitable Ad Spend', value: '$320,000', change: 'from $25k/mo baseline' },
      { label: 'Blended New Customer ROAS', value: '3.82x', change: 'profitable first-order CAC' },
      { label: 'Annualized Revenue Generated', value: '$4.6M', change: 'in 10 months' }
    ],
    challenge: 'Nexis was stuck at $25k/month ad spend with rising customer acquisition costs (CAC) due to creative fatigue on Meta and wasteful broad match clicks on Google Ads.',
    solution: 'Restructured their Google Ads with high-intent exact match campaign tiers and optimized PMax asset groups. Created dynamic Meta testing matrices with weekly creative iterations and Advantage+ bidding.',
    deliverables: [
      'Google Search & Performance Max Restructure',
      'Meta Advantage+ Dynamic Creative Testing System',
      'Landing Page CRO & Offer Angle Refinements',
      'Real-Time Blended ROAS Attribution Dashboard'
    ],
    technologies: ['Meta Ads Manager', 'Google Ads', 'Google Merchant Center', 'Looker Studio', 'Triple Whale'],
    featured: true,
    award: 'Meta & Google Premier Growth Case Study',
    clientQuote: {
      text: 'SkyUp gave us predictable, repeatable acquisition math. We expanded our team 3x this year because we can confidently deploy capital and know our exact ROAS returns.',
      author: 'Elena Rostova',
      role: 'Head of Growth, Nexis Tech'
    },
    demoDetails: {
      type: 'saas',
      primaryColor: '#0284c7',
      headline: 'Full-Funnel Paid Acquisition Framework',
      subheadline: 'Multi-Channel Smart Bidding & Dynamic Creative Engine'
    }
  },
  {
    id: 'datastream-custom-web',
    title: 'DataStream Custom Code High-Performance Web App',
    client: 'DataStream Analytics',
    category: 'Custom Web Dev',
    year: '2024',
    tagline: 'React 19, TypeScript, and WebSockets live telemetry analytics application',
    summary: 'Engineered a mission-critical web application processing 50,000+ live telemetry events per second with sub-50ms render loops.',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Event Rendering Latency', value: '38ms', change: 'down from 420ms' },
      { label: 'Concurrent Users', value: '45,000+', change: 'zero UI freezes' },
      { label: 'Lighthouse Score', value: '100/100', change: 'across all metrics' }
    ],
    challenge: 'Legacy React architecture was re-rendering 2,000 DOM nodes per update, crashing client browsers on heavy analytical workloads.',
    solution: 'Refactored to React 19 concurrent features with canvas-accelerated graph renderers, WebWorkers offloading, and custom state memoization pipelines.',
    deliverables: [
      'Custom React 19 & TypeScript Frontend Architecture',
      'WebSockets Event Stream Ingestion Engine',
      'Interactive Canvas-Based Charting Components',
      'Zero-Latency Responsive Data Grid'
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WebSockets', 'Canvas API'],
    featured: false,
    clientQuote: {
      text: 'The speed of this custom web application is astonishing. SkyUp engineered a frontend that handles massive data streams with effortless 60fps fluidity.',
      author: 'David Sterling',
      role: 'Chief Architect, DataStream'
    },
    demoDetails: {
      type: 'saas',
      primaryColor: '#0ea5e9',
      headline: 'DataStream Core Web Engine',
      subheadline: 'Sub-50ms Live WebSockets Telemetry Ingestion'
    }
  },
  {
    id: 'apex-custom-software',
    title: 'Apex Cloud Enterprise ERP & Logistics Software',
    client: 'Apex Global Logistics',
    category: 'Software Dev',
    year: '2025',
    tagline: 'Fullstack multi-tenant enterprise software with automated carrier APIs and custom client portal',
    summary: 'Engineered a scalable multi-tenant SaaS application with relational PostgreSQL database, microservices architecture, and automated invoice dispatching.',
    thumbnail: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Dispatch Processing Speed', value: '4.5 min', change: 'down from 4 hours' },
      { label: 'System Uptime SLA', value: '99.99%', change: 'zero incident month' },
      { label: 'Annual Operational Savings', value: '$420,000', change: 'automated workflow' }
    ],
    challenge: 'Apex was operating on disjointed legacy spreadsheets and outdated on-premise software with no client self-service portal or automated dispatching.',
    solution: 'Designed and deployed a modern cloud-native web software platform with role-based access control (RBAC), live GPS route tracking, and automated PDF invoice generation.',
    deliverables: [
      'Multi-Tenant SaaS Web Platform & Portal',
      'Relational PostgreSQL Database & Schema Architecture',
      'Automated Carrier Rate API Integrations',
      'Role-Based Security & Audit Logging Engine'
    ],
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'AWS ECS', 'Tailwind CSS'],
    featured: false,
    award: 'Logistics Tech Innovation Award 2025',
    clientQuote: {
      text: 'SkyUp replaced three obsolete enterprise systems with one sleek, custom software platform that our entire team loves. It paid for itself in six months.',
      author: 'Sophia Zhang',
      role: 'VP Operations, Apex Logistics'
    },
    demoDetails: {
      type: 'saas',
      primaryColor: '#38bdf8',
      headline: 'Apex Enterprise Software Hub',
      subheadline: 'Multi-Tenant Automated Logistics & Telematics'
    }
  },
  {
    id: 'global-retail-gtm-ga4',
    title: 'Global Retail GA4 Enterprise Setup & Consent Mode v2',
    client: 'Nordic Retail Group',
    category: 'Analytics & GTM',
    year: '2024',
    tagline: 'Multi-country GA4 rollup properties, GTM container governance, and full EU privacy compliance',
    summary: 'Implemented a standardized Google Tag Manager architecture across 12 international storefronts with GA4 e-commerce tracking and automated Consent Mode v2 banner triggers.',
    thumbnail: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
    ],
    metrics: [
      { label: 'Tracking Data Accuracy', value: '99.8%', change: 'cross-validated with ERP' },
      { label: 'Consent Mode v2 Recovery', value: '+65%', change: 'modeled conversions' },
      { label: 'International Markets', value: '12 Countries', change: 'single unified schema' }
    ],
    challenge: '12 regional marketing teams had conflicting GTM tags, fragmented GA4 properties, and were non-compliant with European GDPR Consent Mode v2 requirements.',
    solution: 'Built a master GTM container hierarchy with standardized DataLayer naming conventions, Google Consent Mode v2 Cookiebot integration, and automated BigQuery raw data pipelines.',
    deliverables: [
      'Multi-Country GTM Governance Specification',
      'GA4 Enhanced E-Commerce Funnel Tracking',
      'Google Consent Mode v2 Compliance Setup',
      'Automated BigQuery + Looker Studio Reporting'
    ],
    technologies: ['Google Tag Manager', 'Google Analytics 4', 'Consent Mode v2', 'BigQuery', 'Looker Studio'],
    featured: false,
    clientQuote: {
      text: 'SkyUp solved our tracking mess across 12 countries. We finally have trustworthy GA4 numbers and full European regulatory compliance.',
      author: 'Camille Leroux',
      role: 'Director of Digital, Nordic Retail Group'
    },
    demoDetails: {
      type: 'tracking',
      primaryColor: '#0284c7',
      headline: 'Enterprise GA4 Multi-Region Architecture',
      subheadline: 'Consent Mode v2 Compliant • BigQuery Streaming'
    }
  }
];

