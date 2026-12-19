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
  defaultGithubUrl: 'https://github.com/rachitkumarpadhan-create/Team-AURELIS',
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
    role: 'Product & Strategy Intern',
    period: 'October 2026 – November 2026',
    domain: 'Product Strategy · EdTech · Digital Experience',
    summary:
      'Contributed to product and strategy-related initiatives within an education-focused digital environment.',
    responsibilityGroups: [
      {
        heading: 'Product & Digital Experience Contributions',
        points: [
          'Worked on the Medhavi X EdTech landing page structure and digital experience.',
          'Contributed to product requirement documentation (PRDs).',
          'Explored product communication, positioning, user journeys and information architecture.',
          'Contributed to translating product requirements into a clear digital interface.',
        ],
      },
    ],
    skills: [
      'Product Strategy',
      'PRD Development',
      'EdTech',
      'UI/UX',
      'Product Communication',
      'User Experience',
    ],
    assetSlot: 'medhavi',
    assetPromptLabel: 'Medhavi X EdTech landing page screenshots & PRD artifacts',
  },
  {
    id: 'mining-360',
    number: '02',
    organization: 'Mining 360 Services',
    role: 'Remote Research Intern – Analytics',
    period: 'May 2026 – July 2026',
    domain: 'Analytics · Research · Mining Operations',
    summary:
      'Worked on mining-related analytics and operational research, exploring how data and business intelligence can improve operational visibility and decision-making.',
    responsibilityGroups: [
      {
        heading: 'Data Analytics and Business Intelligence',
        points: [
          'Worked with 500+ raw operational data points, performing data cleaning and transformation.',
          'Used Power BI to develop analytical dashboards and applied DAX for data modelling.',
          'Structured operational information into meaningful visual insights.',
        ],
      },
      {
        heading: 'Dashboard Development',
        points: [
          'Developed three Power BI dashboards organising operational KPIs and reporting information.',
          'Presented complex operational data in accessible decision-ready formats.',
        ],
      },
      {
        heading: 'Operational Research',
        points: [
          'Contributed to scenario modelling across two mining case studies.',
          'Analysed operational processes, performance indicators and potential value-leakage areas.',
          'Supported research-based consulting deliverables.',
        ],
      },
    ],
    outcomes: [
      'Developed three Power BI dashboards from 500+ operational data points.',
      'Contributed to approximately 40% reduction in client reporting turnaround.',
      'Analysed two mining operational case studies and identified three potential value-leakage areas.',
    ],
    skills: [
      'Power BI',
      'DAX',
      'Data Cleaning',
      'ETL',
      'Operational Analytics',
      'Business Intelligence',
      'Research',
      'Scenario Modelling',
    ],
    assetSlot: 'mining360',
    assetPromptLabel: 'Power BI dashboard screenshots & supporting analytics visuals',
  },
  {
    id: 'tata-steel-joda',
    number: '03',
    organization: 'Tata Steel, Joda Iron Mines',
    role: 'Industrial Training – Mining Operations Exposure',
    period: 'May 2026 – June 2026',
    domain: 'Opencast Mining · Industrial Systems · Operations',
    summary:
      'Industrial exposure at Joda Iron Mines, gaining practical understanding of large-scale iron ore mining operations and industrial processes.',
    responsibilityGroups: [
      {
        heading: 'Operational Areas Explored',
        points: [
          'Opencast mining operations, bench design and mine planning concepts.',
          'Drilling and blasting concepts and field execution workflows.',
          'Heavy Earth Moving Machinery (HEMM) and equipment productivity.',
          'Fleet Management Systems and industrial mining safety practices.',
        ],
      },
    ],
    whyItMatters:
      'This experience connects my academic engineering foundation with real industrial operations and provides context for my interest in mining technology, industrial analytics, operational efficiency and technology-led transformation.',
    skills: [
      'Opencast Mining',
      'HEMM',
      'Fleet Management Systems',
      'Equipment Productivity',
      'Industrial Safety',
      'Mining Operations',
    ],
    assetSlot: 'education',
    assetPromptLabel: 'Industrial training photos & verified certificates',
  },
  {
    id: 'petnest',
    number: '04',
    organization: 'PetNest',
    role: 'Founder & Product Lead',
    period: 'August 2025 – April 2026',
    domain: 'Startup · Product Development · Entrepreneurship',
    summary:
      'PetNest is an AI-enabled pet-care platform concept aimed at making pet ownership more convenient through integrated pet-care services—bringing together pet essentials, veterinary consultations and related services in one unified digital experience.',
    responsibilityGroups: [
      {
        heading: 'Product Vision and Strategy',
        points: [
          'Contributed to defining the product vision and overall direction.',
          'Identified user problems and opportunities within the pet-care ecosystem.',
          'Worked on product positioning and the initial business concept.',
          'Helped define the MVP scope and product priorities.',
        ],
      },
      {
        heading: 'Product Management',
        points: [
          'Developed product requirements and user stories.',
          'Structured feature requirements and product workflows.',
          'Worked on onboarding journeys and user experience.',
          'Translated product ideas into actionable development requirements.',
        ],
      },
      {
        heading: 'UI/UX and Design',
        points: [
          'Worked on Figma-based interface design, wireframes and user flows.',
          'Explored onboarding and interaction design to simplify overall usability.',
        ],
      },
      {
        heading: 'Team Leadership & Validation',
        points: [
          'Led a seven-member engineering and go-to-market team across product, tech and business.',
          'Explored Power BI for product and usage-data validation to evaluate product assumptions.',
        ],
      },
    ],
    outcomes: [
      'Developed the initial MVP direction, PRDs and user stories.',
      'Built initial product and onboarding experience concepts.',
      'Coordinated a seven-member multidisciplinary team.',
      'Selected/incubated at NVCTI, IIT (ISM).',
    ],
    skills: [
      'Product Strategy',
      'MVP Development',
      'PRDs',
      'User Stories',
      'Figma',
      'Team Leadership',
      'Entrepreneurship',
      'Product Execution',
    ],
    assetSlot: 'petnest',
    assetPromptLabel: 'Logo, MVP screens, Figma designs, pitch deck & NVCTI incubation proof',
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'petnest-case-study',
    number: '01',
    title: 'PetNest',
    subtitle: 'Building an integrated pet-care experience',
    category: 'Product Management · AI · Entrepreneurship',
    selectedWork: true,
    highlightBadge: 'Selected Work · Incubated at NVCTI, IIT (ISM)',
    problemHeading: 'The Problem Space',
    problemBody:
      'Pet owners often need to navigate multiple disconnected services and channels to manage everyday pet care. PetNest explores simplifying this fragmented journey through a single integrated digital platform.',
    conceptHeading: 'Product Concept',
    conceptBullets: [
      'Pet food and daily essentials commerce',
      'Veterinary consultation booking workflows',
      'Integrated pet-care services & home delivery',
      'AI-enabled personalised pet-care product experiences',
    ],
    contributionHeading: 'My Contribution',
    contributionBullets: [
      'Product vision, MVP planning and feature prioritisation',
      'Product requirements (PRDs) and structured user stories',
      'User journeys, onboarding architecture and Figma UI/UX design',
      'Led a 7-member engineering & go-to-market team',
      'Initial business model and Power BI validation exploration',
    ],
    demonstrates: [
      'End-to-end product thinking beyond isolated features — conceptualisation, structuring, UX design and multidisciplinary execution.',
    ],
    modelId: 'nextlevel-core',
    modelLabel: 'Conceptual Product Ecosystem Core',
    assetSlot: 'petnest',
    assetChecklist: [
      'PetNest logo',
      'Product & MVP screenshots',
      'Figma wireframes & flows',
      'Product presentation',
      'NVCTI incubation evidence',
    ],
  },
  {
    id: 'team-aurelis',
    number: '02',
    title: 'Team AURELIS',
    subtitle: 'Switch Energy Alliance 2026 — 10th Position Globally',
    category: 'Global Competition · Energy Strategy · Consulting',
    selectedWork: true,
    highlightBadge: 'Selected Work · 10th Position Global Competition',
    problemHeading: 'Competition Overview',
    problemBody:
      'Participated in Switch Energy Alliance 2026 as part of Team AURELIS, tackling international energy planning, strategic analysis and complex energy-transition trade-offs. Team AURELIS secured a Top 10 global finish, achieving 10th position.',
    conceptHeading: 'Key Involvement',
    conceptBullets: [
      'Deep energy-sector research and information synthesis',
      'Strategic problem decomposition and scenario evaluation',
      'Structured, evidence-backed policy & investment recommendations',
      'Cross-functional collaborative brainstorming under competition deadlines',
    ],
    contributionHeading: 'What This Project Demonstrates',
    contributionBullets: [
      'Strategic thinking and structured consulting-grade recommendations',
      'Analytical reasoning across global energy transition constraints',
      'Interdisciplinary team collaboration across complex open-ended problems',
    ],
    demonstrates: [
      'Top 10 Global execution combining technical energy awareness with structured strategic synthesis.',
    ],
    teamMembers: ['Rachit', 'Swastik', 'Swasti', 'Rimgham'],
    githubUrl: 'https://github.com/rachitkumarpadhan-create/Team-AURELIS',
    modelId: 'solaris-orrery',
    modelLabel: 'Conceptual Energy Transition Orrery',
    assetSlot: 'aurelis',
    assetChecklist: [
      'Team AURELIS photograph',
      'Switch Energy Alliance certificate / result evidence',
      'Final competition presentation',
      'Competition logo & supporting materials',
    ],
  },
  {
    id: 'mining-operations-analytics',
    number: '03',
    title: 'Mining Operations Analytics',
    subtitle: 'Operational Intelligence Through Data',
    category: 'Business Intelligence · Analytics · Mining',
    problemHeading: 'Project Overview',
    problemBody:
      'An analytics-focused initiative exploring raw mining operational data through business intelligence dashboards, KPI structures and scenario analysis to improve operational visibility and reduce reporting bottlenecks.',
    conceptHeading: 'Key Components',
    conceptBullets: [
      'Data preparation, cleaning and ETL pipelines across 500+ operational data points',
      'Three Power BI dashboards powered by DAX data modelling and calculations',
      'Operational KPI tracking and visual reporting (~40% faster reporting turnaround)',
      'Scenario modelling across two mining case studies & identification of three value-leakage areas',
    ],
    contributionHeading: 'My Contribution',
    contributionBullets: [
      'Converted raw, unstructured operational datasets into clear executive BI dashboards',
      'Connected quantitative metrics directly to practical operational and consulting questions',
    ],
    demonstrates: [
      'Connecting technical data preparation and BI modelling directly to operational value and client decision-making.',
    ],
    modelId: 'aura-monolith',
    modelLabel: 'Conceptual Operational Strata Core',
    assetSlot: 'mining360',
    assetChecklist: [
      'Power BI dashboard screenshots',
      'Analytics workflow visuals',
      'Supporting case study documentation',
    ],
  },
  {
    id: 'medhavi-x-edtech',
    number: '04',
    title: 'Medhavi X EdTech',
    subtitle: 'Digital Product Experience & Strategy',
    category: 'Product Strategy · EdTech · UI/UX',
    problemHeading: 'Project Overview',
    problemBody:
      'A digital product and landing-page initiative focused on communicating an education-focused offering clearly through structured information architecture and user-centred product flows.',
    conceptHeading: 'Key Components',
    conceptBullets: [
      'Product requirement documentation (PRDs) aligned with EdTech audience needs',
      'Landing-page content hierarchy and information architecture',
      'Clear product positioning, communication and digital interface structure',
    ],
    contributionHeading: 'My Contribution',
    contributionBullets: [
      'Translated strategic product requirements into cohesive user journeys and landing page structure',
      'Bridged product communication goals with accessible UX layout decisions',
    ],
    demonstrates: [
      'Aligning product requirements, messaging clarity and user experience inside a digital EdTech interface.',
    ],
    assetSlot: 'medhavi',
    assetChecklist: [
      'Medhavi X landing-page screenshots',
      'Information architecture & Figma wireframes',
      'Product requirement highlights',
    ],
  },
  {
    id: 'wheelpro',
    number: '05',
    title: 'WheelPro',
    subtitle: 'UI/UX and Product Design Exploration',
    category: 'Product Design · UI/UX · Digital Experience',
    problemHeading: 'Project Overview',
    problemBody:
      'A human-centred product design exploration focused on understanding core user friction points and crafting clear, intuitive digital interface workflows from early wireframes through final screens.',
    conceptHeading: 'Design Process Showcased',
    conceptBullets: [
      'Product concept framing and user problem definition',
      'End-to-end user flows and low-fidelity wireframes',
      'High-fidelity interface design decisions and screen architecture',
    ],
    contributionHeading: 'My Contribution',
    contributionBullets: [
      'Owned problem framing, interaction flow mapping and visual interface exploration in Figma',
      'Iterated on layout hierarchy to maximise clarity and usability',
    ],
    demonstrates: [
      'Structured UI/UX craft and design-thinking rigour grounded in real user workflows.',
    ],
    assetSlot: 'wheelpro',
    assetChecklist: [
      'WheelPro Figma screens',
      'User flow & wireframe boards',
      'Design system notes',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: '01',
    title: 'Global Top 10 – Switch Energy Alliance 2026',
    metric: '10th Global',
    description:
      'Secured 10th position globally as part of Team AURELIS in an international energy planning and strategy competition.',
  },
  {
    number: '02',
    title: 'PetNest – Startup Incubation / Selection',
    metric: 'NVCTI, IIT (ISM)',
    description:
      'PetNest was selected and incubated at NVCTI, IIT (ISM), reflecting its early-stage entrepreneurial and product-development journey.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: 'A',
    title: 'Product Management',
    skills: [
      'Product Discovery',
      'Product Strategy',
      'Product Requirements Documents',
      'User Stories',
      'MVP Development',
      'Feature Prioritisation',
      'Product Roadmapping',
      'User Journey Mapping',
      'Product Positioning',
      'Go-to-Market Thinking',
    ],
  },
  {
    code: 'B',
    title: 'Business & Strategy',
    skills: [
      'Strategic Research',
      'Business Problem Solving',
      'Market Research',
      'Structured Thinking',
      'Consulting Frameworks',
      'Scenario Analysis',
      'Opportunity Identification',
      'Business Communication',
      'Competitive Analysis',
    ],
  },
  {
    code: 'C',
    title: 'Data & Analytics',
    skills: [
      'Python',
      'SQL',
      'Power BI',
      'DAX',
      'Data Cleaning',
      'ETL',
      'Data Visualisation',
      'Business Intelligence',
      'Operational Analytics',
    ],
  },
  {
    code: 'D',
    title: 'Design & Experience',
    skills: [
      'Figma',
      'UI/UX Design',
      'Wireframing',
      'Prototyping',
      'User Flows',
      'Information Architecture',
      'Visual Communication',
      'Design Thinking',
    ],
  },
  {
    code: 'E',
    title: 'Technology & Industry',
    skills: [
      'Artificial Intelligence',
      'Generative AI',
      'Machine Learning Fundamentals',
      'Mining Engineering',
      'Mining Operations',
      'Industrial Systems',
      'Energy and Sustainability',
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
