export const BRAND = {
  name: 'AIVEXEL',
  tagline: 'Intelligent Automation. Engineered for Growth.',
  summary:
    'A global AI engineering and automation company helping organizations turn repetitive manual work into clear, reliable, human-controlled systems.',
};

export const HERO_PILLARS = [
  'Business-first outcomes',
  'Your team stays in control',
  'Works with your tools',
  'Built to be reliable',
];

export const SERVICES = [
  {
    slug: 'ai-agents',
    code: '01',
    shortTitle: 'AI Agents',
    title: 'AI Agents & Intelligent Assistants',
    headline: 'Intelligent assistants,',
    headlineAccent: 'built for real work.',
    eyebrow: 'SERVICE 01',
    summary:
      'Focused AI assistants for customer support, internal knowledge access, everyday business tasks, and inbound lead qualification—always grounded in your approved information and guided by human review.',
    heroDescription:
      'We design practical AI agents that read incoming requests, pull accurate answers from your company knowledge, gather structured details, and hand sensitive decisions cleanly to your team.',
    businessOutcomes: [
      'Faster, more consistent responses without increasing manual workload',
      'Staff spend less time reading long threads or searching internal files',
      'Every escalated request arrives with key facts summarized clearly',
    ],
    technicalCapabilities: [
      'Grounded retrieval restricted to approved policies, guides, and records',
      'Structured extraction turning free-text messages into clean operational data',
      'Rule-based guardrails, approval queues, and confidence-based human handoff',
    ],
    deliverables: [
      'Production AI assistant scoped to a defined business role',
      'Connected approved knowledge base with update instructions',
      'Human escalation rules and review workflow',
      'Scenario test suite and plain-language operating guide',
    ],
    problemStatement:
      'Growing teams lose substantial time replying to recurring questions, searching scattered internal documents, and manually sorting incoming messages before anyone can take real action. Generic chat widgets rarely connect cleanly to internal rules, leading to vague answers and extra review work.',
    approachStatement:
      'AIVEXEL builds task-specific assistants grounded strictly in verified company information. Each assistant operates within clear boundaries, extracts structured details consistently, and escalates complex, sensitive, or ambiguous requests to a human operator with complete context attached.',
    capabilities: [
      {
        index: '01',
        title: 'Customer support agents',
        description:
          'Respond to common questions about services, policies, hours, and status requests using approved information, while passing nuanced or sensitive issues directly to support staff.',
      },
      {
        index: '02',
        title: 'Knowledge-base assistants',
        description:
          'Give employees instant, source-linked answers across internal SOPs, onboarding guides, product documentation, and company policies without digging through shared drives.',
      },
      {
        index: '03',
        title: 'Internal business assistants',
        description:
          'Help operational teams summarize long threads, draft routine internal updates, prepare meeting briefs, and check required fields across recurring processes.',
      },
      {
        index: '04',
        title: 'Lead qualification agents',
        description:
          'Review new enquiries, ask concise follow-up questions to fill missing context, score intent against your rules, and prepare a clear brief for the sales team.',
      },
    ],
    implementationApproach: [
      {
        step: '01',
        title: 'Scope & knowledge curation',
        detail:
          'Define the assistant’s exact responsibilities, review the internal documents it is permitted to reference, and agree on topics that must always route to a person.',
      },
      {
        step: '02',
        title: 'Boundary & workflow design',
        detail:
          'Separate deterministic business rules from language reasoning, specify required output fields, and map approval checkpoints before building.',
      },
      {
        step: '03',
        title: 'Build & scenario validation',
        detail:
          'Connect approved knowledge sources and test realistic customer messages, edge cases, missing details, and escalation triggers alongside your team.',
      },
      {
        step: '04',
        title: 'Monitored rollout & handoff',
        detail:
          'Launch under clear review controls, monitor real conversations for accuracy, and deliver straightforward guides for updating knowledge over time.',
      },
    ],
    illustrativeWorkflow: {
      title: 'Illustrative workflow: Inbound enquiry & support triage',
      caption: 'Representative example showing how an assistant coordinates with human review. No client data or external AI service is depicted.',
      steps: [
        {
          stage: 'Input',
          label: 'Customer submits a message',
          detail: 'An email or web enquiry arrives asking about service availability and pricing criteria.',
        },
        {
          stage: 'Retrieve',
          label: 'Assistant checks approved guides',
          detail: 'Pulls only verified policy facts and confirms whether required details (location, timeline, scope) are present.',
        },
        {
          stage: 'Decide',
          label: 'Follows escalation rule',
          detail: 'Standard information is drafted cleanly; custom requests or sensitive topics are flagged for human review.',
        },
        {
          stage: 'Output',
          label: 'Team reviews or sends',
          detail: 'A structured summary and draft response appear in the review queue with full conversation history attached.',
        },
      ],
    },
    guardrails: [
      'Grounded strictly in approved company documentation to prevent invented facts',
      'Explicit refusal and escalation rules for sensitive, legal, or policy-exception queries',
      'Configurable human approval before sending outbound replies or updating records',
      'Transparent record showing which sources informed every drafted response',
    ],
    integrationSurface: [
      'Email & helpdesk inboxes',
      'Internal documents & knowledge bases',
      'CRM & contact records',
      'Website enquiry forms & chat',
      'Team escalation channels',
      'Operator review queues',
    ],
    visualType: 'agents',
  },
  {
    slug: 'workflow-automation',
    code: '02',
    shortTitle: 'Workflow Automation',
    title: 'Business Workflow Automation',
    headline: 'Connected operations,',
    headlineAccent: 'without manual handoffs.',
    eyebrow: 'SERVICE 02',
    summary:
      'Automate repetitive tasks, coordinate multi-step processes across tools, integrate business APIs, and keep daily operations running reliably with clear alerts.',
    heroDescription:
      'We replace fragile spreadsheets and repetitive copy-pasting with observable, dependable workflows designed around the exact way your teams move work from start to finish.',
    businessOutcomes: [
      'Significant reduction in manual data entry across everyday operations',
      'Fewer errors and missed handoffs between departments',
      'Consistent processes and clearer visibility into operational status',
    ],
    technicalCapabilities: [
      'Event-driven multi-step orchestration spanning webhooks, REST APIs, and schedules',
      'Field validation, duplicate prevention, and safe retry handling',
      'Structured exception alerts and automated operational reporting',
    ],
    deliverables: [
      'End-to-end workflow automation across agreed applications',
      'Validation, duplicate-protection, and failure-alert configuration',
      'Automated summary digest or operational reporting view',
      'Workflow map, ownership notes, and recovery guide',
    ],
    problemStatement:
      'As organizations grow, manual coordination quietly becomes a hidden bottleneck. Staff spend hours copying details between forms, emails, spreadsheets, billing systems, and task boards—creating delays, duplicate records, and blind spots whenever a step is missed.',
    approachStatement:
      'We map every trigger, decision branch, and handoff, then connect the applications you already use into modular workflows. Every automation includes input validation, duplicate protection, safe failure pauses, and clear alerts so your team stays informed without babysitting scripts.',
    capabilities: [
      {
        index: '01',
        title: 'Repetitive task automation',
        description:
          'Eliminate manual copying, renaming, filing, formatting, and notification chores across forms, emails, shared folders, and internal spreadsheets.',
      },
      {
        index: '02',
        title: 'Multi-step workflow orchestration',
        description:
          'Coordinate ordered sequences with conditional routing, approvals, parallel tasks, and timed follow-ups across multiple teams and tools.',
      },
      {
        index: '03',
        title: 'Application and API integrations',
        description:
          'Connect cloud apps, internal databases, scheduling platforms, and back-office systems reliably so records remain synchronized everywhere.',
      },
      {
        index: '04',
        title: 'Automated business processes',
        description:
          'Streamline recurring end-to-end routines—from client onboarding and document intake to invoicing handoffs and weekly operational summaries.',
      },
    ],
    implementationApproach: [
      {
        step: '01',
        title: 'Process audit & mapping',
        detail:
          'Document how the workflow runs today, trace where information is re-entered manually, and isolate failure points worth automating first.',
      },
      {
        step: '02',
        title: 'Logic & exception design',
        detail:
          'Define trigger events, required fields, branching conditions, duplicate checks, and who receives an alert if an external app is unavailable.',
      },
      {
        step: '03',
        title: 'Integration & edge-case testing',
        detail:
          'Build modular steps and verify behavior with missing values, duplicate submissions, delayed responses, and unexpected formats.',
      },
      {
        step: '04',
        title: 'Deployment & documentation',
        detail:
          'Enable clear run histories, establish ownership for alerts, and deliver concise documentation explaining every step of the flow.',
      },
    ],
    illustrativeWorkflow: {
      title: 'Illustrative workflow: New client onboarding handoff',
      caption: 'Representative multi-step flow connecting intake, documentation, and internal task coordination.',
      steps: [
        {
          stage: 'Trigger',
          label: 'Approved proposal recorded',
          detail: 'Status change triggers the onboarding workflow automatically without waiting for manual emails.',
        },
        {
          stage: 'Validate',
          label: 'Required details verified',
          detail: 'Checks contact details, project scope, and duplicate records before creating downstream items.',
        },
        {
          stage: 'Orchestrate',
          label: 'Workspace & tasks created',
          detail: 'Prepares shared folders, creates onboarding tasks for delivery, and queues a welcome checklist.',
        },
        {
          stage: 'Monitor',
          label: 'Summary & alert logged',
          detail: 'Posts a concise confirmation to the team channel—or pauses and flags the exact missing item if anything fails.',
        },
      ],
    },
    guardrails: [
      'Duplicate-prevention checks stop repeated emails, tasks, or invoices from firing twice',
      'Safe pause-and-alert behavior whenever required information is missing or an API times out',
      'Realistic staging tests completed prior to enabling live operations',
      'Clear ownership notes so teams can inspect, pause, or update any step safely',
    ],
    integrationSurface: [
      'Email & intake forms',
      'Calendars & scheduling tools',
      'Cloud drives & document stores',
      'Project & task boards',
      'Accounting & back-office APIs',
      'Spreadsheets & reporting tools',
    ],
    visualType: 'workflow',
  },
  {
    slug: 'crm-automation',
    code: '03',
    shortTitle: 'CRM & Sales',
    title: 'CRM & Sales Automation',
    headline: 'Pipeline clarity,',
    headlineAccent: 'from first enquiry to close.',
    eyebrow: 'SERVICE 03',
    summary:
      'Capture and qualify inbound leads, keep CRM records accurate and synchronized, automate pipeline progression, and run timely follow-up workflows.',
    heroDescription:
      'Transform fragmented contact lists and missed reminders into a clean, trustworthy sales operation where every opportunity has a transparent score, clear owner, and timely next step.',
    businessOutcomes: [
      'Sales teams prioritize qualified, high-intent enquiries immediately',
      'Fewer warm leads stalled by delayed or forgotten follow-ups',
      'Consistent pipeline visibility across marketing, sales, and account delivery',
    ],
    technicalCapabilities: [
      'Explainable, weighted lead qualification with one-click manual overrides',
      'Bi-directional CRM synchronization, deduplication, and field normalization',
      'Automated stage transitions, task assignment, and follow-up sequencing',
    ],
    deliverables: [
      'Clean CRM schema and field governance specification',
      'Automated lead capture, scoring, and owner routing flow',
      'Duplicate check and data synchronization rules',
      'Pipeline stage checklists and follow-up workflow templates',
    ],
    problemStatement:
      'When enquiries arrive from multiple forms, referrals, and inboxes without structure, CRM databases quickly fill with duplicates, missing context, and stale deals. Teams lose trust in pipeline reports and miss timely follow-up opportunities.',
    approachStatement:
      'We build CRM automation on disciplined data hygiene and transparent qualification logic. Every inbound lead is captured cleanly, scored using inspectable criteria you control, assigned automatically, and supported by timely follow-up prompts.',
    capabilities: [
      {
        index: '01',
        title: 'Lead capture and qualification',
        description:
          'Consolidate enquiries from websites, referrals, and messages into a consistent record, then score fit, urgency, and clarity using clear criteria.',
      },
      {
        index: '02',
        title: 'CRM data synchronization',
        description:
          'Keep contacts, company records, notes, and statuses aligned across marketing tools, forms, calendars, and sales systems while catching duplicates.',
      },
      {
        index: '03',
        title: 'Sales pipeline automation',
        description:
          'Assign owners automatically, update deal stages reliably, generate handoff briefs, and trigger checklists whenever an opportunity progresses.',
      },
      {
        index: '04',
        title: 'Follow-up workflows',
        description:
          'Ensure high-priority leads trigger immediate outreach tasks while earlier-stage enquiries receive structured, respectful nurture reminders.',
      },
    ],
    implementationApproach: [
      {
        step: '01',
        title: 'CRM & funnel audit',
        detail:
          'Review current contact fields, duplicate patterns, pipeline stages, and where leads commonly stall between enquiry and outreach.',
      },
      {
        step: '02',
        title: 'Qualification rules design',
        detail:
          'Define transparent scoring weights (budget, timeline, enquiry clarity, source), routing logic, and manual override permissions.',
      },
      {
        step: '03',
        title: 'Sync & workflow build',
        detail:
          'Connect intake sources to the CRM, implement deduplication safeguards, and automate owner assignment and follow-up reminders.',
      },
      {
        step: '04',
        title: 'Team adoption & tuning',
        detail:
          'Walk sales operators through the scoring breakdown and adjust thresholds carefully as real pipeline patterns emerge.',
      },
    ],
    illustrativeWorkflow: {
      title: 'Illustrative workflow: Inbound lead qualification & routing',
      caption: 'Representative flow matching the interactive /demo tool available on this website.',
      steps: [
        {
          stage: 'Capture',
          label: 'New enquiry arrives',
          detail: 'Form or referral details are normalized and checked against existing CRM contacts for duplicates.',
        },
        {
          stage: 'Qualify',
          label: 'Transparent score calculated',
          detail: 'Weighted criteria evaluate budget fit, target timeline, clarity of need, and enquiry source.',
        },
        {
          stage: 'Assign',
          label: 'Routed to the right queue',
          detail: 'High-priority enquiries notify sales immediately; mid-tier and exploratory leads enter structured queues.',
        },
        {
          stage: 'Follow up',
          label: 'Human review & next action',
          detail: 'Assigned owner reviews the context, can override the tier anytime, and logs the next follow-up step.',
        },
      ],
    },
    guardrails: [
      'Every priority score shows an itemized breakdown—never an unexplainable label',
      'Sales operators can override calculated tiers while preserving audit visibility',
      'Potential duplicate merges are flagged carefully instead of destructively overwriting records',
      'Strict separation between raw submitted messages and curated reporting fields',
    ],
    integrationSurface: [
      'CRM & sales platforms',
      'Website & campaign forms',
      'Booking & calendar links',
      'Email outreach & inbox sync',
      'Internal notification channels',
      'Pipeline reporting views',
    ],
    visualType: 'crm',
  },
  {
    slug: 'customer-experience-automation',
    code: '04',
    shortTitle: 'Customer Experience',
    title: 'Customer Experience Automation',
    headline: 'Responsive service,',
    headlineAccent: 'with human empathy intact.',
    eyebrow: 'SERVICE 04',
    summary:
      'Automate enquiry handling, appointment workflows, timely customer communication, and seamless human handoff whenever personal care matters most.',
    heroDescription:
      'Give customers prompt, organized responses across every touchpoint—without forcing them into frustrating bots. Routine logistics move smoothly while people handle nuanced conversations.',
    businessOutcomes: [
      'Consistent, timely communication from first enquiry through scheduling',
      'Less back-and-forth coordination required to book or confirm requests',
      'Smoother escalations so customers never repeat themselves to your team',
    ],
    technicalCapabilities: [
      'Multi-channel enquiry intake, topic classification, and missing-detail prompts',
      'Calendar-aware appointment scheduling, confirmation, and reminder orchestration',
      'Sentiment- and urgency-aware routing with full conversation summaries',
    ],
    deliverables: [
      'Automated enquiry sorting and first-response workflow',
      'Appointment request, confirmation, and reminder flow',
      'Approved customer communication templates and rules',
      'Escalation triggers and human handoff summary layout',
    ],
    problemStatement:
      'Customers expect quick, clear answers when reaching out to ask a question or book an appointment. When front-desk or support teams are overloaded, messages wait, appointment details take multiple rounds to confirm, and urgent issues get buried inside routine queues.',
    approachStatement:
      'We pair organized automation with clear human boundaries. Routine enquiry intake, detail collection, confirmations, and reminders run smoothly—while sensitive, frustrated, or unusual requests move immediately to a real person with a crisp summary attached.',
    capabilities: [
      {
        index: '01',
        title: 'Automated enquiry handling',
        description:
          'Capture incoming messages across email, forms, and chat, identify the request type, gather missing details politely, and acknowledge receipt promptly.',
      },
      {
        index: '02',
        title: 'Appointment workflows',
        description:
          'Streamline booking requests, availability checks, confirmations, rescheduling updates, and pre-appointment reminders with fewer manual calls.',
      },
      {
        index: '03',
        title: 'Customer communication',
        description:
          'Deliver consistent, accurate status updates, next-step instructions, and post-visit follow-ups aligned strictly with your brand tone and approved policies.',
      },
      {
        index: '04',
        title: 'Human handoff and escalation',
        description:
          'Detect urgent, sensitive, or repeated issues early and route them straight to a specialist alongside full context so the customer never starts over.',
      },
    ],
    implementationApproach: [
      {
        step: '01',
        title: 'Customer journey mapping',
        detail:
          'Trace how enquiries arrive, where delays occur during scheduling or replies, and which moments require personal human attention.',
      },
      {
        step: '02',
        title: 'Communication & tone guidelines',
        detail:
          'Approve exact policy boundaries, confirmation messages, required intake questions, and escalation thresholds with your service leads.',
      },
      {
        step: '03',
        title: 'Channel & calendar wiring',
        detail:
          'Connect inboxes, forms, scheduling tools, and escalation queues, then validate end-to-end flows with realistic customer requests.',
      },
      {
        step: '04',
        title: 'Review & continuous refinement',
        detail:
          'Monitor recurring customer questions and handoff feedback so templates and documentation stay clear and helpful.',
      },
    ],
    illustrativeWorkflow: {
      title: 'Illustrative workflow: Enquiry to confirmed appointment',
      caption: 'Representative multi-location or service-business customer journey with built-in human escalation.',
      steps: [
        {
          stage: 'Enquiry',
          label: 'Customer sends a request',
          detail: 'Message arrives requesting an appointment or asking a service question.',
        },
        {
          stage: 'Triage',
          label: 'Topic & completeness checked',
          detail: 'Identifies service type and preferred timing; requests any missing required field politely.',
        },
        {
          stage: 'Coordinate',
          label: 'Booking flow or escalation',
          detail: 'Routine bookings receive scheduling options and reminders; sensitive or special cases escalate immediately.',
        },
        {
          stage: 'Handoff',
          label: 'Team receives clean context',
          detail: 'Staff see the summarized request, contact info, and prior messages in one place before replying.',
        },
      ],
    },
    guardrails: [
      'Never provides unapproved medical, legal, financial, or policy commitments',
      'Urgent or frustrated messages bypass automation and alert a human immediately',
      'Teams retain full control to edit, approve, or take over any active conversation',
      'Recurring question insights help improve customer FAQs cleanly over time',
    ],
    integrationSurface: [
      'Shared email & support inboxes',
      'Helpdesk & ticketing platforms',
      'Calendar & booking systems',
      'Web enquiry & intake forms',
      'Team escalation channels',
      'Approved FAQ & policy guides',
    ],
    visualType: 'support',
  },
  {
    slug: 'custom-ai-engineering',
    code: '05',
    shortTitle: 'Custom AI Engineering',
    title: 'Custom AI Engineering & Integrations',
    headline: 'Tailored AI systems,',
    headlineAccent: 'engineered for longevity.',
    eyebrow: 'SERVICE 05',
    summary:
      'Build custom AI-powered applications, RAG and knowledge systems, reliable LLM integrations, and secure backend and third-party connections tailored to your architecture.',
    heroDescription:
      'When off-the-shelf automation reaches its limits, AIVEXEL engineers clean, maintainable AI software, retrieval pipelines, and integration layers your organization owns completely.',
    businessOutcomes: [
      'Solves proprietary operational requirements without rigid software compromises',
      'Unifies internal knowledge and legacy systems inside modern AI workflows',
      'Long-term technical ownership, clear documentation, and predictable behavior',
    ],
    technicalCapabilities: [
      'Custom web applications, operator consoles, and modular backend APIs',
      'Document ingestion, chunking, indexing, and citation-backed RAG pipelines',
      'Provider-agnostic LLM integration layers with typed schemas and evaluation checks',
    ],
    deliverables: [
      'Architecture specification, data flow diagram, and API contracts',
      'Custom AI application, RAG pipeline, or integration service',
      'Automated test coverage covering core and failure scenarios',
      'Clean repository, deployment runbook, and engineering handoff',
    ],
    problemStatement:
      'Complex organizations often outgrow off-the-shelf tools quickly. Proprietary data formats, legacy internal systems, access-control requirements, and large document libraries demand disciplined software engineering rather than fragile chains of quick scripts.',
    approachStatement:
      'We architect modular, maintainable systems with clear interfaces between business logic, retrieval pipelines, model providers, and third-party APIs. Every layer is structured for transparency, testing, security boundaries, and straightforward internal ownership.',
    capabilities: [
      {
        index: '01',
        title: 'Custom AI-powered applications',
        description:
          'Design and build tailored web tools, internal operator dashboards, review consoles, and specialized workflow interfaces around your exact operational needs.',
      },
      {
        index: '02',
        title: 'RAG and knowledge systems',
        description:
          'Engineer document ingestion, parsing, indexing, and grounded retrieval pipelines so teams can query large internal libraries accurately with source attribution.',
      },
      {
        index: '03',
        title: 'LLM integrations',
        description:
          'Embed language models cleanly into existing products and workflows using structured outputs, fallback logic, evaluation checks, and interchangeable provider adapters.',
      },
      {
        index: '04',
        title: 'Backend and third-party integrations',
        description:
          'Connect legacy databases, custom REST/GraphQL APIs, authentication layers, and external SaaS platforms through reliable, documented service middleware.',
      },
    ],
    implementationApproach: [
      {
        step: '01',
        title: 'Architecture & specification',
        detail:
          'Establish data contracts, access boundaries, retrieval strategy, evaluation criteria, and operational requirements prior to implementation.',
      },
      {
        step: '02',
        title: 'Modular engineering',
        detail:
          'Build decoupled adapters for knowledge stores, model APIs, and third-party systems so future upgrades stay isolated and manageable.',
      },
      {
        step: '03',
        title: 'Evaluation & edge-case testing',
        detail:
          'Validate retrieval relevance, structured output integrity, error recovery, and malformed input handling against representative test sets.',
      },
      {
        step: '04',
        title: 'Documentation & ownership transfer',
        detail:
          'Deliver clean source repositories, operational runbooks, and structured walkthroughs so your internal team can extend the system independently.',
      },
    ],
    illustrativeWorkflow: {
      title: 'Illustrative workflow: Private knowledge & RAG pipeline',
      caption: 'Representative architecture for grounded internal Q&A with source traceability and access boundaries.',
      steps: [
        {
          stage: 'Ingest',
          label: 'Documents parsed & indexed',
          detail: 'Approved policies, manuals, and records are normalized, chunked cleanly, and indexed with source metadata.',
        },
        {
          stage: 'Retrieve',
          label: 'Permission-aware lookup',
          detail: 'A user query fetches only relevant passages within defined document scope and access boundaries.',
        },
        {
          stage: 'Synthesize',
          label: 'Structured LLM response',
          detail: 'The model generates a grounded answer constrained to retrieved context and emits explicit source references.',
        },
        {
          stage: 'Verify',
          label: 'Operator inspection & feedback',
          detail: 'Users inspect cited passages directly in the console and flag gaps to keep internal documentation sharp.',
        },
      ],
    },
    guardrails: [
      'Least-privilege access patterns separating internal data sources and user roles',
      'Provider-agnostic LLM adapters prevent rigid lock-in to a single vendor',
      'Structured output validation, fallback states, and clear error logging',
      'Comprehensive technical documentation and handoff guides for full ownership',
    ],
    integrationSurface: [
      'Custom REST & GraphQL APIs',
      'SQL, document & vector stores',
      'Enterprise authentication layers',
      'Internal operator web consoles',
      'Cloud services & containers',
      'Automated test & staging pipelines',
    ],
    visualType: 'engineering',
  },
];

