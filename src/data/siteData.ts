export interface ServiceItem {
  slug: string;
  title: string;
  category:
    | 'Freight Operations'
    | 'Finance & Back Office'
    | 'Conversation & Insight'
    | 'Build & Automate'
    | 'Engineering & Integration';
  description: string;
  whoItsFor: string;
  howWeDeliver: string[];
  whyItMatters: string;
  deliverables: string[];
  timeline: string;
  startingPrice: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  summary: string;
  tags: string[];
  industry: string;
  imageLight: string;
  imageDark: string;
  theme: 'light' | 'dark';
  duration: string;
  teamSize: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
}

export interface DesignProject {
  slug: string;
  title: string;
  category: 'EDI Architecture' | 'TMS / WMS' | 'AI & Forecasting' | 'Modernization' | 'Sustainability';
  likes: string;
  views: string;
  gradient: string;
  accent: string;
  description: string;
  tags: string[];
}

export interface TechItem {
  slug: string;
  name: string;
  category: 'EDI Platform' | 'Backend' | 'Frontend & Mobile' | 'AI & Cloud';
  tagline: string;
  description: string;
  useCases: string[];
}

export interface ExpertiseItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  solutions: string[];
  stats: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
  authorRole: string;
  content: string[];
}

export const SERVICE_MEGA_MENU = [
  {
    category: 'Intake & Pricing Agents',
    href: '/services',
    items: [
      { label: 'Order Creator', href: '/services/email-to-order-agent' },
      { label: 'Document Reader', href: '/services/bol-pod-document-agent' },
      { label: 'Rate Negotiator', href: '/services/intelligent-pricing-engine' },
      { label: 'Capacity Matcher', href: '/services/loadboard-management-agent' },
      { label: 'Freight Audit & Billing', href: '/services/invoice-processing-agent' },
    ],
  },
  {
    category: 'Execution & Channels',
    href: '/services',
    items: [
      { label: 'Dock Scheduler', href: '/services/mobile-development' },
      { label: 'Status Tracker', href: '/services/tracking-exception-management' },
      { label: 'ETA Forecaster', href: '/services/analytics-on-the-fly' },
      { label: 'Voice Assistant', href: '/services/voice-agents' },
      { label: 'Messaging Assistant', href: '/services/chat-bot' },
    ],
  },
  {
    category: 'Platform & Extend',
    href: '/how-we-work',
    items: [
      { label: 'Portal Navigator', href: '/services/rpa-workflow-automation' },
      { label: 'Custom Agent', href: '/services/model-training-document-processing' },
      { label: 'Orchestration Studio', href: '/services/agentic-ai-solutions' },
      { label: 'Platform Architecture', href: '/design-projects' },
    ],
  },
  {
    category: 'Engineering & Stack',
    href: '/expertise',
    items: [
      { label: 'Enterprise Services', href: '/services/enterprise-solutions' },
      { label: 'EDI Services', href: '/services/integration-edi' },
      { label: 'Integration Services', href: '/services/technology-support' },
      { label: 'Solutions by Seat', href: '/expertise' },
      { label: 'TMS, APIs & MCP Stack', href: '/technologies' },
    ],
  },
];

export const HOME_GOAL_CARDS = [
  {
    number: '01',
    title: 'Dispatch by phone tag — Coordinators call, wait and call again to cover one load',
    description:
      'Coordinators call, wait and call again to cover one load. Voice Assistant and Capacity Matcher rank compliant carriers and reach many carriers in parallel.',
    href: '/services/voice-agents',
  },
  {
    number: '02',
    title: 'Documents retyped by hand — Rate cons, PODs and invoices keyed in field by field',
    description:
      'Rate cons, PODs and invoices keyed in field by field. Document Reader extracts structured fields from skewed scans, handwriting and photos automatically.',
    href: '/services/bol-pod-document-agent',
  },
  {
    number: '03',
    title: 'Work stuck in queues — Tenders and updates wait until someone is free',
    description:
      'Tenders and updates wait until someone is free. Every email, call or status change triggers the right Orchestration Studio workflow the moment it arrives.',
    href: '/services/email-to-order-agent',
  },
  {
    number: '04',
    title: 'Disconnected point tools — Every tool solves one step and none of them talk',
    description:
      'Every tool solves one step and none of them talk. Wrap your TMS, ERP, EDI, email, phones and portals in one shared freight model—no migration.',
    href: '/services/technology-support',
  },
];

export const HOME_DESIGN_ITEMS = [
  {
    title: 'Intake & Documents · Order Creator & Document Reader',
    description:
      'Turns rate confirmations, email threads, quotes and spreadsheets into validated TMS-ready loads, while extracting PODs, BOLs, invoices and lumper receipts with field-level accuracy.',
    href: '/services/email-to-order-agent',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-freight-ops.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-freight-ops.svg`,
    visualVariant: 'aiOps' as const,
  },
  {
    title: 'Coverage & Pricing · Rate Negotiator & Capacity Matcher',
    description:
      'Prices incoming tenders from lane history, contracts and market signals, posts open loads, scores carriers on lane fit and compliance, and escalates below-floor deals to a named approver.',
    href: '/services/intelligent-pricing-engine',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-finance-backoffice.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-finance-backoffice.svg`,
    visualVariant: 'financeOps' as const,
  },
  {
    title: 'Execution & Visibility · Dock Scheduler, Status Tracker & ETA Forecaster',
    description:
      'Books and reschedules dock appointments across portals and email, runs telematics-first check calls before dialing drivers, and predicts HOS-aware ETAs to flag delays early.',
    href: '/services/tracking-exception-management',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    visualVariant: 'conversationOps' as const,
  },
  {
    title: 'Channels & Extend · Voice Assistant, Messaging Assistant, Portal Navigator & Custom Agent',
    description:
      'Answers and places natural freight calls, resolves SMS/chat/email threads, operates web portals with no API, and lets you build custom plain-language agents under Guardrail Engine rules.',
    href: '/services/agentic-ai-solutions',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-build-automate.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-build-automate.svg`,
    visualVariant: 'buildAutomate' as const,
  },
];

export const HOME_DEV_ITEMS = [
  {
    title: 'Enterprise Services (2 to 6+ Months)',
    description:
      'Custom TMS modules for order management, load planning, rating, tendering, tracking, freight audit and portals—built with REST APIs, event-driven microservices, React, Node.js, Java Spring Boot, .NET or Python.',
    href: '/services/enterprise-solutions',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-enterprise-solutions.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-enterprise-solutions.svg`,
    visualVariant: 'enterprise' as const,
  },
  {
    title: 'EDI Services (2 Weeks to Ongoing)',
    description:
      'End-to-end X12 & EDIFACT (204, 990, 214, 210, 856, 940, 945) mapping on Cleo, BizTalk, AIS and TIE Kinetix into XML, flat file, CSV or SAP IDoc, plus AS2/AS4/SFTP/API onboarding with AI spec review.',
    href: '/services/integration-edi',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-integration-edi.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-integration-edi.svg`,
    visualVariant: 'edi' as const,
  },
  {
    title: 'Integration Services (6 to 12 Weeks)',
    description:
      'Reusable API-led middleware on webMethods and MuleSoft replacing fifteen fragile point-to-point links across TMS, WMS, ERP, CRM, Carrier Portal and Billing with one clean hub-and-spoke API layer.',
    href: '/services/technology-support',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-tech-support.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-tech-support.svg`,
    visualVariant: 'support' as const,
  },
  {
    title: 'Domain Model, Context Vault & Observability',
    description:
      'Loads, orders, drivers, carriers, stops, equipment and customers modeled as first-class objects across all six lifecycle stages—with Context Vault rules, SSO isolation, and full audit trails.',
    href: '/design-projects',
    imageLight: `${import.meta.env.BASE_URL}img/home/eng-mobile-dev.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/eng-mobile-dev.svg`,
    visualVariant: 'mobile' as const,
  },
];

