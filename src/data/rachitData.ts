import type { StudioModelId } from './portfolioData';

export type AssetGalleryKey =
  | 'petnest'
  | 'mining360'
  | 'aurelis'
  | 'medhavi'
  | 'wheelpro'
  | 'education';

export interface DriverItem {
  number: string;
  title: string;
  description: string;
}

export interface CareerTrack {
  title: string;
  description: string;
}

export interface ExperienceResponsibilityGroup {
  heading: string;
  points: string[];
}

export interface ExperienceItem {
  id: string;
  number: string;
  organization: string;
  role: string;
  period: string;
  domain: string;
  summary: string;
  responsibilityGroups: ExperienceResponsibilityGroup[];
  outcomes?: string[];
  whyItMatters?: string;
  skills: string[];
  assetSlot?: AssetGalleryKey;
  assetPromptLabel?: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  selectedWork?: boolean;
  highlightBadge?: string;
  problemHeading: string;
  problemBody: string;
  conceptHeading: string;
  conceptBullets: string[];
  contributionHeading: string;
  contributionBullets: string[];
  demonstrates: string[];
  teamMembers?: string[];
  githubUrl?: string;
  modelId?: StudioModelId;
  modelLabel?: string;
  assetSlot: AssetGalleryKey;
  assetChecklist: string[];
}

export interface AchievementItem {
  number: string;
  title: string;
  metric: string;
  description: string;
}

export interface SkillGroup {
  code: string;
  title: string;
  skills: string[];
}

export interface LeadershipItem {
  number: string;
  organization: string;
  role: string;
  points: string[];
}

export const PROFILE = {
  fullName: 'Rachit Kumar Padhan',
  shortName: 'Rachit',
  monogram: 'RKP',
  positioning:
    'Product Management | Product Strategy | Business Analytics | Entrepreneurship | Technology',
  shortPositioning: 'Product Management · Strategy · Analytics',
  coreIdentity: 'Product-minded engineer. Strategic problem solver. Builder at heart.',
  educationShort: 'B.Tech, Mining Engineering · IIT (ISM) Dhanbad (2024–2028)',
  institution: 'Indian Institute of Technology (ISM) Dhanbad',
  degree: 'Bachelor of Technology – Mining Engineering',
  graduationRange: '2024–2028',
  graduationYear: '2028',
  location: 'India',
  email: 'rachitkumarpadhan95@gmail.com',
  defaultGithubUrl: 'https://github.com/rachitkumarpadhan-create',
  rotatingSubtitles: [
    'Building products. Solving problems. Thinking strategically.',
    'Where engineering meets product thinking and business strategy.',
    'Product Management · Product Strategy · Business Analytics',
    'IIT (ISM) Dhanbad · Product-Minded Engineer & Builder',
  ],
  heroIntro:
    "I'm Rachit, an engineering student, aspiring Product Manager and problem solver interested in building technology-driven products and understanding complex business challenges. From developing startup ideas to analysing operational data and competing in global strategy challenges, I enjoy working across disciplines to turn ideas into execution.",
  brandStatement:
    'I enjoy understanding complex problems, discovering opportunities and turning ideas into structured products and practical solutions.',
  aboutParagraphs: [
    'My journey started with engineering, but my curiosity has always extended beyond conventional academic boundaries. While pursuing Mining Engineering at IIT (ISM) Dhanbad, I developed an interest in understanding how businesses operate, how products are built and how technology can solve practical problems.',
    'This interest gradually led me towards product development, entrepreneurship, analytics and strategic problem-solving. Through PetNest, I explored the challenges of building a product from an early-stage idea. Through Mining 360 Services, I gained exposure to data analytics and operational research. Through competitions such as the Switch Energy Alliance, I explored global energy challenges, strategic thinking and collaborative decision-making.',
    'I also enjoy the design side of product development, particularly understanding how users interact with digital products and how better experiences can make technology more accessible. I believe good products require more than technology. They require a clear understanding of users, business objectives, execution constraints and measurable outcomes.',
  ],
  professionalInterests: [
    'Product Management and Product Strategy',
    'AI-powered Products and Emerging Technologies',
    'Business Strategy and Consulting',
    'Entrepreneurship and Startup Ecosystems',
    'Business Intelligence and Data Analytics',
    'User Experience and Product Design',
    'Energy, Mining and Industrial Technology',
  ],
  contactHeading: "Let's build something meaningful.",
  contactDescription:
    "I'm always interested in connecting with people working across product, technology, strategy, entrepreneurship and analytics. Whether it's discussing an interesting product idea, exploring a business challenge or collaborating on something new, I'd be happy to connect.",
};

