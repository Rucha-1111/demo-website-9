import { Service, Industry, Partner, Insight, CareerJob, Office } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'strategy',
    title: 'Strategy & Growth',
    shortDesc: 'Formulate forward-looking strategies to navigate market disruption and accelerate sustainable growth.',
    longDesc: 'In a world defined by rapid macroeconomic shifts and industry convergence, static strategic planning is no longer sufficient. We partner with executive teams to define clear pathways to competitive advantage, design resilient corporate portfolios, and implement agile operating models.',
    capabilities: [
      'Corporate Strategy & Portfolio Renewal',
      'Mergers, Acquisitions & Integration',
      'Market Entry & Competitive Position',
      'Operating Model & Organizational Design',
      'Capital Allocation & Value Creation'
    ],
    iconName: 'Compass',
    caseStudy: {
      title: 'Accelerating Growth through Strategic Portfolio Restructuring',
      client: 'Global Logistics Conglomerate',
      challenge: 'A multi-billion dollar shipping and logistics operator was facing slowing core margins and declining valuations due to fragmented expansion into sub-scale industries.',
      approach: 'We executed a thorough business-by-business margin diagnostic and formulated a strategy to divest three non-core units, redeploying $1.2B of capital into high-growth digital cold-chain logistics.',
      impact: 'The restructuring led to a significant expansion in enterprise valuation, unlocking substantial shareholder value within 18 months.',
      metrics: [
        '34% Increase in EBITDA Margin',
        '$1.2B Reinvested in Digital Assets',
        '28% Return on Invested Capital (ROIC)'
      ]
    }
  },
  {
    id: 'digital',
    title: 'Digital & Artificial Intelligence',
    shortDesc: 'Leverage cutting-edge AI, machine learning, and cloud solutions to build digital-first enterprises.',
    longDesc: 'Digital transformation is no longer about modernizing legacy software; it is about rewriting business models with data at the core. We bridge the gap between strategic vision and technical execution, deploying custom AI solutions and embedding analytical capabilities within client organizations.',
    capabilities: [
      'Enterprise AI Strategy & Custom LLM Deployment',
      'Legacy System Modernization & Cloud Migration',
      'Data Architecture & Real-Time Analytical Engines',
      'E-commerce & Omni-channel Strategy',
      'Cybersecurity & Risk Advisory'
    ],
    iconName: 'Cpu',
    caseStudy: {
      title: 'Reimagining Commercial Operations with Predictive AI',
      client: 'Leading Consumer Electronics Manufacturer',
      challenge: 'The client faced $120M in annual inventory wastage and lost sales due to inaccurate demand forecasting in volatile regional markets.',
      approach: 'We developed and deployed a custom machine-learning-driven demand planning engine that synthesized internal sales history with real-time macroeconomic indicators and competitor pricing data.',
      impact: 'The real-time platform was integrated into regional supply chains, automating order replenishment and optimization.',
      metrics: [
        '42% Improvement in Forecast Accuracy',
        '$45M Saved in Annual Inventory Overhead',
        '14-Day Reduction in Cash-to-Cash Cycle'
      ]
    }
  },
  {
    id: 'operations',
    title: 'Operations & Performance',
    shortDesc: 'Re-engineer supply chains, procurement, and manufacturing to unlock structural cost advantages.',
    longDesc: 'Sustained profitability requires resilient supply networks and optimized cost bases. We design end-to-end supply chains that are responsive to geopolitical disruptions, streamline manufacturing processes, and implement modern procurement practices that yield immediate cash flow improvements.',
    capabilities: [
      'Supply Chain Resilience & Geographic De-risking',
      'Strategic Procurement & Spend Optimization',
      'Lean Manufacturing & Process Automation',
      'Service Operations & Customer Experience Redesign',
      'Working Capital Strategy'
    ],
    iconName: 'TrendingUp',
    caseStudy: {
      title: 'Building a Resilient, Geographically Diverse Supply Web',
      client: 'Global Automotive Component Supplier',
      challenge: 'Concentrated single-source supply lines in a single region led to multiple manufacturing halts during unexpected logistical disruptions.',
      approach: 'We restructured the global sourcing framework, qualifying primary and secondary dual-sources across three continents while deploying near-shoring strategies for critical high-value components.',
      impact: 'A robust and diversified supplier footprint was established with minimized risk and enhanced pricing power.',
      metrics: [
        '99.8% Supply Continuity Secured',
        '15% Reduction in Logistic Transit Times',
        '$28M Net Procurement Savings'
      ]
    }
  },
  {
    id: 'sustainability',
    title: 'Sustainability & ESG Advisory',
    shortDesc: 'Transition to net-zero carbon operations while capturing the premium of the green economy.',
    longDesc: 'The transition to sustainability is a massive capital reallocation event. We work with energy providers, manufacturers, and financial institutions to measure environmental footprints, design credible decarbonization pathways, and launch profitable new circular business models.',
    capabilities: [
      'Decarbonization Pathways & Net-Zero Strategy',
      'Circular Economy Business Model Design',
      'ESG Disclosure, Reporting & Compliance Support',
      'Climate Risk Assessment & Financial Stress Testing',
      'Sustainable Finance & Green Bond Strategy'
    ],
    iconName: 'Leaf',
    caseStudy: {
      title: 'Decarbonizing Steel Production and Capturing Green Premium',
      client: 'European Metal Producer',
      challenge: 'Tightening carbon taxes and buyer demands for low-emission materials threatened a traditional steelmaker with obsolescence.',
      approach: 'We co-developed a multi-year road map transitioning production from coal blast furnaces to green hydrogen direct-reduced iron (DRI), and designed a marketing strategy targeting premium-priced auto manufacturing contracts.',
      impact: 'Secured long-term purchase agreements with European automakers willing to pay a premium for green steel.',
      metrics: [
        '95% Reduction in Scope 1 Emissions',
        '22% Price Premium Secured on Green Steel',
        '€450M in Green Infrastructure Financing'
      ]
    }
  }
];

