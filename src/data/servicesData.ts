import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'gtm-ga4-tracking',
    title: 'GTM & GA4 (Google Tag Manager & Analytics 4)',
    subtitle: 'Enterprise measurement protocol, custom dataLayer, and ecommerce funnel analytics',
    iconName: 'Activity',
    description: 'We architect complete Google Tag Manager (GTM) client-side & server-side infrastructures paired with Google Analytics 4 (GA4). Implement custom DataLayer events, ecommerce purchase funnels, custom dimensions, cross-domain tracking, and user ID resolution.',
    deliverables: [
      'GTM Web & Server Container Architecture',
      'GA4 Standard & Enhanced E-Commerce Measurement',
      'Custom DataLayer Specification & JavaScript Variables',
      'Cross-Domain & Iframe Subdomain Tracking',
      'GA4 BigQuery Export & Custom Looker Studio Dashboards'
    ],
    techStack: ['Google Tag Manager (GTM)', 'Google Analytics 4 (GA4)', 'DataLayer JS', 'Looker Studio', 'BigQuery', 'Cloud Run'],
    startingPrice: '$1,500',
    timeline: '1 – 2 weeks'
  },
  {
    id: 'meta-pixel-capi',
    title: 'Meta Pixel & Server-Side Tracking (Meta CAPI)',
    subtitle: '100% signal recovery, conversion API deduplication, and iOS14+ tracking resilience',
    iconName: 'ShieldCheck',
    description: 'Bypass ad blockers, browser tracking restrictions (ITP/iOS), and signal loss. We deploy server-side Meta Conversions API (CAPI) using Stape.io or Google Cloud Platform with exact browser event deduplication and 9.0+ Event Match Quality (EMQ).',
    deliverables: [
      'Meta Conversions API (CAPI) Server Gateway Setup',
      'Browser Pixel + Server Event Deduplication (event_id)',
      'High-Grade Event Match Quality (EMQ 8.5–9.5+)',
      'Custom Domain DNS Cloaking (First-Party Cookie Set)',
      'Offline Lead & Purchase Event Upload Automation'
    ],
    techStack: ['Meta Pixel', 'Meta Conversions API (CAPI)', 'Stape.io', 'GTM Server-Side', 'Facebook Graph API'],
    startingPrice: '$1,800',
    timeline: '1 – 2 weeks'
  },
  {
    id: 'google-conversion-tracking',
    title: 'Google Conversion Tracking & Enhanced Conversions',
    subtitle: 'Enhanced Web & Lead Conversions, Consent Mode v2, and Offline Tracking',
    iconName: 'Target',
    description: 'Maximize Google Ads Smart Bidding accuracy with Enhanced Conversions (hashed customer data), offline CRM conversion imports, dynamic value tracking, and full Google Consent Mode v2 EU compliance.',
    deliverables: [
      'Google Ads Conversion Tracking with Dynamic Values',
      'Enhanced Conversions for Web & CRM Leads',
      'Google Consent Mode v2 (CoMo v2) Implementation',
      'Offline Conversion Tracking (OCT) with gclid / wbraid',
      'Call Tracking & Lead Form Submit Attribution'
    ],
    techStack: ['Google Ads Tag', 'Enhanced Conversions', 'Google Consent Mode v2', 'GTM', 'Google Ads API'],
    startingPrice: '$1,500',
    timeline: '1 – 2 weeks'
  },
  {
    id: 'meta-google-ads',
    title: 'Meta Ads & Google Ads Performance Marketing',
    subtitle: 'High-ROAS paid acquisition, Search, Performance Max, and creative testing systems',
    iconName: 'TrendingUp',
    description: 'Scale profitable customer acquisition through data-backed Meta Ads (Facebook/Instagram) and Google Ads (Search, Performance Max, Shopping, YouTube). We combine algorithmic bidding, audience psychology, and rapid creative iteration.',
    deliverables: [
      'Full-Funnel Campaign Architecture (TOF, MOF, BOF)',
      'Google Performance Max (PMax) Feed & Asset Optimization',
      'High-Intent Google Search Keyword Sculpting',
      'Dynamic Product Ads (DPA) & Catalog Sales',
      'Weekly ROAS Reporting & Creative Fatigue Management'
    ],
    techStack: ['Meta Ads Manager', 'Google Ads', 'Google Merchant Center', 'Canva / Figma', 'Triple Whale / Hyros'],
    startingPrice: '$2,500/mo',
    timeline: 'Ongoing Growth'
  },
  {
    id: 'shopify-web-development',
    title: 'Shopify Web Development & Plus Customization',
    subtitle: 'Custom Liquid themes, headless storefronts, app integrations, and speed optimization',
    iconName: 'ShoppingBag',
    description: 'From bespoke custom Liquid theme development to Shopify Plus checkout extensions and headless Hydrogen architecture. We build high-converting, lightning-fast e-commerce stores designed to maximize AOV and conversion rate.',
    deliverables: [
      'Custom Shopify 2.0 Theme Architecture (Zero Bloat)',
      'Custom Liquid & JSON Template Programming',
      'Shopify Plus Checkout Extensibility & Upsell Blocks',
      'Core Web Vitals & Sub-Second Speed Optimization (90+)',
      'Custom Private App & ERP/CRM API Integration'
    ],
    techStack: ['Shopify Liquid', 'Shopify Plus', 'Hydrogen / React', 'Tailwind CSS', 'Shopify GraphQL API', 'Storefront API'],
    startingPrice: '$3,500',
    timeline: '2 – 5 weeks'
  },
  {
    id: 'custom-code-software',
    title: 'Custom Code Web & Software Development',
    subtitle: 'React 19, Next.js, Node.js, enterprise SaaS platforms, and bespoke software solutions',
    iconName: 'Code2',
    description: 'Full-stack software engineering for high-complexity web platforms, SaaS applications, custom client portals, and bespoke business tools. Engineered with TypeScript, modern frameworks, secure APIs, and cloud databases.',
    deliverables: [
      'Full-Stack Web Applications (React 19, Next.js, Node.js)',
      'Custom SaaS Platforms & Enterprise Admin Portals',
      'REST & GraphQL API Architecture & Microservices',
      'Relational (PostgreSQL) & NoSQL Cloud Databases',
      'DevOps, CI/CD Pipeline & Automated Security Audits'
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js', 'PostgreSQL', 'Express', 'Docker'],
    startingPrice: '$5,000',
    timeline: '4 – 10 weeks'
  }
];