export const WHAT_DRIVES_ME: DriverItem[] = [
  {
    number: '01',
    title: 'Building',
    description: 'Turning ideas into tangible products and experiences.',
  },
  {
    number: '02',
    title: 'Exploring',
    description: 'Understanding industries, markets, technologies and emerging opportunities.',
  },
  {
    number: '03',
    title: 'Analysing',
    description: 'Using data and structured thinking to solve complex problems.',
  },
  {
    number: '04',
    title: 'Collaborating',
    description: 'Working with people from different backgrounds to achieve common objectives.',
  },
  {
    number: '05',
    title: 'Learning',
    description: 'Continuously improving through experimentation, research and practical experience.',
  },
];

export const CAREER_INTERESTS: CareerTrack[] = [
  {
    title: 'Product Management',
    description: 'Understanding user problems, defining product direction and coordinating execution.',
  },
  {
    title: 'Product Strategy',
    description: 'Evaluating opportunities, understanding markets and building structured product decisions.',
  },
  {
    title: 'AI & Technology',
    description: 'Exploring how AI and emerging technologies can create practical user and business value.',
  },
  {
    title: 'Consulting & Business Analytics',
    description: 'Breaking down complex problems, conducting research and developing data-driven recommendations.',
  },
  {
    title: 'Industrial & Energy Technology',
    description: 'Exploring innovation across mining, natural resources, industrial operations and energy systems.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'medhavi-foundation',
    number: '01',
    organization: 'Medhavi Foundation',
    role: 'Product Management & Growth Intern',
    period: 'October 2026 – November 2026',
    domain: 'Product Strategy · EdTech · Growth',
    summary:
      'Contributed to product strategy and growth initiatives for Medhavi X, an education-focused digital platform.',
    responsibilityGroups: [
      {
        heading: 'Key Contributions',
        points: [
          'Contributed to product strategy and growth initiatives for Medhavi X, an education-focused digital platform.',
          'Worked on product requirement documents (PRDs), user journeys and landing-page development.',
          'Researched course positioning, certification offerings and user engagement opportunities.',
          'Collaborated on improving product communication, digital experience and growth strategies.',
        ],
      },
    ],
    skills: [
      'Product Strategy',
      'PRD Development',
      'User Journeys',
      'EdTech',
      'Growth',
      'Product Communication',
    ],
    assetSlot: 'medhavi',
    assetPromptLabel: 'Medhavi X EdTech landing page screenshots & PRD artifacts',
  },
  {
    id: 'mining-360',
    number: '02',
    organization: 'Mining 360 Services',
    role: 'Analytics Intern',
    period: 'May 2026 – July 2026',
    domain: 'Analytics · Business Intelligence · Consulting',
    summary:
      'Developed 3 interactive Power BI dashboards using DAX, data cleaning and ETL across 500+ operational data points.',
    responsibilityGroups: [
      {
        heading: 'Key Contributions',
        points: [
          'Developed 3 interactive Power BI dashboards using DAX, data cleaning and ETL across 500+ operational data points.',
          'Analysed mining operations and conducted scenario modelling across 2 mining case studies.',
          'Identified 3 potential value-leakage areas through data-driven operational analysis.',
          'Contributed to 5+ consulting deliverables and helped reduce client reporting turnaround time by approximately 40%.',
        ],
      },
    ],
    skills: [
      'Power BI',
      'DAX',
      'Data Cleaning',
      'ETL',
      'Scenario Modelling',
      'Operational Analytics',
    ],
    assetSlot: 'mining360',
    assetPromptLabel: 'Power BI dashboard screenshots & supporting analytics visuals',
  },
  {
    id: 'tata-steel-joda',
    number: '03',
    organization: 'Tata Steel – Joda Iron Mines',
    role: 'Summer Trainee | Industrial Training',
    period: 'May 2026 – June 2026',
    domain: 'Opencast Mining · Industrial Systems · Operations',
    summary:
      'Gained practical exposure to large-scale opencast iron ore mining operations and mine production workflows.',
    responsibilityGroups: [
      {
        heading: 'Key Learnings & Exposure',
        points: [
          'Gained practical exposure to large-scale opencast iron ore mining operations and mine production workflows.',
          'Studied drilling and blasting practices, bench formation and material handling operations.',
          'Explored Heavy Earth Moving Machinery (HEMM), Fleet Management Systems (FMS) and productivity monitoring.',
          'Observed industrial safety practices and operational efficiency measures in a working mine environment.',
        ],
      },
    ],
    skills: [
      'Opencast Mining',
      'HEMM',
      'Fleet Management Systems',
      'Material Handling',
      'Industrial Safety',
      'Operational Efficiency',
    ],
    assetSlot: 'education',
    assetPromptLabel: 'Industrial training photos & verified certificates',
  },
  {
    id: 'petnest',
    number: '04',
    organization: 'PetNest',
    role: 'Founder | Product & Growth',
    period: 'August 2025 – April 2026',
    domain: 'Startup · Product Development · Growth',
    summary:
      'Founded an AI-powered pet-care platform, taking the idea from problem identification to MVP development.',
    responsibilityGroups: [
      {
        heading: 'Key Contributions',
        points: [
          'Founded an AI-powered pet-care platform, taking the idea from problem identification to MVP development.',
          'Defined product vision, roadmap, PRDs and user experiences using Figma.',
          'Led a 7-member team across product development, engineering and go-to-market activities.',
          'Worked on product validation, user acquisition and growth initiatives; selected for incubation at NVCTI, IIT (ISM) Dhanbad.',
        ],
      },
    ],
    skills: [
      'Product Vision',
      'Roadmapping',
      'PRDs',
      'Figma',
      'Team Leadership',
      'Go-to-Market',
    ],
    assetSlot: 'petnest',
    assetPromptLabel: 'Logo, MVP screens, Figma designs, pitch deck & NVCTI incubation proof',
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'uzbekistan-energy-transition',
    number: '01',
    title: "Uzbekistan's 10-Year Energy Transition Plan",
    subtitle: 'Energy Strategy · Financial Modelling · Sustainability · Policy Research',
    category: 'Energy Strategy · Financial Modelling · Sustainability · Policy Research',
    selectedWork: true,
    highlightBadge: 'Global Top 10 · Switch Energy Alliance 2026',
    problemHeading: 'Overview',
    problemBody:
      'Developed a comprehensive 2027–2036 energy transition roadmap for Uzbekistan, addressing declining domestic gas production, energy security and winter supply shortages.',
    conceptHeading: 'Key Highlights',
    conceptBullets: [
      'Proposed a diversified energy portfolio targeting 19 GW of solar and 12.5 GW of wind capacity, supported by 8 GW of battery storage.',
      'Designed a gas-efficiency strategy covering methane leakage reduction, thermal power plant modernisation and residential heating improvements.',
      'Developed a $13.62 billion public investment framework, incorporating CAPEX, O&M and contingency within the proposed spending ceiling.',
      'Proposed a regional seasonal energy-trading mechanism involving Kyrgyzstan, Tajikistan and Turkmenistan to improve cross-border energy security.',
    ],
    contributionHeading: 'Strategic Focus',
    contributionBullets: [
      'Multi-decade energy portfolio planning across solar, wind and battery storage',
      'Public investment modelling within disciplined spending ceilings',
      'Cross-border seasonal energy-trading design for Central Asian security',
    ],
    demonstrates: [
      'Global Top 10 strategic planning combining energy economics, policy synthesis and quantitative modelling.',
    ],
    githubUrl: 'https://github.com/rachitkumarpadhan-create/Team-AURELIS',
    modelId: 'solaris-orrery',
    modelLabel: 'Conceptual Energy Transition Orrery',
    assetSlot: 'aurelis',
    assetChecklist: [
      'Switch Energy Alliance 2026 result evidence',
      'Final transition roadmap presentation',
      'Financial & capacity model highlights',
    ],
  },
  {
    id: 'habitgold-shagun-referral',
    number: '02',
    title: 'HabitGold – Shagun Referral Growth Engine',
    subtitle: 'Product & Growth Strategy | HabitGold Growth Hiring Challenge',
    category: 'Product & Growth Strategy · Unit Economics · GTM',
    selectedWork: true,
    highlightBadge: 'Product & Growth Strategy · Growth Hiring Challenge',
    problemHeading: 'Overview',
    problemBody:
      'Audited digital gold unit economics and designed a gamified, festival-led referral engine with a 180-day GTM roadmap to lower acquisition cost and accelerate organic saver growth.',
    conceptHeading: 'Key Highlights',
    conceptBullets: [
      'Unit Economics: Audited digital gold margins and acquisition economics, identifying a 208-day paid CAC payback period and significant retention inefficiencies.',
      'Growth Diagnostics: Mapped a 6-stage referral funnel, analysing conversion drop-offs, GST friction and bonus-abuse patterns to identify growth bottlenecks.',
      'Product Innovation: Designed a gamified Shagun Coin reward economy with festival-led referral loops (Matki Phod and Light a Diya) to drive organic acquisition.',
      'Strategy & Execution: Applied RICE prioritisation and developed a 180-day GTM roadmap, including MVP scoping, technical integrations and multi-layer fraud prevention.',
      'Business Impact: Projected 5,782 new savers, 86% lower blended CAC (₹56.53), 24-day payback and ₹2.21 Cr incremental GMV over six months.',
    ],
    contributionHeading: 'Growth Outcomes',
    contributionBullets: [
      '86% lower blended CAC projected (₹56.53) vs paid channels',
      'Payback period reduced from 208 days to 24 days',
      '5,782 new savers and ₹2.21 Cr incremental GMV over six months',
    ],
    demonstrates: [
      'Rigorous product-led growth thinking linking unit economics, behavioural loops and fraud-safe execution.',
    ],
    assetSlot: 'medhavi',
    assetChecklist: [
      'Funnel diagnostic breakdown',
      'Shagun Coin reward mechanics',
      '180-day GTM & RICE prioritisation matrix',
    ],
  },
  {
    id: 'pulse360-analytics',
    number: '03',
    title: 'Pulse360 Analytics – Business Performance Intelligence',
    subtitle: 'Python · Pandas · SQL · SQLite · Power BI · DAX',
    category: 'Business Intelligence · Data Analytics · Python · SQL',
    highlightBadge: 'End-to-End Business Analytics',
    problemHeading: 'Overview',
    problemBody:
      'Built an end-to-end business analytics solution to investigate transaction-level performance and identify revenue and profitability trends.',
    conceptHeading: 'Key Highlights',
    conceptBullets: [
      'Processed 3,000+ transaction records using Python (Pandas) and SQL (SQLite) to develop structured business KPIs.',
      'Analysed regional and departmental performance, identifying approximately 20% profit-margin erosion associated with heavy discounting.',
      'Developed interactive Power BI dashboards using DAX to visualise revenue trends, profitability and business performance.',
      'Translated analytical findings into actionable insights for improving pricing and business decisions.',
    ],
    contributionHeading: 'Technical Stack & Focus',
    contributionBullets: [
      'Data cleaning, aggregation and KPI modelling with Python (Pandas) & SQL (SQLite)',
      'Interactive Power BI executive dashboards powered by DAX measures',
      'Pricing & margin diagnostics across regions and departments',
    ],
    demonstrates: [
      'Turning raw transaction logs into decision-ready business intelligence and clear pricing recommendations.',
    ],
    modelId: 'aura-monolith',
    modelLabel: 'Conceptual Analytics Strata Core',
    assetSlot: 'mining360',
    assetChecklist: [
      'Power BI dashboard screenshots',
      'Python & SQL pipeline documentation',
      'Margin erosion diagnostic summary',
    ],
  },
  {
    id: 'india-critical-minerals',
    number: '04',
    title: 'India Critical Minerals – Techno-Economic Viability Assessment',
    subtitle: 'Mining Economics · Policy Research · Financial Modelling · Critical Minerals',
    category: 'Mining Economics · Policy Research · Financial Modelling',
    highlightBadge: 'Policy Research · Financial Modelling',
    problemHeading: 'Overview',
    problemBody:
      "Conducted a techno-economic assessment of India's critical mineral auction landscape to understand the gap between mineral resource potential and successful project development.",
    conceptHeading: 'Key Highlights',
    conceptBullets: [
      'Developed a six-dimensional viability scorecard covering 88 government-auctioned mineral blocks across four auction tranches (2023–24).',
      'Investigated why over 70% of blocks faced cancellation despite an estimated ₹45,000 crore in mineral deposits, identifying geological data gaps and domestic processing constraints.',
      'Designed a 2×2 policy prioritisation matrix to evaluate investment readiness and strategic intervention requirements.',
      "Developed an allocation framework for India's ₹34,300 crore National Critical Mineral Mission, supported by three block-level NPV sensitivity models.",
    ],
    contributionHeading: 'Analytical Frameworks',
    contributionBullets: [
      'Six-dimensional viability scorecard across 88 auctioned blocks',
      '2×2 policy prioritisation matrix for investment readiness',
      'Block-level NPV sensitivity models supporting capital allocation',
    ],
    demonstrates: [
      'Deep mining-sector domain rigour applied to public policy, auction economics and capital allocation strategy.',
    ],
    assetSlot: 'wheelpro',
    assetChecklist: [
      '88-block viability scorecard',
      '2×2 policy prioritisation matrix',
      'NPV sensitivity modelling sheets',
    ],
  },
  {
    id: 'petnest-case-study',
    number: '05',
    title: 'PetNest – Building an AI-Powered Pet Care Platform',
    subtitle: '0-to-1 Product Development · Entrepreneurship · Product Strategy · Growth',
    category: '0-to-1 Product Development · Entrepreneurship · Product Strategy · Growth',
    selectedWork: true,
    highlightBadge: 'Incubated · NVCTI, IIT (ISM) Dhanbad',
    problemHeading: 'Overview',
    problemBody:
      'Founded PetNest, a digital pet-care platform aimed at simplifying pet ownership by bringing essential pet services into one ecosystem.',
    conceptHeading: 'Key Highlights',
    conceptBullets: [
      'Took the product from initial problem identification to MVP, defining product vision, PRDs, user stories and product roadmap.',
      'Designed the application interface, user journeys and onboarding experience using Figma.',
      'Led a seven-member cross-functional team across product development, engineering and go-to-market activities.',
      'Worked on product validation, market research and growth initiatives, securing incubation at NVCTI, IIT (ISM) Dhanbad.',
    ],
    contributionHeading: 'Execution Highlights',
    contributionBullets: [
      '0-to-1 product vision, PRDs, user stories and roadmap definition',
      'Figma interface design, user journeys and onboarding experience',
      'Led a 7-member cross-functional product, engineering & GTM team',
    ],
    demonstrates: [
      'End-to-end founder execution from problem discovery and UX design to team leadership and startup incubation.',
    ],
    modelId: 'nextlevel-core',
    modelLabel: 'Conceptual Product Ecosystem Core',
    assetSlot: 'petnest',
    assetChecklist: [
      'PetNest logo',
      'Product & MVP screenshots',
      'Figma wireframes & flows',
      'NVCTI incubation proof',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: '01',
    title: 'Switch Energy Alliance Global Competition 2026',
    metric: '10th Place Globally | Global Top 10 Team',
    description:
      'Secured 10th position among 420 teams representing 58 countries in an international energy competition. Developed strategic solutions addressing global energy challenges through research, innovation and analytical problem-solving.',
  },
  {
    number: '02',
    title: 'Incubate MedTech Hackathon 2025',
    metric: 'National Semifinalist | Team InnovateRx',
    description:
      'Reached the national semifinals with an innovative healthcare solution focused on early detection of preeclampsia. Combined medical technology, product innovation and problem-solving to address a critical maternal healthcare challenge.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: 'A',
    title: 'Product Management',
    skills: [
      'Product Discovery & User Research',
      'Product Strategy & Roadmapping',
      'PRDs & User Stories',
      'Jobs To Be Done (JTBD)',
      'CIRCLES Framework',
      'MVP Development & Validation',
      'Feature Prioritisation (RICE & Kano)',
      'User Journey Mapping',
      'Product Positioning & GTM Strategy',
    ],
  },
  {
    code: 'B',
    title: 'Business Strategy & Consulting',
    skills: [
      'Strategic & Market Research',
      'Business Problem Solving',
      'Market Sizing (TAM, SAM & SOM)',
      'Competitive Analysis',
      'Business Model Evaluation',
      "SWOT & Porter's Five Forces",
      'Scenario Analysis & Guesstimates',
      'Opportunity Identification',
      'Structured Thinking & Hypothesis-driven Problem Solving',
    ],
  },
  {
    code: 'C',
    title: 'Data & Product Analytics',
    skills: [
      'Python & SQL',
      'Power BI & DAX',
      'Data Cleaning & ETL',
      'Data Visualisation & Business Intelligence',
      'Product Metrics & KPI Development',
      'AARRR & HEART Frameworks',
      'North Star & Metric Trees',
      'Root Cause Analysis (RCA)',
      'A/B Testing & Experimentation',
    ],
  },
  {
    code: 'D',
    title: 'Product Design & UX',
    skills: [
      'Figma & UI/UX Design',
      'Wireframing & Prototyping',
      'User Research & Pain-point Identification',
      'Information Architecture',
      'User Flows & Journey Mapping',
      'Design Thinking',
      'Usability & Product Experience',
      'Visual Communication',
    ],
  },
  {
    code: 'E',
    title: 'AI & Technical Product',
    skills: [
      'Artificial Intelligence & Generative AI',
      'AI Product Discovery & Use Cases',
      'LLM Fundamentals & Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'AI Evaluation & Quality Metrics',
      'API & REST Fundamentals',
      'Client–Server Architecture',
      'Database Fundamentals (SQL & NoSQL)',
      'System Design & Technical Trade-offs',
    ],
  },
  {
    code: 'F',
    title: 'Leadership & Execution',
    skills: [
      'Cross-functional Team Leadership',
      'Stakeholder Communication',
      'Project & Product Execution',
      'Go-to-Market Coordination',
      'Strategic Decision-making',
      'Problem Structuring & Critical Thinking',
      'Team Collaboration & Ownership',
      'Presentation & Storytelling',
    ],
  },
];

export const EDUCATION_DATA = {
  institution: 'Indian Institute of Technology (ISM) Dhanbad',
  degree: 'Bachelor of Technology – Mining Engineering',
  years: '2024–2028',
  overview:
    'IIT (ISM) Dhanbad provides the engineering foundation for my understanding of industrial systems, technical problem-solving, operations and resource management, exposing me to the technical and operational dimensions of the mining and natural resources industry.',
  interdisciplinary: [
    'Product Management',
    'Entrepreneurship',
    'Business Strategy',
    'Data Analytics',
    'Technology and Innovation',
    'Energy and Sustainability',
  ],
  academicInterests: [
    'Mine Planning and Design',
    'Underground Metal Mining',
    'Advanced Surveying Techniques',
    'Numerical Modelling',
    'Mining Operations and Productivity',
    'Decision Modelling',
    'Industrial Systems',
  ],
  certification: {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI and Stanford University',
    focus:
      'Explored machine learning concepts, neural networks and advanced learning algorithms through structured online learning.',
  },
  additionalInterests: [
    'Artificial Intelligence and Generative AI',
    'Data Analytics',
    'Product Development',
    'UI/UX and Human-Centred Design',
  ],
};

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    number: '01',
    organization: 'E-Cell, IIT (ISM) Dhanbad',
    role: 'Senior Associate',
    points: [
      'Contributing to entrepreneurship and startup ecosystem initiatives.',
      'Supporting student engagement, innovation and entrepreneurial activities.',
    ],
  },
  {
    number: '02',
    organization: 'SME, IIT (ISM) Student Chapter',
    role: 'Design Head',
    points: [
      'Leading design-related initiatives and creative execution.',
      'Managing visual communication and design requirements.',
    ],
  },
  {
    number: '03',
    organization: 'Kartavya NGO',
    role: 'Social Media Head & Social Worker',
    points: [
      'Managing social media communication and digital outreach.',
      'Contributing to community engagement and social-impact activities.',
    ],
  },
  {
    number: '04',
    organization: 'Organising Team, Basant 2026',
    role: 'Core Team Member',
    points: [
      'Contributing to event planning and coordination.',
      'Supporting organisational and execution responsibilities.',
    ],
  },
  {
    number: '05',
    organization: 'Mailer Daemon, IIT (ISM) Dhanbad',
    role: 'Layout Designer',
    points: [
      'Working on layout design and visual presentation.',
      'Supporting creative and design execution.',
    ],
  },
  {
    number: '06',
    organization: 'CSR Conclave 2026, Design Team',
    role: 'Organising Team',
    points: [
      'Contributing to event design and visual communication.',
      'Supporting creative coordination and event-related design requirements.',
    ],
  },
];

export const ASSET_GALLERY_META: {
  key: AssetGalleryKey;
  title: string;
  helper: string;
}[] = [
  {
    key: 'petnest',
    title: 'PetNest',
    helper: 'Logo, product screenshots, Figma designs, MVP screens, presentation & NVCTI proof',
  },
  {
    key: 'mining360',
    title: 'Mining 360 Services',
    helper: 'Power BI dashboard screenshots, analytics project visuals & supporting docs',
  },
  {
    key: 'aurelis',
    title: 'Switch Energy Alliance (Team AURELIS)',
    helper: 'Team photograph, certificate/result proof, final presentation & competition logo',
  },
  {
    key: 'medhavi',
    title: 'Medhavi X EdTech',
    helper: 'Landing-page screenshots, Figma frames & product documentation',
  },
  {
    key: 'wheelpro',
    title: 'WheelPro',
    helper: 'Figma UI/UX screenshots, user flows & wireframes',
  },
  {
    key: 'education',
    title: 'Education, Training & Extracurricular',
    helper: 'Verified certificates, event photographs & leadership evidence',
  },
];