export const INDUSTRIES = [
  {
    slug: 'professional-services',
    code: '01',
    name: 'Professional Services & Consulting',
    summary:
      'Advisory firms, legal practices, accounting teams, and agencies managing client enquiries, proposals, document reviews, and ongoing project coordination.',
    challenges: [
      'Manual intake sorting and slow initial responses to project enquiries',
      'Repeatedly chasing missing documents, intake forms, and onboarding items',
      'Time-consuming preparation of recurring client status updates and briefs',
    ],
    solutions: [
      'Lead qualification agents and transparent CRM priority scoring',
      'Automated onboarding checklists and document collection workflows',
      'Internal knowledge assistants over past templates, policies, and SOPs',
    ],
    applications: [
      'Sorting inbound consultation requests by scope, budget, and timeline',
      'Generating structured pre-meeting briefs from submitted enquiry notes',
      'Keeping proposals, contracts, and project kickoff tasks synchronized',
    ],
    improvements: [
      'More consistent first responses without overloading senior staff',
      'Fewer manual handoffs between business development and delivery teams',
      'Clearer visibility across active enquiries and onboarding progress',
    ],
    recommendedServices: ['crm-automation', 'workflow-automation', 'ai-agents'],
  },
  {
    slug: 'healthcare-clinics',
    code: '02',
    name: 'Healthcare & Clinics',
    summary:
      'Dental practices, specialty clinics, and wellness groups coordinating appointment enquiries, patient communication, and front-desk workflows across locations.',
    challenges: [
      'Front-desk staff tied up answering recurring hours, location, and policy questions',
      'Incomplete appointment requests requiring repeated follow-up calls',
      'Keeping enquiries organized across multiple practitioners or clinic branches',
    ],
    solutions: [
      'Automated enquiry handling that collects preferred dates and location upfront',
      'Appointment confirmation, rescheduling, and reminder workflows',
      'Strict human escalation for any clinical, urgent, or sensitive question',
    ],
    applications: [
      'Drafting consistent replies to common administrative and booking questions',
      'Preparing structured intake summaries before reception staff call back',
      'Routing location-specific enquiries straight to the right front-desk team',
    ],
    improvements: [
      'Calmer front-desk operations with fewer repetitive phone interruptions',
      'More complete scheduling requests before staff engage directly',
      'Full human oversight maintained over every patient-facing clinical matter',
    ],
    recommendedServices: ['customer-experience-automation', 'ai-agents', 'workflow-automation'],
  },
  {
    slug: 'ecommerce-retail',
    code: '03',
    name: 'E-commerce & Retail',
    summary:
      'Online brands and multi-channel retailers balancing high volumes of customer questions, order inquiries, returns, and supplier coordination.',
    challenges: [
      'Repetitive shipping, sizing, return policy, and order-status tickets piling up',
      'Urgent or damaged-order issues buried inside routine support queues',
      'Disconnected product, order, and customer data across separate platforms',
    ],
    solutions: [
      'Policy-grounded customer support agents and ticket triage workflows',
      'Automated return intake and priority specialist escalation',
      'Connected reporting and data sync workflows across storefront and support tools',
    ],
    applications: [
      'Drafting verified answers for shipping timelines and return eligibility',
      'Collecting order numbers and photos automatically before specialist review',
      'Summarizing recurring product or fulfillment questions for operations leads',
    ],
    improvements: [
      'Faster handling of everyday order questions during peak demand',
      'Support specialists spend more time resolving complex or damaged orders',
      'Clearer feedback loops between customer support and merchandising teams',
    ],
    recommendedServices: ['customer-experience-automation', 'workflow-automation', 'custom-ai-engineering'],
  },
  {
    slug: 'real-estate',
    code: '04',
    name: 'Real Estate',
    summary:
      'Brokerages, property management teams, and development groups handling buyer, seller, and tenant enquiries alongside maintenance coordination.',
    challenges: [
      'Enquiries arriving across listing portals, email, and web forms in inconsistent formats',
      'Slow routing to the appropriate agent, region, or property manager',
      'Manual tracking of viewing requests, maintenance issues, and vendor updates',
    ],
    solutions: [
      'Unified lead capture, qualification, and instant CRM assignment',
      'Automated viewing-request and follow-up scheduling workflows',
      'Structured maintenance ticket triage and vendor handoff orchestration',
    ],
    applications: [
      'Matching incoming property enquiries to the responsible agent automatically',
      'Sending timely viewing confirmations and collecting availability preferences',
      'Categorizing tenant maintenance messages and tracking resolution stages',
    ],
    improvements: [
      'Cleaner CRM pipelines with fewer duplicate or overlooked enquiries',
      'Faster coordination across agents, tenants, owners, and contractors',
      'Consistent follow-up sequences for both urgent buyers and long-term prospects',
    ],
    recommendedServices: ['crm-automation', 'workflow-automation', 'customer-experience-automation'],
  },
  {
    slug: 'financial-business-services',
    code: '05',
    name: 'Financial & Business Services',
    summary:
      'Advisory firms, corporate service providers, and back-office operations handling structured intake, compliance documentation, and recurring reporting.',
    challenges: [
      'High administrative overhead checking forms and supporting records manually',
      'Strict accuracy requirements leaving little room for unreviewed outputs',
      'Data spread across spreadsheets, email attachments, and legacy systems',
    ],
    solutions: [
      'Human-in-the-loop document intake and field validation workflows',
      'Private RAG and knowledge systems grounded in approved internal policies',
      'Auditable middleware integrations bridging legacy records and modern apps',
    ],
    applications: [
      'Checking client onboarding packets for missing required information',
      'Helping internal staff locate exact policy clauses with source references',
      'Preparing standardized weekly or monthly operational summary drafts',
    ],
    improvements: [
      'More reliable, traceable record preparation prior to human sign-off',
      'Less repetitive manual verification across compliance and admin teams',
      'Stronger governance with clear approval gates and review histories',
    ],
    recommendedServices: ['custom-ai-engineering', 'workflow-automation', 'ai-agents'],
  },
  {
    slug: 'technology-saas',
    code: '06',
    name: 'Technology & SaaS',
    summary:
      'Product companies and B2B software teams scaling inbound qualification, customer onboarding, technical support triage, and internal tooling.',
    challenges: [
      'Unstructured demo and sales enquiries slowing down go-to-market teams',
      'Product and support staff interrupted by repeat documentation questions',
      'Internal tools needing reliable LLM integrations and clean API connectors',
    ],
    solutions: [
      'Automated CRM qualification, enrichment, and sales handoff pipelines',
      'RAG-powered assistants grounded in product docs and engineering guides',
      'Custom AI-powered applications, provider adapters, and operator consoles',
    ],
    applications: [
      'Scoring demo requests transparently and assigning accounts by segment',
      'Helping customers and teams query technical docs with cited references',
      'Embedding structured LLM extraction and review workflows into internal apps',
    ],
    improvements: [
      'Repeatable, inspectable sales and onboarding handoffs across teams',
      'Fewer interruptions for engineers answering recurring internal questions',
      'Modular AI infrastructure your engineering team owns and extends directly',
    ],
    recommendedServices: ['custom-ai-engineering', 'ai-agents', 'crm-automation'],
  },
  {
    slug: 'education-training',
    code: '07',
    name: 'Education & Training',
    summary:
      'Training providers, academies, and educational organizations coordinating admissions enquiries, student onboarding, course logistics, and support.',
    challenges: [
      'Seasonal surges of programme, schedule, and enrollment enquiries',
      'Manual follow-ups keeping applicants informed through multi-step registration',
      'Repeating the same administrative answers across cohorts and instructors',
    ],
    solutions: [
      'Knowledge-base assistants trained strictly on approved course handbooks',
      'Automated admissions enquiry routing, onboarding, and reminder flows',
      'Structured communication workflows with clear staff escalation paths',
    ],
    applications: [
      'Answering programme structure, date, and prerequisite questions consistently',
      'Guiding prospective learners through registration checklists step by step',
      'Flagging complex academic or support requests straight to advisors',
    ],
    improvements: [
      'Steadier communication during peak enrollment periods without backlog',
      'More organized learner records from initial enquiry through cohort start',
      'Advisors and instructors reclaim time for meaningful student guidance',
    ],
    recommendedServices: ['ai-agents', 'customer-experience-automation', 'workflow-automation'],
  },
  {
    slug: 'logistics-operations',
    code: '08',
    name: 'Logistics & Operations',
    summary:
      'Distributors, field service providers, and operations teams coordinating dispatch communications, job documentation, vendor updates, and reporting.',
    challenges: [
      'Critical delivery or job details buried in emails, PDFs, and phone notes',
      'Manual re-entry between dispatch boards, spreadsheets, and billing tools',
      'Delayed awareness when a step stalls, changes, or misses required info',
    ],
    solutions: [
      'Structured message and document intake extracting key operational fields',
      'Multi-step API orchestration syncing scheduling, tracking, and invoicing',
      'Exception-first alerts and automated daily operational summaries',
    ],
    applications: [
      'Converting incoming quote or dispatch requests into clean structured records',
      'Syncing job status changes across field tools, customer updates, and billing',
      'Generating shift-end exception reports highlighting stalled or delayed items',
    ],
    improvements: [
      'Fewer dropped handoffs between intake, dispatch, and finance teams',
      'Reduced duplicate data entry across disconnected operational software',
      'Earlier visibility into missing information before delays escalate',
    ],
    recommendedServices: ['workflow-automation', 'custom-ai-engineering', 'ai-agents'],
  },
];