export const AGENCY_PROCESS_STEPS = [
  {
    step: '01',
    name: 'Tracking & Technical Audit',
    duration: 'Phase 1',
    description: 'Deep audit of existing pixels, GTM tags, dataLayer integrity, ad account structure, or codebase architecture.',
    deliverables: ['Tracking Health Scorecard', 'DataLayer Audit Matrix', 'Architecture Blueprint']
  },
  {
    step: '02',
    name: 'Tracking & System Architecture',
    duration: 'Phase 2',
    description: 'Configuring server-side GTM containers, Meta CAPI, Google Enhanced Conversions, and foundational theme/code scaffolding.',
    deliverables: ['Server-Side GTM Setup', 'Consent Mode v2 Setup', 'Custom Theme/Code Skeleton']
  },
  {
    step: '03',
    name: 'Development & Campaign Launch',
    duration: 'Phase 3',
    description: 'Writing bespoke Shopify Liquid/custom code, finalizing ad creatives, setting up audience funnels, and executing live deployment.',
    deliverables: ['Production Deployed Code', 'Live Ad Campaigns & Funnels', 'Event Deduplication Tested']
  },
  {
    step: '04',
    name: 'Data Verification & Scaling',
    duration: 'Phase 4',
    description: 'Verifying 9.0+ EMQ on Meta, monitoring Google Smart Bidding calibration, speed optimization, and ongoing ROAS scaling.',
    deliverables: ['EMQ Verification Report', 'Conversion Uplift Analysis', 'Continuous Optimization SLA']
  }
];