export const HOME_MAINTENANCE_ITEMS = [
  {
    title: 'TMS Integration · Two-Way Sync Without Migration',
    description:
      'Your TMS stays the source of truth across McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, Revenova, Aljex, Tai TMS, 3G-TM and Rose Rocket—plus DAT, Truckstop, Parade, Highway, Samsara, Motive and project44.',
    href: '/technologies/cdata',
    imageLight: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    visualVariant: 'migration' as const,
  },
  {
    title: 'External APIs & Model Context Protocol (MCP)',
    description:
      'REST endpoints, webhooks and OAuth 2.0 become agent tools—plus bidirectional MCP support and freight enrichment from PC*MILER, Google Maps Platform, FMCSA SAFER and EIA fuel index.',
    href: '/technologies/python-ibm-watsonx',
    imageLight: `${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/plat-x12-standards.svg`,
    visualVariant: 'x12' as const,
  },
  {
    title: 'Communication Channels · Email, Voice, SMS & Chat',
    description:
      'Connect Outlook, Gmail, IMAP/SMTP, your own phone numbers and SMS (with call recording and live transcription), Microsoft Teams, Slack, WhatsApp and web chat—all linked to one load trail.',
    href: '/technologies/react-mobile',
    imageLight: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/ai-conversation-insight.svg`,
    visualVariant: 'x12' as const,
  },
  {
    title: 'Business Platforms · Support, CRM, Billing & BI',
    description:
      'Sync tickets, accounts, invoices and analytics across Zendesk, ServiceNow, Freshdesk, Jira, HubSpot, Salesforce, NetSuite, QuickBooks, Sage Intacct, Triumph Financial, Snowflake, BigQuery and Databricks.',
    href: '/technologies/ruby-on-rails-terraform',
    imageLight: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/plat-legacy-migration.svg`,
    visualVariant: 'migration' as const,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'edi-lifecycle-3pl',
    client: 'US 3PL · EDI Modernization',
    title: 'TIE Kinetix to Cleo EDI Migration Completed a Month Ahead of Schedule',
    summary:
      'Embedded EDI engineers migrated a US 3PL from TIE Kinetix to Cleo a full month early, mapping X12 and EDIFACT 204, 990, 214, 210, 856, 940, and 945 flows into XML, CSV, and ERP IDocs.',
    tags: ['EDI Services', 'Cleo & TIE Kinetix', 'X12 / EDIFACT'],
    industry: 'Third-Party Logistics (3PL)',
    imageLight: `${import.meta.env.BASE_URL}img/home/case-edi-services.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-edi-services.svg`,
    theme: 'light',
    duration: 'Completed 1 month early',
    teamSize: 'Embedded EDI Engineers',
    challenge:
      'A US 3PL trading across dozens of shippers and carriers faced tight cutover deadlines on TIE Kinetix, partner spec mismatches, and manual rekeying bottlenecks whenever 204, 214, or 210 documents failed.',
    solution:
      'Our embedded EDI team audited every partner spec with AI spec gap review, built custom Cleo maps and business rules into XML, flat file, CSV, and SAP IDoc formats, and ran compliance, integration, and load testing before production cutover.',
    results: [
      'Completed the TIE Kinetix to Cleo migration 1 month ahead of schedule',
      'Onboarded AS2, AS4, SFTP, and API trading partners without disrupting live freight',
      'Dropped failed documents and chargebacks with automated acknowledgements',
      'Connected load tenders, status updates, and invoices directly to the TMS hub',
    ],
    stack: ['Cleo', 'TIE Kinetix', 'X12 & EDIFACT', 'AS2 / AS4 / SFTP', 'AI Spec Review'],
  },
  {
    slug: 'erp-wms-tms-integration',
    client: 'Freight Brokerage Desk · Run R-20931',
    title: 'Rate Confirmation to Booked Load L-48291 in 4 Min 12 Sec With 0 Fields Retyped',
    summary:
      'An inbound rate confirmation PDF arrived in dispatch, and Order Creator, Document Reader, Voice Assistant, and Guardrail Engine built, booked, approved, and synced Load L-48291 cleanly.',
    tags: ['Order Creator', 'Voice Assistant', 'Guardrail Engine'],
    industry: 'Freight Brokerage',
    imageLight: `${import.meta.env.BASE_URL}img/home/case-wms-tms-integration.jpg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-wms-tms-integration.jpg`,
    theme: 'light',
    duration: '4 min 12 s end-to-end',
    teamSize: 'Orchestration Studio',
    challenge:
      'Inbound rate confirmations, email quote threads, and broker addenda sat in inbox queues while coordinators played phone tag covering loads and checked margin rules manually.',
    solution:
      'Document Reader extracted 31 fields from the rate confirmation (Kansas City to Dallas, 42,000 lbs, $2,200 linehaul), Capacity Matcher ranked 14 carriers (11 compliant, 92% top fit), Voice Assistant booked the carrier in 2 min 41 s, and Guardrail Engine routed a single 41-second margin approval before TMS sync.',
    results: [
      'Load L-48291 booked end-to-end in 4 min 12 s with 1 human approval and 0 errors',
      '0 fields retyped between PDF email, carrier outreach, and TMS write-back',
      '14 carriers ranked and compliance-checked before Voice Assistant outreach',
      'Full transcript, rate outcome, and audit trace attached directly to the load',
    ],
    stack: ['Order Creator', 'Document Reader', 'Capacity Matcher', 'Voice Assistant', 'Guardrail Engine'],
  },
  {
    slug: 'legacy-edi-modernization',
    client: 'Enterprise Integration · Hub & Spoke',
    title: 'Turning 15 Fragile Point-to-Point Links Into One Clean API Layer',
    summary:
      'Replaced brittle point-to-point scripts across TMS, WMS, ERP, CRM, carrier portal, and billing with one reusable hub-and-spoke API layer delivering two-way sync and zero duplicate writes.',
    tags: ['Integration Services', 'webMethods & MuleSoft', 'Two-Way Sync'],
    industry: 'Transportation & Enterprise Stack',
    imageLight: `${import.meta.env.BASE_URL}img/home/case-legacy-migration.jpg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-legacy-migration.jpg`,
    theme: 'light',
    duration: '6–12 weeks',
    teamSize: 'Integration Architects',
    challenge:
      'Six core systems—TMS, WMS, ERP, CRM, Carrier Portal, and Billing—depended on fifteen brittle point-to-point links that broke whenever any partner field or system changed.',
    solution:
      'Using webMethods and MuleSoft alongside our shared freight model, our engineers mapped loads, orders, stops, carriers, and rates through tagged two-way writes (142 changed records synced in 1.9 seconds with 0 duplicates created).',
    results: [
      'Replaced 15 point-to-point connections with a single hub-and-spoke API layer',
      'Synced 142 changed records across TMS, ERP, CRM, and billing in 1.9 seconds',
      'Swapping TMS platforms becomes a connector change instead of a workflow rewrite',
      'Every read, field mapping, and write-back stays per-record traceable',
    ],
    stack: ['webMethods', 'MuleSoft', 'REST & Webhooks', 'Shared Freight Model', 'OAuth 2.0'],
  },
  {
    slug: 'ai-logistics-forecasting',
    client: 'LTL, Truckload & Warehouse Floor',
    title: '312 BOLs Matched, 142 Check Calls Automated & HOS-Aware ETA Rescheduling',
    summary:
      'Combined Document Reader, Status Tracker, ETA Forecaster, and Dock Scheduler to match 309 of 312 BOLs cleanly, automate telematics check calls, and reschedule late dock slots.',
    tags: ['Document Reader', 'Status Tracker', 'Dock Scheduler'],
    industry: 'LTL, Truckload & Warehousing',
    imageLight: `${import.meta.env.BASE_URL}img/home/case-ai-forecasting.svg`,
    imageDark: `${import.meta.env.BASE_URL}img/home/case-ai-forecasting.svg`,
    theme: 'dark',
    duration: 'Day-one shadow pilot',
    teamSize: 'Agent Fleet',
    challenge:
      'High-volume BOL queues, manual driver check calls, and unexpected HOS or traffic delays created billing corrections, missed dock windows, and rising detention.',
    solution:
      'Document Reader processed 312 incoming BOLs (matching 309 automatically and holding 3 exceptions before billing). Status Tracker ran 186 tracked loads via ELD telematics first (automating 142 check calls with 0 missed check-ins), while ETA Forecaster detected a 14:40 arrival risk and triggered Dock Scheduler to reschedule delivery with 0 manual phone calls.',
    results: [
      '312 BOLs processed with 309 auto-matched, 3 exceptions held, and 0 retyped',
      '142 check calls automated across 186 active loads with 0 missed check-ins',
      '41 customer tracking chats resolved automatically in the same shift window',
      'Proactive delivery dock rescheduling via portal and email with 0 manual calls',
    ],
    stack: ['Document Reader', 'Status Tracker', 'ETA Forecaster', 'Dock Scheduler', 'Messaging Assistant'],
  },
];