export const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Discover',
    duration: 'STAGE 01',
    description:
      'Understand the client’s business objectives, operational challenges, existing systems and workflow requirements.',
    activities: [
      'Map current manual processes, handoffs, and sources of delay',
      'Review existing applications, data formats, and access constraints',
      'Define practical priorities and success criteria with stakeholders',
    ],
    checkpoint: 'Shared alignment on the target workflow and scope.',
    deliverables: ['Workflow map', 'System inventory brief', 'Scoped starting objective'],
  },
  {
    code: '02',
    title: 'Architect',
    duration: 'STAGE 02',
    description:
      'Design the technical solution, system architecture, integrations, security considerations and implementation roadmap.',
    activities: [
      'Separate deterministic business rules from AI reasoning tasks',
      'Specify API integrations, data schemas, and failure-handling paths',
      'Establish access boundaries, human approval gates, and review steps',
    ],
    checkpoint: 'Architecture blueprint approved before implementation begins.',
    deliverables: ['Technical architecture diagram', 'Integration & security spec', 'Implementation roadmap'],
  },
  {
    code: '03',
    title: 'Engineer',
    duration: 'STAGE 03',
    description:
      'Build custom AI agents, automation workflows, backend systems and integrations.',
    activities: [
      'Implement modular services, grounded retrieval, and orchestration logic',
      'Connect business applications with validation and duplicate protection',
      'Build clean operator interfaces for inspection, review, and overrides',
    ],
    checkpoint: 'Working build demonstrated against realistic inputs.',
    deliverables: ['Custom agents & workflows', 'Connected backend services', 'Operator review controls'],
  },
  {
    code: '04',
    title: 'Deploy',
    duration: 'STAGE 04',
    description:
      'Test the solution, validate workflows, integrate with existing business systems and deploy into the client’s environment.',
    activities: [
      'Verify normal paths, edge cases, missing fields, and fallback alerts',
      'Complete end-to-end integration checks inside the target environment',
      'Deliver operational documentation and walk client teams through usage',
    ],
    checkpoint: 'Validated deployment signed off by technical and business leads.',
    deliverables: ['Tested production setup', 'Alert & recovery config', 'Operating documentation'],
  },
  {
    code: '05',
    title: 'Optimize',
    duration: 'STAGE 05',
    description:
      'Monitor the solution, resolve issues, improve performance and evolve the system as business requirements change.',
    activities: [
      'Observe real execution logs, exceptions, and operator override patterns',
      'Resolve integration edge cases and refine prompts or scoring thresholds',
      'Adapt workflows cleanly as tools, teams, and business rules grow',
    ],
    checkpoint: 'Ongoing clarity as operational requirements evolve.',
    deliverables: ['Monitoring review cadence', 'Threshold & rule refinements', 'Iterative enhancement plan'],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: '01',
    title: 'Simple Rules First',
    description:
      'When a task can be handled with a clear, predictable rule, we keep it in simple code. We apply AI where language understanding genuinely adds value.',
  },
  {
    code: '02',
    title: 'People Stay in Charge',
    description:
      'Automation should support human judgment, never hide behind it. Important replies, overrides, and decisions remain reviewable and reversible.',
  },
  {
    code: '03',
    title: 'Outcomes Over Hype',
    description:
      'We focus on removing real operational friction rather than chasing trendy tools. Every component has a clear purpose and measurable role.',
  },
  {
    code: '04',
    title: 'Owned & Transparent Systems',
    description:
      'You can always see why a decision happened, adjust settings when your business evolves, and rely on clear alerts if something needs attention.',
  },
];