export const INDUSTRIES_DATA: Industry[] = [
  {
    id: 'financial',
    title: 'Financial Services',
    description: 'Guiding global banks, insurance carriers, and asset managers through a landscape redefined by regulatory reform, rising interest rates, and disruptive decentralized finance.',
    keyInsights: [
      'Digital Banking Transformation: Seamlessly integrating Core-Banking architectures with modern customer experiences.',
      'Risk & Compliance: Embedding AI-driven fraud detection and dynamic capital adequacy stress testing models.',
      'Alternative Investments: Optimizing private equity and venture capital deal-flow sourcing and valuation diagnostics.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200'
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Life Sciences',
    description: 'Transforming clinical outcomes, accelerating therapeutic pipelines, and re-architecting healthcare delivery channels for higher efficiency and equity.',
    keyInsights: [
      'Clinical Trials Optimization: Reducing drug discovery cycles by utilizing predictive patient-trial cohort matching.',
      'Value-Based Care Strategy: Building data networks that link provider reimbursement directly to patient health milestones.',
      'Medical Tech Innovation: Designing market-entry protocols for connected, remote-monitoring diagnostics and software devices.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200'
  },
  {
    id: 'energy',
    title: 'Energy & Advanced Materials',
    description: 'Advising utilities, chemical producers, and industrial leaders on securing energy supply chains while executing the capital transition to renewable technologies.',
    keyInsights: [
      'Grid Modernization: Scaling battery-storage solutions and smart distribution architectures to integrate volatile wind/solar grids.',
      'Critical Mineral Supply: De-risking procurement pipelines for lithium, cobalt, and rare-earth materials required for electrification.',
      'Hydrogen Economy: Modeling commercial viability and location strategy for green-hydrogen hubs and distribution networks.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200'
  },
  {
    id: 'tech',
    title: 'Technology, Media & Telecom',
    description: 'Empowering technology builders, SaaS enterprises, and digital media giants to optimize monetization strategies, scale engineering labs, and navigate market consolidation.',
    keyInsights: [
      'SaaS Monetization Renewal: Revitalizing pricing structures and customer-success operating models to counter churn and contraction.',
      'AI Product Development: Defining strategic guardrails and user experiences for foundational business integrations.',
      'Spectrum & Telecom Strategy: Structuring next-generation fiber and 5G capital programs to maximize return on network density.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200'
  }
];

export const PARTNERS_DATA: Partner[] = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Managing Partner, Strategy & Sustainability',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600',
    bio: 'Elena leads our global strategic practices with over 20 years of experience advising Fortune 100 executives. She specializes in corporate portfolio realignment, heavy-industry decarbonization pathways, and cross-border mergers and acquisitions. Prior to joining the firm, she spent a decade leading strategic growth initiatives at a global industrial conglomerate and was a member of the World Economic Forum advisory panel on industrial transition.',
    expertise: ['Corporate Portfolio Strategy', 'Decarbonization Pathways', 'Cross-Border M&A', 'Heavy Industry Transition'],
    previousExperience: [
      'VP of Corporate Strategy, Siemens Group',
      'Senior Engagement Manager, McKinsey & Company',
      'Advisory Member, WEF Sustainable Markets Initiative'
    ],
    education: 'MBA, Harvard Business School; BS in Mechanical Engineering, Stanford University',
    officeLocation: 'Zurich / London',
    email: 'e.rostova@apexstrategy.com'
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Senior Partner, Digital & Artificial Intelligence',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600',
    bio: 'Marcus is a pioneer in corporate artificial intelligence integration. Over his 15-year career at the intersection of technology and business, he has deployed proprietary analytics tools and machine learning models for retail, tech, and manufacturing giants. Marcus speaks regularly on the commercialization of generative AI and leads our Digital Laboratories, incubating specialized machine learning tools for corporate advisory.',
    expertise: ['Generative AI Strategy', 'Enterprise Data Systems', 'Core Modernization', 'E-Commerce Analytics'],
    previousExperience: [
      'Director of Machine Learning, Google Cloud Professional Services',
      'Chief Technology Officer, Valuetech Advisory',
      'Lead Data Scientist, Bain Labs'
    ],
    education: 'PhD in Computer Science (AI Concentration), MIT; BS in Mathematics, Princeton University',
    officeLocation: 'San Francisco',
    email: 'm.vance@apexstrategy.com'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Nair',
    role: 'Senior Partner, Financial Services',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600',
    bio: 'Siddharth focuses on structural and digital transformation across the financial services sector. He has spent 18 years advising central banks, investment banking networks, and fintech unicorns. Siddharth specializes in structural cost optimization, core banking digital modernization, and financial regulatory stress testing, helping traditional banks stay competitive in a high-yield, decentralized climate.',
    expertise: ['Core Banking Transformation', 'Risk & Compliance Systems', 'Capital Adequacy Modeling', 'Fintech M&A Advisory'],
    previousExperience: [
      'Managing Director of Risk Strategy, Goldman Sachs',
      'Adviser on Digital Architecture, Bank of England',
      'Principal Partner, Boston Consulting Group'
    ],
    education: 'MSc in Finance & Economics, London School of Economics; BA in Philosophy & Economics, Oxford University',
    officeLocation: 'London / Dubai',
    email: 's.nair@apexstrategy.com'
  },
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    role: 'Senior Partner, Healthcare & Operations',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600',
    bio: 'Sarah leads our Global Healthcare and Life Sciences practice. With a background as an MD followed by 16 years of strategic consulting experience, she bridges medical realities with operational excellence. Sarah works with healthcare systems to design value-based care pathways, optimizes supply lines for international pharmaceutical companies, and helps commercialize pioneering gene-therapy treatments.',
    expertise: ['Value-Based Care Strategy', 'Pharma Logistics Optimization', 'Biotech Commercialization', 'Hospital Operations'],
    previousExperience: [
      'Executive Director of Clinical Strategy, Johns Hopkins Medicine',
      'Surgical Resident, Massachusetts General Hospital',
      'Principal, Oliver Wyman Healthcare Practice'
    ],
    education: 'MD, Johns Hopkins University School of Medicine; BA in Molecular Biology, Yale University',
    officeLocation: 'New York',
    email: 's.jenkins@apexstrategy.com'
  }
];

export const INSIGHTS_DATA: Insight[] = [
  {
    id: 'gen-ai-frontier',
    title: 'The Generative AI Frontier: Reimagining Corporate Strategy',
    category: 'Digital & Technology',
    readingTime: '8 min read',
    author: 'Marcus Vance',
    authorRole: 'Senior Partner, Digital & AI',
    date: 'June 28, 2026',
    summary: 'While many organizations view generative AI as a tactical tool to automate text and code, elite firms are utilizing the technology to completely restructure their operating models, pricing models, and market intelligence frameworks.',
    content: [
      'The initial phase of generative AI deployment has been highly tactical: customer support bots, marketing copy generation, and developer co-pilots. While these deliver solid, incremental efficiency gains, they fail to build durable competitive moats. In this paper, we argue that the true power of AI lies in strategic business model reconstitution.',
      'We identify three pillars of AI-driven strategy: 1) Automated Real-Time Competitive Intelligence, where proprietary internal knowledge graphs ingest external market feeds to predict shifts in competitor pricing and product launches; 2) Dynamic Service Customization, which builds custom bespoke software and experiences tailored to individual user needs on the fly; and 3) High-Fidelity Strategic Simulations, where companies run synthetic scenario-simulations of mergers or product rollouts against multi-agent market models before risking physical capital.',
      'Implementing this require a fundamental shift in executive perspective. Leadership must move beyond treating AI as an IT-overhead line item and begin treating core computational capability as a primary asset. To guide this transition, we lay out a roadmap for building proprietary datasets and establishing secure, customized model fine-tuning frameworks.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200',
    featured: true,
    tags: ['Artificial Intelligence', 'Corporate Strategy', 'Technology Transformation']
  },
  {
    id: 'heavy-industry-decarb',
    title: 'Decarbonizing Heavy Industry: Capitalizing on the Green Premium',
    category: 'Sustainability & ESG',
    readingTime: '12 min read',
    author: 'Elena Rostova',
    authorRole: 'Managing Partner, Strategy & Sustainability',
    date: 'May 14, 2026',
    summary: 'Heavy sectors like cement, chemical manufacturing, and steel account for over 30% of global greenhouse emissions. Transitioning these assets is expensive, but forward-looking companies are discovering they can secure premium valuations and highly loyal buyer networks by moving first.',
    content: [
      'For decades, industrial decarbonization was viewed solely as a cost center, driven by compliance and carbon-credit structures. However, a profound shift is occurring in buyer behavior. Automotive brands, real estate developers, and consumer goods companies are actively bidding for low-emission supply contracts to meet their own Scope 3 targets, creating a substantial "green premium" for zero-carbon raw materials.',
      'Transitioning heavy assets requires massive capital allocation. Simply retrofitting carbon capture on old blast furnaces yields marginal improvements and risks stranded asset write-downs. Instead, leading steelmakers are building green-hydrogen-based DRI (Direct-Reduced Iron) facilities. While the upfront CapEx is substantial, early contract locks with luxury and EV automotive brands have shown buyers are willing to pay up to a 20-25% price premium for verified zero-carbon steel.',
      'We examine the finance architectures that make this possible. By utilizing structured green bonds, government matching grants, and multi-year corporate off-take agreements, companies can fully fund their hydrogen and renewable infrastructure with minimal dilutive impact on equity.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200',
    tags: ['Decarbonization', 'Circular Economy', 'Green Finance', 'Capital Allocation']
  },
  {
    id: 'resilient-supply-chains',
    title: 'Resilient Supply Chains: Navigating Geopolitical Fracture Points',
    category: 'Operations',
    readingTime: '9 min read',
    author: 'Sarah Jenkins',
    authorRole: 'Senior Partner, Healthcare & Operations',
    date: 'April 02, 2026',
    summary: 'Concentrated supply chains built solely on lowest-cost procurement have proven structurally brittle. In an age of geopolitical fracture, successful companies are prioritizing optionality and resilience, balancing global efficiency with localized supply networks.',
    content: [
      'The era of unconstrained globalization is giving way to a multi-polar trade environment. Global shipping bottlenecks, tariffs, and localized regulatory splits are no longer occasional black-swan disruptions—they are baseline operating conditions. Companies that optimize supply chains purely for unit-cost efficiency are operating with unhedged structural risk.',
      'We advocate for a transition from a "just-in-time" supply chain to a "just-in-case" supply network. This does not mean complete isolationism or high-cost domestic production. Instead, it involves building secondary source redundancies across diversified regions, establishing regional inventory buffers, and utilizing digital supply twins that use predictive models to route shipments around localized delays.',
      'Our diagnostic of over 100 industrial firms reveals that companies utilizing dual-sourcing frameworks and localized final assembly experienced 65% fewer production stoppages during recent maritime bottlenecks, while fully offsetting the slightly higher input costs through enhanced pricing consistency and reliable customer delivery.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200',
    tags: ['Supply Chain', 'Global Trade', 'Risk Management', 'Resilience']
  },
  {
    id: 'future-of-fintech',
    title: 'The Future of FinTech: Scaling Beyond Open Banking',
    category: 'Financial Services',
    readingTime: '10 min read',
    author: 'Siddharth Nair',
    authorRole: 'Senior Partner, Financial Services',
    date: 'March 11, 2026',
    summary: 'As open-banking protocols mature, consumer financial applications must move beyond basic account aggregation. The future belongs to integrated financial orchestrators that use automated real-time advisory and embedded non-traditional services.',
    content: [
      'Open banking has succeeded in democratizing financial data access, allowing consumers to link accounts, view aggregated balances, and execute payments through third-party apps. However, simple data aggregation has become a commoditized, low-margin utility. To capture market share, fintech companies must shift from passive display apps to active, autonomous financial agents.',
      'The next generation of financial platforms will be powered by autonomous agent networks. These systems do not simply alert a user of a high balance; they actively monitor utility bills, tax obligations, and market interest rates, automatically moving capital into optimal high-yield structures, renegotiating service contracts, and executing pre-approved asset rebalancing.',
      'Traditional banking institutions must adapt to this transition or risk losing direct consumer touchpoints, being relegated to wholesale balance-sheet utilities. We outline strategies for legacy institutions to build open-partner ecosystems, acquiring or collaborating with fintech operators to build integrated, customer-centric advisory portals.'
    ],
    bgImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200',
    tags: ['Financial Services', 'Fintech', 'Autonomous Agents', 'Banking Strategy']
  }
];

export const CAREERS_DATA: CareerJob[] = [
  {
    id: 'em-strategy',
    title: 'Engagement Manager, Strategy',
    department: 'Strategy',
    location: 'Zurich / London',
    type: 'Full-time',
    description: 'We are seeking an outstanding Engagement Manager to lead multidisciplinary project teams, drive strategic problem-solving, and manage key executive relationships.',
    responsibilities: [
      'Direct structural analysis and formulate actionable business recommendations for Fortune 500 executives.',
      'Manage day-to-day project operations, leading teams of Associates and Analysts across multiple workstreams.',
      'Facilitate executive workshops, presenting quantitative strategic findings to corporate boards.',
      'Drive internal firm intellectual capital development and mentor junior team members.'
    ],
    requirements: [
      'MBA or advanced graduate degree from a leading academic institution.',
      '3-5 years of post-graduate experience at a premier management consulting firm or corporate strategy office.',
      'Exceptional quantitative modeling, structured problem-solving, and critical-thinking capabilities.',
      'Proven leadership skills and ability to thrive in fast-paced, high-stakes environments.'
    ]
  },
  {
    id: 'ai-dir-digital',
    title: 'AI Strategy Director',
    department: 'Digital & Tech',
    location: 'San Francisco',
    type: 'Full-time',
    description: 'Lead our client advisory teams on AI deployment strategy, designing custom machine learning roadmaps and guiding legacy technology architectural modernization.',
    responsibilities: [
      'Partner with enterprise CTOs/CEOs to build secure, proprietary data strategy and customized generative AI frameworks.',
      'Manage client engagements that bridge strategic business priorities with custom technical software development.',
      'Translate complex artificial intelligence and LLM technologies into clear commercial opportunities and risks for non-technical executives.',
      'Collaborate with our internal Digital Labs scientists to build and deploy prototype models for client testing.'
    ],
    requirements: [
      'Graduate degree (MS/PhD preferred) in Computer Science, Data Science, or highly technical discipline.',
      '6+ years of experience leading technical product strategy or AI advisory teams.',
      'Strong hands-on understanding of machine learning frameworks, data architectures, and API orchestration.',
      'Outstanding communication and storytelling skills with a track record of advisory relationship management.'
    ]
  },
  {
    id: 'sr-assoc-operations',
    title: 'Senior Associate, Operations & Efficiency',
    department: 'Operations',
    location: 'New York',
    type: 'Full-time',
    description: 'Help global manufacturers and suppliers build resilient, cost-effective supply chains, streamline logistics, and apply lean operational principles.',
    responsibilities: [
      'Conduct end-to-end operational diagnostic reviews, analyzing procurement spend and manufacturing throughput.',
      'Design predictive supply-chain models using digital twin simulations to test regional logistical failure points.',
      'Collaborate with client factory-floor and warehouse teams to design and implement lean process structures.',
      'Structure procurement negotiation playbooks and assist clients in supplier qualification and restructuring.'
    ],
    requirements: [
      'Degree in Industrial Engineering, Supply Chain Management, Operations, or business discipline.',
      '3-4 years of hands-on operations consulting or direct supply-chain leadership experience.',
      'Strong expertise in lean six sigma, procurement diagnostics, or global logistics architecture.',
      'A highly analytical mind with expert-level proficiency in database querying or quantitative data visualization.'
    ]
  },
  {
    id: 'esg-analyst',
    title: 'ESG Strategy Analyst',
    department: 'Sustainability',
    location: 'London',
    type: 'Full-time',
    description: 'Support our growing sustainability practice, assisting energy and industrial corporations in building robust carbon diagnostic models and green capital roadmaps.',
    responsibilities: [
      'Build rigorous Scope 1, 2, and 3 greenhouse gas emissions baselines for large industrial clients.',
      'Research and model technical feasibility and cost-curves of emerging green energy solutions (hydrogen, solar, CCUS).',
      'Analyze ESG disclosure frameworks to ensure client compliance with evolving international sustainability reporting standards.',
      'Prepare strategic slide decks and reports to support high-level partner advisory pitches.'
    ],
    requirements: [
      'Bachelor’s or Master’s degree in Environmental Science, Sustainable Finance, Economics, or related fields.',
      '1-2 years of analytical work experience in sustainability, investment banking, or management consulting.',
      'High proficiency in financial modeling, Excel, and quantitative environmental accounting.',
      'Deep passion for climate science, transition technologies, and sustainable economic policy.'
    ]
  },
  {
    id: 'labs-developer',
    title: 'Senior Full Stack Engineer, Digital Labs',
    department: 'Corporate Functions',
    location: 'Singapore',
    type: 'Full-time',
    description: 'Work within our internal product development lab, writing advanced, secure software interfaces and analytics dashboards deployed across our global client engagements.',
    responsibilities: [
      'Build and maintain highly responsive, data-intensive React and Node.js applications used by our advisory teams.',
      'Integrate AI-driven APIs, vector stores, and custom analytical systems into robust software products.',
      'Ensure the highest levels of enterprise-grade security and SOC-2 compliance across our internal platforms.',
      'Collaborate directly with senior consultants and designers to translate business workflows into elegant, intuitive UI/UX.'
    ],
    requirements: [
      'Bachelor’s or Master’s degree in Computer Science or Software Engineering.',
      '5+ years of professional full-stack development experience, specializing in React, TypeScript, and Node.js.',
      'Deep familiarity with database design (PostgreSQL/NoSQL), REST/GraphQL API structures, and cloud engines.',
      'Strong aesthetic eye and commitment to clean, testable, and highly documented codebases.'
    ]
  }
];

export const OFFICES_DATA: Office[] = [
  {
    id: 'ny',
    city: 'New York',
    country: 'United States',
    region: 'Americas',
    address: 'One Vanderbilt Avenue, Floor 58, New York, NY 10017',
    phone: '+1 (212) 555-0180',
    email: 'nyc.office@apexstrategy.com',
    coordinates: { x: 28, y: 38 }
  },
  {
    id: 'sf',
    city: 'San Francisco',
    country: 'United States',
    region: 'Americas',
    address: 'Salesforce Tower, Floor 44, San Francisco, CA 94105',
    phone: '+1 (415) 555-0240',
    email: 'sf.office@apexstrategy.com',
    coordinates: { x: 15, y: 36 }
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    address: 'The Shard, 32 London Bridge St, London SE1 9SG',
    region: 'EMEA',
    phone: '+44 20 7946 0950',
    email: 'london.office@apexstrategy.com',
    coordinates: { x: 48, y: 28 }
  },
  {
    id: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    region: 'EMEA',
    address: 'Prime Tower, Hardstrasse 201, 8005 Zürich',
    phone: '+41 44 200 4800',
    email: 'zurich.office@apexstrategy.com',
    coordinates: { x: 51, y: 32 }
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    region: 'EMEA',
    address: 'ICD Brookfield Place, DIFC, Floor 12, Dubai',
    phone: '+971 4 300 1100',
    email: 'dubai.office@apexstrategy.com',
    coordinates: { x: 62, y: 42 }
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    region: 'APAC',
    address: 'Roppongi Hills Mori Tower, Floor 40, Tokyo 106-6140',
    phone: '+81 3 5555 1200',
    email: 'tokyo.office@apexstrategy.com',
    coordinates: { x: 85, y: 37 }
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    region: 'APAC',
    address: 'Marina Bay Financial Centre, Tower 3, Floor 32, Singapore 018982',
    phone: '+65 6555 8800',
    email: 'singapore.office@apexstrategy.com',
    coordinates: { x: 77, y: 55 }
  }
];