export const TESTIMONIALS = [
  {
    id: 'freight-brokers',
    quote:
      'Quote faster, cover more and protect margin on every tender. Price and counter tenders in minutes, rank 14 carriers, let Voice Assistant book loads, automate check calls, and ready PODs same day.',
    name: 'Freight brokers',
    title: 'Rate Negotiator · Capacity Matcher · Voice Assistant · Status Tracker',
    company: '11 tenders worked · 9 covered · 2 sent to a rep',
    rating: 'Brokerage',
    avatar: `${import.meta.env.BASE_URL}img/avatar-1.webp`,
  },
  {
    id: 'truckload-carriers',
    quote:
      'Keep trucks loaded and drivers moving with less office overhead. Pull portal tenders automatically, book pickup appointments, keep status current via ELD and texts, and bill from POD without retyping.',
    name: 'Truckload carriers',
    title: 'Portal Navigator · Order Creator · Status Tracker · ETA Forecaster',
    company: '7 steps · 1 approval · 0 errors (Load L-50117)',
    rating: 'Truckload',
    avatar: `${import.meta.env.BASE_URL}img/avatar-2.webp`,
  },
  {
    id: 'ltl-carriers',
    quote:
      'Handle high shipment volume without growing the back office. Process 312 BOLs cleanly (309 auto-matched, 3 exceptions held), resolve tracking chats instantly, and manage dock appointments.',
    name: 'LTL carriers',
    title: 'Document Reader · Messaging Assistant · ETA Forecaster · Dock Scheduler',
    company: '312 documents · 3 exceptions · 0 retyped',
    rating: 'LTL Freight',
    avatar: `${import.meta.env.BASE_URL}img/avatar-3.webp`,
  },
  {
    id: 'shippers',
    quote:
      'Run procurement, tendering and tracking with fewer manual steps. Release ERP orders into routing-guide tendering, engage backup carriers automatically, track every load, and audit freight invoices.',
    name: 'Shippers',
    title: 'Rate Negotiator · Status Tracker · Document Reader · Messaging Assistant',
    company: '1 ERP order · 2 tenders · 0 manual touches',
    rating: 'Shippers',
    avatar: `${import.meta.env.BASE_URL}img/avatar-4.webp`,
  },
  {
    id: 'warehouses-3pl',
    quote:
      'Coordinate docks, documents and customers across every site. Balance inbound and outbound dock slots, process ASNs, BOLs and packing lists, apply per-site rules, and update clients proactively.',
    name: 'Warehouses and 3PLs',
    title: 'Dock Scheduler · Document Reader · Messaging Assistant · Custom Agent',
    company: '18 dock requests · 2 approvals · 0 calls',
    rating: 'Warehouses',
    avatar: `${import.meta.env.BASE_URL}img/avatar-1.webp`,
  },
];

export const PLATFORM_RATINGS = [
  { name: 'Imaginnovate Group', rating: 'Founded 2013', reviews: 'Visakhapatnam, India · 400+ Developers' },
  { name: 'Logistics Studio Agents', rating: '11 AI Agents', reviews: 'Intake, pricing, execution, voice & portals' },
  { name: 'Enterprise Freight Clients', rating: '6 US Clients', reviews: 'Freight brokers, 3PLs, carriers & shippers' },
  { name: 'EDI Modernization', rating: '1 Month Early', reviews: 'US 3PL TIE Kinetix to Cleo migration' },
];

export const RECOGNITION_BADGES = [
  { org: 'Orchestration Studio', title: '11 Specialized AI Agents', subtitle: 'Intake to Invoice Billing' },
  { org: 'Freight Model', title: 'Two-Way TMS Sync', subtitle: 'Your TMS Stays Source of Truth' },
  { org: 'Guardrail Engine', title: 'Rules Before Autonomy', subtitle: 'Margin Floors & Named Approvers' },
  { org: 'Engineering Services', title: 'EDI, Enterprise & APIs', subtitle: 'Cleo · BizTalk · webMethods · MuleSoft' },
];

export const FAQ_ITEMS = [
  {
    q: 'Do we have to rip and replace our current TMS or ERP to use Logistics Studio?',
    a: 'No. We wrap, never replace. Logistics Studio syncs two-way with McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, Revenova, Aljex, Tai TMS, 3G-TM, Rose Rocket, ERPs, and visibility feeds on one shared freight model—so your TMS remains the source of truth.',
  },
  {
    q: 'How do you keep AI agents from making unauthorized pricing or dispatch commitments?',
    a: 'Rules come before autonomy. The Guardrail Engine enforces margin floors, spend limits, and policy scopes company-wide, per customer, or per site. Any rate or action outside policy automatically pauses and escalates to a named human approver with full load context.',
  },
  {
    q: 'How are new agents rolled out safely onto live freight?',
    a: 'Every deployment starts in shadow mode: agents read your inbox, telematics, and portals, run read-only, and compare recommendations against your team. Once verified, you enable write-back one workflow and one record type at a time.',
  },
  {
    q: 'What if a shipper, carrier, or warehouse dock portal has no API?',
    a: 'Portal Navigator signs into web portals that lack APIs using vaulted credentials under your access policy—pulling new tenders, booking dock appointments, and uploading signed PODs or invoices with every click recorded in the audit log.',
  },
  {
    q: 'Can you also handle our EDI, custom TMS engineering, and middleware integration?',
    a: 'Yes. Beyond the 11-agent platform, our 400+ person Imaginnovate engineering group delivers Enterprise Services (custom TMS modules, APIs, portals), EDI Services (X12 & EDIFACT on Cleo, BizTalk, AIS, TIE Kinetix), and Integration Services (webMethods, MuleSoft).',
  },
  {
    q: 'How are security, multi-tenancy, and operational observability handled?',
    a: 'Trust and Security provides SSO, role-based access control, tenant-isolated data (with an option to run in your own cloud), tagged writes so retries never create duplicates, and an audit log of every run, reasoning trace, tool call, and TMS write-back.',
  },
];