export const APPROACH_COMPARISON = [
  {
    topic: 'Decision logic',
    typical: 'Opaque black-box prompts with unpredictable outputs',
    aivexel: 'Clear rules for structured choices; grounded AI only where needed',
  },
  {
    topic: 'Human oversight',
    typical: 'Sends messages or updates records automatically without review',
    aivexel: 'Configurable approval gates and one-click manual overrides',
  },
  {
    topic: 'Failure handling',
    typical: 'Silently fails when an app times out or a field is missing',
    aivexel: 'Pauses safely, preserves context, and alerts the right owner',
  },
  {
    topic: 'Handover & ownership',
    typical: 'Hard-to-read tangle locked to a single consultant',
    aivexel: 'Modular setup with plain-language guides and clean documentation',
  },
];

export const CONTACT_FAQ = [
  {
    question: 'Do we need a technical team to work with AIVEXEL?',
    answer:
      'No. We translate every plan into plain English and handle the engineering details. If you do have an internal technical team, we happily collaborate using clear technical documentation.',
  },
  {
    question: 'Should we automate everything at once?',
    answer:
      'We recommend starting with one clear, high-friction workflow—such as lead sorting, ticket triage, or repetitive intake—proving it works smoothly, and then expanding step by step.',
  },
  {
    question: 'Will our team lose control of customer conversations?',
    answer:
      'Never. Every solution can include human review steps, approval queues, and manual overrides so sensitive or important customer interactions always stay in human hands.',
  },
  {
    question: 'Does this website currently send my form details anywhere?',
    answer:
      'No. This site runs strictly as a local frontend preview without connected email, CRM, or paid external services. Both the contact form and /demo tool keep your inputs inside your browser.',
  },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) || null;
}