export const EDI_DOCUMENTS_TABLE = [
  { area: 'X12 & EDIFACT Core Sets', docs: '204 (Load Tender), 990 (Tender Response), 214 (Shipment Status), 210 (Freight Invoice), 856 (ASN), 940 (Warehouse Shipping Order), 945 (Warehouse Shipping Advice)' },
  { area: 'EDI Mapping & Engines', docs: 'Cleo, Microsoft BizTalk Server, AIS, TIE Kinetix — mapped to XML, flat file, CSV, or SAP IDoc' },
  { area: 'Transport & Onboarding', docs: 'AS2, AS4, SFTP, and REST/API partner connectivity with AI-assisted spec gap review & compliance/load testing' },
  { area: 'TMS & Load Boards Sync', docs: 'Two-way sync on one freight model: McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, Revenova, Aljex, Tai TMS, 3G-TM, Rose Rocket, DAT, Truckstop, Parade, Highway, RMIS' },
  { area: 'Documents & Channels', docs: 'Rate confirmations, BOLs, PODs, carrier invoices, lumper & detention receipts via Outlook, Gmail, SMS, WhatsApp, Teams, Slack & voice' },
  { area: 'Middleware, APIs & BI', docs: 'webMethods, MuleSoft, Model Context Protocol (MCP), OAuth 2.0, Samsara, Motive, project44, NetSuite, Salesforce, Snowflake, Databricks & Power BI' },
];

export const DESIGN_PROJECTS: DesignProject[] = [
  {
    slug: 'edi-control-tower-dashboard',
    title: 'Orchestration Studio · Live Load Intake Pipeline',
    category: 'EDI Architecture',
    likes: 'Load L-48291',
    views: '4m 12s',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 55%, #1368f6 100%)',
    accent: '#1368f6',
    description:
      'Composable workflow graph triggered by load.created, emails, calls, or webhooks: Document Reader extracts fields, validator checks TMS rules, Voice Assistant handles coverage, and Guardrail Engine pauses below-floor rates for a named human approver.',
    tags: ['Orchestration Studio', 'Event Triggers', 'Human Approval'],
  },
  {
    slug: 'tms-load-tender-portal',
    title: 'Rate Negotiator & Capacity Matcher Desk',
    category: 'TMS / WMS',
    likes: '14 Ranked',
    views: '92% Fit',
    gradient: 'linear-gradient(135deg, #002ca0 0%, #1368f6 60%, #f2652f 100%)',
    accent: '#f2652f',
    description:
      'Prices incoming spot and contract tenders from lane history and Context Vault agreements ($2,640 quoted, $2,310 carrier cost, 12.5% margin), verifies insurance and authority, and hands compliant carrier shortlists to outreach.',
    tags: ['Rate Negotiator', 'Capacity Matcher', 'Guardrail Engine'],
  },
  {
    slug: 'wms-asn-automation',
    title: 'Dock Scheduler & Multi-Site Receiving Flow',
    category: 'TMS / WMS',
    likes: '18 Slots',
    views: '0 Calls',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 70%, #edad4f 100%)',
    accent: '#edad4f',
    description:
      'Coordinates facility portals, email requests, and ASN/BOL matching across sites—balancing 18+ inbound requests, rescheduling automatically when ETAs shift, and holding conflicts cleanly for supervisor sign-off.',
    tags: ['Dock Scheduler', 'Document Reader', '3PL & Warehouse'],
  },
  {
    slug: 'biztalk-to-cloud-migration',
    title: 'Hub-and-Spoke API Middleware & EDI Core',
    category: 'Modernization',
    likes: '15 → 1',
    views: '1.9s Sync',
    gradient: 'linear-gradient(135deg, #081c54 0%, #1368f6 55%, #002ca0 100%)',
    accent: '#1368f6',
    description:
      'Replaces 15 brittle point-to-point links between TMS, WMS, ERP, CRM, Carrier Portal, and Billing with one reusable hub-and-spoke API layer on webMethods or MuleSoft, paired with Cleo & BizTalk EDI.',
    tags: ['webMethods', 'MuleSoft', 'Cleo & BizTalk'],
  },
  {
    slug: 'watsonx-freight-forecasting',
    title: 'Load 9991 · Six-Stage Lifecycle & ETA Forecaster',
    category: 'AI & Forecasting',
    likes: '186 Loads',
    views: 'HOS Aware',
    gradient: 'linear-gradient(135deg, #081c54 0%, #002ca0 45%, #eb3d4a 100%)',
    accent: '#eb3d4a',
    description:
      'First-class freight domain model tracking Loads, Orders, Drivers, Carriers, Stops, Equipment, and Customers from Tendered to Closed—combining live ELD position, remaining driver HOS, traffic, and weather.',
    tags: ['ETA Forecaster', 'Status Tracker', 'Freight Model'],
  },
  {
    slug: 'supply-chain-emissions-tracker',
    title: 'Observability · Activity Stream & Trust Audit Trail',
    category: 'Sustainability',
    likes: '100%',
    views: 'Audited',
    gradient: 'linear-gradient(135deg, #002ca0 0%, #1368f6 55%, #edad4f 100%)',
    accent: '#edad4f',
    description:
      'Autonomous never means opaque: streams every agent run, reasoning trace, voice recording/transcript, policy change, and tagged TMS write-back into one searchable compliance record.',
    tags: ['Trust & Security', 'Context Vault', 'Audit Trail'],
  },
];

export const TECHNOLOGIES: TechItem[] = [
  {
    slug: 'biztalk-server',
    name: 'Microsoft BizTalk, AIS & EDI Mapping',
    category: 'EDI Platform',
    tagline: 'Custom EDI maps, business rules, and validations into XML, flat file, CSV, and SAP IDoc',
    description:
      'Enterprise EDI mapping and orchestration for shippers, 3PLs, brokers, and carriers trading X12 and EDIFACT documents across dozens of partner specs.',
    useCases: [
      'X12 & EDIFACT 204, 990, 214, 210, 856, 940, and 945 maps',
      'Translating EDI cleanly into XML, flat file, CSV, or SAP IDoc',
      'AI-assisted partner spec review to catch mapping gaps before go-live',
      'Automated compliance, integration, and load testing pipelines',
    ],
  },
  {
    slug: 'cleo',
    name: 'Cleo Integration Cloud & TIE Kinetix',
    category: 'EDI Platform',
    tagline: 'Partner onboarding across AS2, AS4, SFTP, and API with proven zero-downtime migrations',
    description:
      'End-to-end EDI operations and platform migrations—including completing a US 3PL TIE Kinetix to Cleo migration a full month ahead of schedule.',
    useCases: [
      'Full partner scoping, connectivity, certification, and go-live',
      'AS2, AS4, SFTP, and API protocol management and key rotation',
      'Production transaction monitoring and exception resolution',
      'Managed EDI support freeing internal teams from daily ticket triage',
    ],
  },
  {
    slug: 'ibm-sterling',
    name: 'webMethods & MuleSoft Integration',
    category: 'EDI Platform',
    tagline: 'Reusable API-led middleware replacing tangled point-to-point scripts',
    description:
      'Turns fifteen brittle point-to-point connections across TMS, WMS, ERP, CRM, Carrier Portals, and Billing into one governable hub-and-spoke API layer.',
    useCases: [
      'Integration architecture assessments and reusable API design',
      'Managed webMethods and MuleSoft integration pipelines',
      'Cross-system workflow automation spanning finance, warehouse, and dispatch',
      'Tagged writes and safe retry logic preventing duplicate records',
    ],
  },
  {
    slug: 'cdata',
    name: 'TMS Platforms & Shared Freight Model',
    category: 'EDI Platform',
    tagline: 'Two-way sync across McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, and more',
    description:
      'Agents never rip and replace your core TMS. Every TMS, load board, and visibility feed maps onto one shared freight model while your TMS remains the source of truth.',
    useCases: [
      'TMS: McLeod, Alvys, TMW, Trimble, MercuryGate, Turvo, Revenova, Aljex, Tai TMS, 3G-TM, Rose Rocket',
      'Load Boards & Compliance: DAT, Truckstop, Parade, Highway, RMIS, MyCarrierPackets, Carrier Assure',
      'Shadow-mode read/compare verification before enabling record write-back',
      'Per-record lineage across loads, orders, stops, carriers, and rates',
    ],
  },
  {
    slug: 'java-spring-boot',
    name: 'Java Spring Boot, .NET & Node.js',
    category: 'Backend',
    tagline: 'Custom TMS modules, REST APIs, and event-driven microservices at freight scale',
    description:
      'Backend engineering for order management, load planning, rating, tendering, tracking, freight audit, and external partner portals tailored to how your desk works.',
    useCases: [
      'Event-driven webhooks and REST microservices connecting TMS, WMS, and ERP',
      'High-throughput billing packet assembly and freight audit engines',
      'Safe idempotent write-backs with retries and backoff handling',
      'Document generation pipelines for PODs, BOLs, and customer invoices',
    ],
  },
  {
    slug: 'python-ibm-watsonx',
    name: 'Python, External APIs & MCP Tools',
    category: 'AI & Cloud',
    tagline: 'Agent execution, Model Context Protocol (MCP) in both directions, and freight enrichment',
    description:
      'Python-powered document extraction, predictive ETA modeling, Guardrail Engine enforcement, and bidirectional MCP tool connectivity with vaulted credentials.',
    useCases: [
      'Model Context Protocol (MCP): call internal tools or expose Logistics Studio as an MCP server',
      'REST, Webhooks, and scoped OAuth 2.0 with rotated, vaulted credentials',
      'Freight enrichment via PC*MILER, Google Maps Platform, FMCSA SAFER, and EIA fuel price index',
      'Document parsing for skewed scans, phone photos, handwriting, and stamps',
    ],
  },
  {
    slug: 'react-mobile',
    name: 'React, Voice, SMS & Messaging Channels',
    category: 'Frontend & Mobile',
    tagline: 'Role-based freight portals wired to Outlook, Gmail, Teams, Slack, WhatsApp, and phone numbers',
    description:
      'Custom React web applications and real-time voice/messaging channels where every call transcript, driver text, and inbox thread attaches straight to the load trail.',
    useCases: [
      'Email triggers via Outlook, Gmail, IMAP, and SMTP shared inboxes',
      'Voice & SMS on your own phone numbers with call recording & live transcription',
      'Team and driver messaging via Microsoft Teams, Slack, WhatsApp, and Web chat',
      'Clean human hand-offs with full thread, load, and margin context intact',
    ],
  },
  {
    slug: 'ruby-on-rails-terraform',
    name: 'Telematics, Cloud & Business Platforms',
    category: 'AI & Cloud',
    tagline: 'Samsara, Motive, project44, NetSuite, Salesforce, Zendesk, Snowflake, and Databricks',
    description:
      'Connects visibility feeds, service desks, CRMs, finance/factoring tools, and enterprise BI warehouses so freight work and back-office systems stay in step.',
    useCases: [
      'Telematics & Visibility: Samsara, Motive, Geotab, Omnitracs, Platform Science, project44, FourKites, Macropoint',
      'Support & CRM: Zendesk, ServiceNow, Freshdesk, Jira, Intercom, HubSpot, Salesforce, Pipedrive, Dynamics 365, Zoho CRM',
      'Finance & Factoring: NetSuite, QuickBooks, Sage Intacct, Bill.com, Triumph Financial, RTS Financial',
      'Data & BI: Snowflake, BigQuery, Databricks, Power BI, Looker, Workato, Zapier',
    ],
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    slug: '3pls-freight-forwarders',
    name: 'Freight Brokers & 3PLs',
    tagline: 'Quote faster, cover more loads, protect margin, and clear check calls automatically',
    description:
      'Rate Negotiator, Capacity Matcher, Voice Assistant, and Status Tracker automate the repetitive half of brokerage and 3PL dispatch so reps focus on customer relationships and hard exceptions.',
    solutions: [
      'Price spot tenders from lane history & counter carriers within margin floors (below-floor paused for human approval)',
      'Post open loads to DAT/Truckstop, rank 14+ carriers on lane fit & compliance, and book via Voice Assistant',
      'Run telematics-first check calls and send proactive customer status updates without manual dialing',
      'Assemble POD and invoice packets same-day as documents arrive in dispatch inboxes',
    ],
    stats: '11 tenders worked → 9 covered, 2 escalated cleanly',
  },
  {
    slug: 'warehouse-operators',
    name: 'Warehouses & Multi-Site 3PLs',
    tagline: 'Coordinate docks, receiving paperwork, and client rules across every facility',
    description:
      'Dock Scheduler, Document Reader, Messaging Assistant, and Custom Agents balance inbound/outbound dock windows, match ASNs to POs, and keep warehouse clients updated automatically.',
    solutions: [
      'Request, confirm, and balance pickup and delivery dock appointments across portals and email',
      'Auto-reschedule dock windows when ETA Forecaster flags incoming trailer delays',
      'Extract ASNs, BOLs, packing lists, and lumper receipts and match them directly to orders',
      'Enforce site capacity, hours, and per-client communication rules inside Context Vault',
    ],
    stats: '18 dock requests → 16 auto-confirmed, 2 conflicts held',
  },
  {
    slug: 'truckload-ltl-carriers',
    name: 'Truckload & LTL Carriers',
    tagline: 'Keep trucks loaded, drivers moving, and high-volume BOL back offices lean',
    description:
      'Portal Navigator, Order Creator, Document Reader, Status Tracker, and Messaging Assistant cut manual portal swiveling, driver check-in overhead, and high-volume BOL bottlenecks.',
    solutions: [
      'Pull tenders automatically from shipper web portals with zero APIs and build TMS-ready loads',
      'Combine ELD pings and SMS driver check-ins to update statuses and adjust ETAs live',
      'Match hundreds of LTL BOLs in batch (e.g., 309 of 312 auto-matched; hold only real exceptions)',
      'Answer high-volume tracking questions via SMS, chat, and email around the clock',
    ],
    stats: '312 BOLs matched → 3 exceptions flagged, 0 retyped',
  },
  {
    slug: 'retail-supply-chain',
    name: 'Shippers & Enterprise Supply Chain',
    tagline: 'Automate ERP order release, routing-guide tendering, visibility, and freight audit',
    description:
      'Connect ERP, TMS, EDI, and finance workflows so orders tender through routing guides automatically, backups engage on declines, and every carrier invoice is audited against contracted rates.',
    solutions: [
      'Release ERP orders straight into automated routing-guide carrier tendering (204 / 990)',
      'Escalate declines to backup carriers automatically and pause spot buys for team approval',
      'Track every active shipment on one unified model and notify customers before delays land',
      'Audit carrier invoices, detention, and lumper charges against Context Vault rate agreements',
    ],
    stats: '1 ERP order → 2 automated tenders, 0 manual touches',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'edi-strategy-assessment-guide',
    title: 'From TIE Kinetix to Cleo a Month Early: Modernizing EDI Without Disrupting Freight',
    category: 'EDI Services',
    date: 'February 18, 2026',
    readTime: '6 min read',
    excerpt:
      'How embedded EDI engineers paired AI spec gap review with Cleo mapping to finish a US 3PL migration ahead of schedule and eliminate rekeying.',
    author: 'Krishna Vattipalli',
    authorRole: 'Founder & CEO, Logistics Studio',
    content: [
      'Shippers, 3PLs, brokers, and carriers trade with dozens of partners—and every partner arrives with its own transaction rules, delimiters, and AS2, AS4, SFTP, or API requirements.',
      'During an enterprise engagement for a US 3PL, our embedded EDI engineers migrated active X12 and EDIFACT workflows (204, 990, 214, 210, 856, 940, 945) from TIE Kinetix onto Cleo—and delivered the full cutover a month ahead of schedule.',
      'By using AI to review partner implementation guides upfront, teams spot missing qualifiers and edge-case validations before testing even begins. Combined with XML, flat file, CSV, and SAP IDoc bridges into TMS and ERP systems, failed documents and chargebacks drop immediately.',
    ],
  },
  {
    slug: 'phased-biztalk-cleo-migration',
    title: 'Replacing 15 Fragile Point-to-Point Links With One Hub-and-Spoke API Layer',
    category: 'Modernization',
    date: 'January 29, 2026',
    readTime: '5 min read',
    excerpt:
      'Why wrapping TMS, WMS, ERP, CRM, and billing in one API-led integration layer turns platform swaps into simple connector changes.',
    author: 'Logistics Studio Engineering',
    authorRole: 'Integration Services Team',
    content: [
      'A typical mid-to-large freight operator runs at least six core systems: TMS, WMS, ERP, CRM, carrier portal, and billing. Connected point-to-point, that quickly turns into fifteen brittle custom integrations.',
      'When every system talks directly to every other system, changing one field format or onboarding a new partner creates cascading regressions. Our Integration Services team replaces that tangle with a reusable API layer built on webMethods, MuleSoft, and REST/Webhook microservices.',
      'With tagged writes and one shared freight model underneath, retries never create duplicates and swapping a TMS becomes a single connector update rather than a company-wide rewrite.',
    ],
  },
  {
    slug: 'eliminating-rekeying-wms-tms',
    title: 'A Rate Con Arrives. Nobody Touches It. Inside Run R-20931',
    category: 'TMS / WMS',
    date: 'February 10, 2026',
    readTime: '5 min read',
    excerpt:
      'Tracing Load L-48291 from a dispatch inbox PDF to a compliant carrier booking and TMS sync in 4 minutes and 12 seconds.',
    author: 'Logistics Studio Product',
    authorRole: 'Orchestration Studio',
    content: [
      'Most freight desks spend their day moving context between emails, PDFs, portals, phones, and TMS screens rather than moving freight. We built Orchestration Studio to run that routine work end to end.',
      'In Run R-20931 for Load L-48291 (Kansas City to Dallas, 42,000 lbs, $2,200 linehaul), Document Reader extracted 31 fields at 09:00:19, Order Creator validated required TMS rules at 09:00:31, Capacity Matcher ranked 14 carriers, and Voice Assistant booked coverage in natural phone conversation.',
      'Because the margin fell below the configured lane floor in Guardrail Engine, the workflow paused and pinged a named approver—who signed off 41 seconds later, completing the entire load in 4 minutes and 12 seconds with zero fields retyped.',
    ],
  },
  {
    slug: 'applied-ai-freight-warehousing',
    title: 'Rules Before Autonomy: Modeling Freight Properly and Rolling Out Agents in Shadow Mode',
    category: 'AI & Data Science',
    date: 'February 24, 2026',
    readTime: '6 min read',
    excerpt:
      'Why AI chatbots bolted onto a TMS fail in freight, and how first-class load state, Context Vault rules, and read-only shadow runs make agents dependable.',
    author: 'Logistics Studio Architecture',
    authorRole: 'Imaginnovate Group',
    content: [
      'Freight is stateful, regulated, and unforgiving of hallucinations. An autonomous agent cannot guess at weight, margin floors, hours of service, or dock appointment windows.',
      'That is why Logistics Studio models Orders, Loads, Drivers, Carriers, Stops, Equipment, and Customers as first-class objects across a six-stage lifecycle—from Tendered and Built through Covered, Dispatched, In Transit, and Closed.',
      'Every deployment begins in shadow mode: agents run read-only against live tenders and compare outcomes with your dispatchers. Only after your team trusts the trace, transcript, and Guardrail Engine limits does write-back turn on one record type at a time.',
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  {
    slug: 'email-to-order-agent',
    title: 'Order Creator',
    category: 'Freight Operations',
    description:
      'Builds a dispatchable load from a rate confirmation, an email thread, or a customer spreadsheet quote, then validates and writes it straight to your TMS.',
    whoItsFor:
      'Brokers, carriers, and 3PL dispatch desks buried under rate confirmation PDFs, email quote edits, and multi-stop addenda.',
    howWeDeliver: [
      'Rate confirmations: Document Reader extracts stops, weights, references, and linehaul from any layout or scan, and Order Creator shapes a TMS-ready load.',
      'Email threads: Picks up quotes, stop changes, and reply-all edits straight from Outlook, Gmail, or shared dispatch inboxes.',
      'Quotes & spreadsheets: Parses broker sheets, portal downloads, and multi-stop addenda without manual copy-paste.',
      'Validation first: Checks all required TMS and Context Vault fields before write-back—holding incomplete items cleanly for human review.',
    ],
    whyItMatters:
      'The dispatch inbox stops being a typing queue—Load L-48291 built from email to TMS with 0 fields retyped and every source page attached.',
    deliverables: ['Inbox & PDF Intake Workflow', 'TMS Field Validator', 'Two-Way TMS Sync'],
    timeline: 'Shadow mode in days',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'bol-pod-document-agent',
    title: 'Document Reader',
    category: 'Finance & Back Office',
    description:
      'Reads BOLs, PODs, rate confirmations, carrier invoices, lumper receipts, and customs forms with field-level accuracy—even skewed scans, handwriting, and phone photos.',
    whoItsFor:
      'Billing, audit, LTL back-office, and warehouse receiving teams matching high volumes of freight paperwork against live loads.',
    howWeDeliver: [
      'Any freight document: Extracts structured fields from BOLs, PODs, delivery receipts, carrier invoices, lumper/detention receipts, insurance certs, and customs forms.',
      'Messy inputs welcome: Accurately reads crooked scans, driver phone photos from the dock, stamps, and handwritten signatures.',
      'Automatic load matching: Uses reference numbers, lanes, dates, and Context Vault history to attach every document to its load.',
      'Exception flagging before billing: Flags shortages, OSD damages, missing signatures, and rate mismatches before an invoice goes out.',
    ],
    whyItMatters:
      'Billing starts the same day—for example matching 309 of 312 LTL BOLs automatically while holding only the 3 real exceptions for review.',
    deliverables: ['Document Extraction Pipeline', 'Auto Load Matcher', 'Billing Packet & Exception Queue'],
    timeline: 'Shadow mode in days',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'intelligent-pricing-engine',
    title: 'Rate Negotiator',
    category: 'Freight Operations',
    description:
      'Prices incoming spot and contract tenders from lane history, contracts, and market signals, counters carriers within Guardrail Engine floors, and escalates outliers.',
    whoItsFor:
      'Freight brokerage pricing desks, carrier sales teams, and shippers managing rapid spot quoting and multi-round carrier counteroffers.',
    howWeDeliver: [
      'Fast lane quoting: Prices incoming tenders in minutes using your lane history, Context Vault contract rates, and market inputs.',
      'Policy-bound counters: Handles multi-round email, chat, or voice negotiation while strictly enforcing your margin floors and spend limits.',
      'Multi-channel execution: Replies cleanly across email threads, chat, and Voice Assistant with the full quote history linked to the tender.',
      'Named human sign-off: Automatically pauses below-floor deals or strategic accounts for a named approver before committing.',
    ],
    whyItMatters:
      'More tenders get answered before they go cold, margin rules apply consistently on every load, and reps focus on key accounts.',
    deliverables: ['Lane & Contract Pricing Model', 'Margin Guardrail Policies', 'Multi-Round Counter Engine'],
    timeline: '2–3 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'loadboard-management-agent',
    title: 'Capacity Matcher',
    category: 'Freight Operations',
    description:
      'Posts open loads to load boards, scores and ranks carriers on lane fit, equipment, rating, and compliance, and hands the best shortlist to Voice and Messaging outreach.',
    whoItsFor:
      'Carrier coverage reps and brokerage dispatch desks racing to cover open freight safely across preferred networks and load boards.',
    howWeDeliver: [
      'Automated board posting: Publishes open loads across DAT, Truckstop, Parade, and private boards and collects inbound offers.',
      'Smart carrier ranking: Scores historical lane performance, equipment fit, past reliability, and target rate across preferred and historic carriers.',
      'Always-on compliance checks: Verifies insurance, authority, and vetting status via Highway, RMIS, MyCarrierPackets, Carrier Assure, and FMCSA SAFER.',
      'Seamless outreach hand-off: Passes ranked shortlists (e.g., 14 carriers ranked, 11 compliant, 92% top fit) directly to Voice Assistant and Messaging Assistant.',
    ],
    whyItMatters:
      'Loads cover in minutes instead of hours with verified compliant carriers—even outside core office hours.',
    deliverables: ['Load Board Integrations', 'Compliance Screening Rules', 'Carrier Outreach Handoff'],
    timeline: '2–3 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'mobile-development',
    title: 'Dock Scheduler',
    category: 'Freight Operations',
    description:
      'Books, confirms, and reschedules pickup and delivery appointments across facility portals, email, and phone—keeping dock windows aligned when ETAs shift.',
    whoItsFor:
      '3PL warehouses, brokers, shippers, and truckload fleets spending hours booking dock times in portals or paying detention for missed slots.',
    howWeDeliver: [
      'Facility portal automation: Signs into shipper and consignee appointment sites cleanly without needing manual coordinator logins.',
      'Email & phone coordination: Sends structured slot requests and confirms times where no scheduling portal exists.',
      'Live ETA rescheduling: Listens to ETA Forecaster and Status Tracker signals to reschedule delivery appointments proactively when trucks run late.',
      'Instant TMS write-back: Syncs confirmed pickup and delivery windows (and any reschedule history) directly to the load record.',
    ],
    whyItMatters:
      'Zero appointment chasing, balanced inbound/outbound dock doors, fewer missed windows, and sharply lower detention claims.',
    deliverables: ['Portal & Email Scheduler', 'ETA Trigger Hookup', 'TMS Appointment Sync'],
    timeline: '2–4 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'tracking-exception-management',
    title: 'Status Tracker',
    category: 'Freight Operations',
    description:
      'Runs telematics-first shipment tracking across ELD and GPS feeds, automates voice and SMS check calls only when data is missing, and sends proactive updates.',
    whoItsFor:
      'Check-call teams, customer service desks, and carrier/broker operations managing active in-transit loads across multiple visibility providers.',
    howWeDeliver: [
      'Telematics first: Pulls live pings from Samsara, Motive, Geotab, Omnitracs, Platform Science, project44, FourKites, and Macropoint before calling anyone.',
      'Automated check calls: Places natural Voice Assistant calls or driver SMS check-ins when ELD pings go stale.',
      'Proactive customer notifications: Sends milestone arrivals, departures, and delay notifications before customers call asking "where is my load?".',
      'Early exception routing: Flags late, stopped, or off-route trailers immediately to the assigned coordinator with full load history.',
    ],
    whyItMatters:
      'Frees the check-call desk—automating 142+ check calls out of 186 loads with 0 missed check-ins so humans handle exceptions only.',
    deliverables: ['Telematics & Visibility Hub', 'Automated Check-Call Loop', 'Exception Routing Rules'],
    timeline: '1–2 weeks to shadow',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'analytics-on-the-fly',
    title: 'ETA Forecaster',
    category: 'Conversation & Insight',
    description:
      'Predicts shipment arrival times from live ELD position, remaining driver hours of service (HOS), traffic, weather, and lane history—and triggers rescheduling early.',
    whoItsFor:
      'Operations leaders, dock planners, and account managers who need accurate delay detection before delivery windows are missed.',
    howWeDeliver: [
      'HOS-aware predictive ETAs: Combines live GPS coordinates, remaining driver drive time, live traffic, weather radar, PC*MILER routing, and historical lane speeds.',
      'Early delay detection: Scores schedule risk hours ahead of planned arrival (e.g., 13:00 planned vs. 14:40 predicted) and surfaces High-Risk loads.',
      'Autonomous downstream actions: Triggers Dock Scheduler to push appointments and Messaging Assistant to notify customers automatically.',
      'Full run observability: Streams every trace, prediction input, and write-back into the live platform activity log.',
    ],
    whyItMatters:
      'Customers hear about delays from you with a rescheduled solution already booked—never after the dock window has already passed.',
    deliverables: ['HOS & Weather ETA Model', 'Delay Risk Alerts', 'Dock Scheduler Trigger'],
    timeline: '2–3 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'voice-agents',
    title: 'Voice Assistant',
    category: 'Conversation & Insight',
    description:
      'Answers and places inbound and outbound phone calls with carriers, drivers, and customers in natural conversation—on your own numbers—and writes outcomes back to your TMS.',
    whoItsFor:
      'Freight desks overwhelmed by carrier booking calls, overnight driver check-ins, and inbound customer status inquiries.',
    howWeDeliver: [
      'Natural freight conversation: Understands accents, background cab noise, interruptions, MC numbers, lane rates, and freight jargon.',
      'Parallel outbound outreach: Calls dozens of Capacity Matcher carriers or drivers at once instead of one coordinator at a time.',
      'Guardrails & warm hand-off: Escalates seamlessly to a live rep with summary and transcript whenever a call leaves approved bounds.',
      'Structured TMS write-back: Logs audio recording, live transcription, agreed rate (e.g., booked at $2,310 in 2m 41s), and status straight onto the load.',
    ],
    whyItMatters:
      'Every inbound and outbound call is answered 24/7—nights, weekends, and peak hours—without adding headcount.',
    deliverables: ['Own-Number Voice Routing', 'Carrier Booking & Check-Call Scripts', 'Transcript & TMS Sync'],
    timeline: '2–3 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'chat-bot',
    title: 'Messaging Assistant',
    category: 'Conversation & Insight',
    description:
      'Handles SMS, email, web chat, WhatsApp, Microsoft Teams, and Slack conversations with full load, customer, and Context Vault awareness.',
    whoItsFor:
      'Driver support, LTL customer service, and shared dispatch inboxes handling repetitive "arrive/depart" texts and tracking inquiries.',
    howWeDeliver: [
      'Every freight channel: Unified handling across SMS, driver messaging, Outlook/Gmail, web chat, WhatsApp, Teams, and Slack.',
      'Load & rule context: Knows every stop, reference number, customer SLA, and site policy before replying.',
      'Actions, not just replies: Updates load statuses, attaches driver POD photos, and triggers Dock Scheduler changes directly.',
      'Clean human hand-off: Routes sensitive or complex threads to a person in 40 seconds or less with full history preserved.',
    ],
    whyItMatters:
      'Inbox and SMS threads stop waiting in queues—delivering instant answers while team members see only what needs human judgment.',
    deliverables: ['Omnichannel Connector Setup', 'Load-Aware Response Rules', 'Zendesk / Intercom Escalation'],
    timeline: '1–2 weeks to pilot',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'rpa-workflow-automation',
    title: 'Portal Navigator',
    category: 'Build & Automate',
    description:
      'Signs into shipper, carrier, and facility web portals that have no API—pulling new tenders, booking slots, and uploading documents on schedule under vaulted credentials.',
    whoItsFor:
      'Operations teams wasting hours daily swiveling between closed customer tender portals, carrier invoice sites, and warehouse dock calendars.',
    howWeDeliver: [
      'API-free portal automation: Navigates multi-step shipper, carrier, and facility web portals like an experienced coordinator.',
      'Bidirectional portal work: Pulls open tenders into Order Creator and uploads signed PODs, BOLs, and carrier invoices automatically.',
      'Vaulted security & audit: Uses least-privilege stored credentials with rotation policies and records every click and submission.',
      'Scheduled portal sweeps: Checks partner portals on your schedule so urgent tenders are never missed overnight.',
    ],
    whyItMatters:
      'Eliminates swivel-chair work across 9+ partner portals with 0 manual errors and a 100% traceable execution log.',
    deliverables: ['Target Portal Workflows', 'Vaulted Credential Setup', 'Scheduled Sweep Engine'],
    timeline: '2–3 weeks per portal set',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'model-training-document-processing',
    title: 'Custom Agent',
    category: 'Build & Automate',
    description:
      'Build an agent tailored in plain language for the workflow unique to your operation—running on the same Orchestration Studio, Context Vault, and Guardrail Engine.',
    whoItsFor:
      'Freight operators with specialized claims intake, detention disputes, customs exceptions, or multi-step customer-specific workflows.',
    howWeDeliver: [
      'Plain-language design: Describe how your desk handles the workflow today and co-design the steps with our engineering team.',
      'Shared platform foundation: Uses the same freight data model, Context Vault memory, external APIs, and MCP tools as our core fleet.',
      'Safe shadow rollout: Runs read-only and compares outputs against your team before write-back is enabled.',
      'Full ownership & evolution: Update triggers, approvals, and policies cleanly as your customer contracts and lanes evolve.',
    ],
    whyItMatters:
      'Automates the long tail of company-specific processes without buying another point tool or building a brittle script.',
    deliverables: ['Custom Workflow Specification', 'Guardrail & Approval Policy', 'Shadow-Verified Agent'],
    timeline: '2–4 weeks',
    startingPrice: 'Scoped with Pilot',
  },
  {
    slug: 'agentic-ai-solutions',
    title: 'Orchestration Studio & Platform',
    category: 'Build & Automate',
    description:
      'Not a chatbot bolted onto a TMS: Orchestration Studio, Context Vault, Guardrail Engine, and Trust & Security coordinate all eleven agents end to end.',
    whoItsFor:
      'VP Operations, CTOs, and logistics leaders seeking one governable agentic platform from tender intake through invoice settlement.',
    howWeDeliver: [
      'Orchestration Studio: Visual, composable workflows triggered by emails, calls, webhooks, or schedules—with branching, loops, and idempotent retries.',
      'Context Vault: Feeds contracts, rate agreements, customer/site rules, and operational memory of past loads to every agent automatically.',
      'Guardrail Engine: Enforces hard spend/margin limits and pauses risky actions for named human approvers with full policy change history.',
      'Trust & Security: SSO, role-based access control, tenant isolation (or run-in-your-cloud option), and complete step-by-step audit logs.',
    ],
    whyItMatters:
      'Absorbs routine freight execution across your stack while keeping your people in charge of customer relationships and judgment calls.',
    deliverables: ['Workflow Orchestration', 'Context Vault & Guardrails', 'SSO, Isolation & Audit Logs'],
    timeline: '2–4 weeks to first live workflow',
    startingPrice: 'Platform / Pilot Engagement',
  },
  {
    slug: 'invoice-processing-agent',
    title: 'Freight Audit & Billing Automation',
    category: 'Finance & Back Office',
    description:
      'Audits carrier invoices, lumper fees, and detention receipts against Context Vault rate agreements, matches signed POD packets, and syncs clean bills to ERP and factoring.',
    whoItsFor:
      'Shipper freight audit desks, 3PL billing teams, and brokerage AP/AR departments dealing with overcharges and delayed invoicing.',
    howWeDeliver: [
      'Automated invoice audit: Compares carrier 210 EDI and emailed PDF invoices directly against contracted linehaul and approved accessorials.',
      'Accessorial capture: Extracts lumper receipts, detention notes, and stop-off approvals so recoverable charges actually get billed.',
      'Same-day packet assembly: Links signed PODs, BOLs, and rate confirmations automatically inside your billing system.',
      'ERP & factoring sync: Pushes clean records and audit exceptions directly to NetSuite, QuickBooks, Sage Intacct, Bill.com, Triumph, or RTS Financial.',
    ],
    whyItMatters:
      'Catches overcharges automatically, accelerates cash flow with same-day billing packets, and stops accessorial leakage.',
    deliverables: ['Rate & Accessorial Audit Rules', 'Billing Packet Builder', 'ERP & Factoring Sync'],
    timeline: '2–4 weeks',
    startingPrice: 'Part of Platform / Pilot',
  },
  {
    slug: 'enterprise-solutions',
    title: 'Enterprise Services',
    category: 'Engineering & Integration',
    description:
      'Custom TMS modules, REST APIs, event-driven microservices, and web applications engineered for brokers, 3PLs, shippers, and carriers.',
    whoItsFor:
      'Logistics companies whose off-the-shelf software no longer fits their operating model, rating logic, or customer portal requirements.',
    howWeDeliver: [
      'Custom TMS modules: Engineer bespoke order management, load planning, rating, tendering, tracking, freight audit, and partner portal modules.',
      'APIs & microservices: Architect REST APIs and event-driven microservices for real-time data flow across TMS, WMS, ERP, and carrier networks.',
      'Modern web applications: Build responsive applications in React and Node.js backed by Java Spring Boot, .NET, or Python.',
      'Documents & dashboards: Automate POD, BOL, and invoice generation with role-based operational dashboards for every team seat.',
    ],
    whyItMatters:
      'You get production software shaped around your operation, shipped by 400+ Imaginnovate engineers who already speak freight.',
    deliverables: ['Custom TMS Modules', 'Web Portals & REST APIs', 'Cloud Infrastructure'],
    timeline: '2 to 6+ months',
    startingPrice: 'Project or Dedicated Team',
  },
  {
    slug: 'integration-edi',
    title: 'EDI Services',
    category: 'Engineering & Integration',
    description:
      'End-to-end X12 and EDIFACT EDI—from partner onboarding and custom mapping on Cleo, BizTalk, AIS, or TIE Kinetix to testing and managed production support.',
    whoItsFor:
      'Shippers, 3PLs, brokers, and carriers trading high volumes with trading partners that each enforce unique specs and transport protocols.',
    howWeDeliver: [
      'Core transaction sets: Implement X12 and EDIFACT flows including 204, 990, 214, 210, 856, 940, and 945 end to end.',
      'Maps & business rules: Build maps, validations, and rules on Cleo, BizTalk, AIS, and TIE Kinetix—translating cleanly into XML, flat file, CSV, or SAP IDoc.',
      'AI-accelerated onboarding: Scope, configure AS2, AS4, SFTP, or API connectivity, test, and certify partners using AI spec review to catch gaps early.',
      'Testing & 24/7 monitoring: Execute compliance, integration, and load tests followed by active transaction monitoring in production.',
    ],
    whyItMatters:
      'New trading partners go live weeks faster, chargebacks and failed transmissions plummet, and nobody rekeys what EDI already delivered.',
    deliverables: ['Partner Onboarding & Maps', 'ERP / WMS / TMS Bridges', 'Managed EDI Support'],
    timeline: '2 weeks to ongoing',
    startingPrice: 'Project or Managed Service',
  },
  {
    slug: 'technology-support',
    title: 'Integration Services',
    category: 'Engineering & Integration',
    description:
      'Reusable API-led middleware on webMethods and MuleSoft—plus external API and MCP connectivity—that unites TMS, WMS, ERP, and partner systems into one clean flow.',
    whoItsFor:
      'Logistics enterprises running six or more core systems connected by fragile point-to-point scripts that break on every update.',
    howWeDeliver: [
      'Assess & design: Audit current point-to-point scripts and design a clean hub-and-spoke API integration layer.',
      'Build & manage: Implement and run middleware pipelines on platforms such as webMethods, MuleSoft, REST webhooks, and OAuth 2.0.',
      'Cross-system automation: Automate processes spanning TMS, WMS, ERP, CRM, billing, data warehouses, and bidirectional MCP servers.',
      'Modernize & support: Monitor interfaces, handle safe retries without duplicates, and evolve integrations as platforms change.',
    ],
    whyItMatters:
      'One reliable hub-and-spoke API layer replaces fifteen brittle links—lowering maintenance cost and making every new system or TMS swap simple.',
    deliverables: ['Integration Architecture', 'API & Middleware Build', 'Ongoing Managed Support'],
    timeline: '6 to 12 weeks',
    startingPrice: 'Project or Managed Service',
  },
];
