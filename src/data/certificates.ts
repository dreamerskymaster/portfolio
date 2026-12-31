/**
 * Every certificate, course and program certificate on the Certifications page.
 *
 * `kind` decides where an item is counted and shown, so the headline number
 * only counts certifications:
 *   certification  certifications and specializations (shown first)
 *   course         short online courses and employer trainings
 *   program        internship certificates and virtual job simulations
 *   language       language tests
 * `topic` drives the course filter on the page.
 */
export type CertificateKind = 'certification' | 'course' | 'program' | 'language';

export const COURSE_TOPICS = [
  'Quality & Lean Six Sigma',
  'Project Management',
  'Operations & Supply Chain',
  'Leadership & Problem Solving',
  'Manufacturing & Automation',
  'Data, AI & Cloud',
  'Workplace Safety & Compliance',
] as const;

export type CertificateTopic = (typeof COURSE_TOPICS)[number] | 'Programs & Experience' | 'Language';

export interface Certificate {
  id: string;
  name: string;
  provider: string;
  kind: CertificateKind;
  topic: CertificateTopic;
  year: string;
  month?: string;
  score?: string;
  filePath?: string;
  description?: string;
  skills?: string[];
  relevance?: string;
}

export const certificates: Certificate[] = [
  // Certifications, strongest first
  {
    id: 'alison-six-sigma',
    name: 'Six Sigma Yellow Belt',
    provider: 'Alison',
    kind: 'certification',
    topic: 'Quality & Lean Six Sigma',
    year: '2023',
    filePath: '/certificates/Alison - Six Sigma.jpg',
    description: 'Six Sigma Yellow Belt certification in quality management',
    skills: ['Six Sigma', 'Quality Control', 'Statistical Analysis'],
    relevance: 'Quality improvement methodology for manufacturing processes'
  },
  {
    id: 'msi-white-belt',
    name: 'MSI White Belt Six Sigma',
    provider: 'MSI',
    kind: 'certification',
    topic: 'Quality & Lean Six Sigma',
    year: '2023',
    filePath: '/certificates/MSI - White Belt Certificate.pdf',
    description: 'MSI White Belt Six Sigma certification',
    skills: ['Six Sigma', 'Quality Management', 'Process Improvement'],
    relevance: 'Foundation in Six Sigma methodology'
  },
  {
    id: 'smart-manufacturing-kino',
    name: 'Smart Manufacturing Certification',
    provider: 'Kino',
    kind: 'certification',
    topic: 'Manufacturing & Automation',
    year: '2024',
    filePath: '/certificates/Smart Manufacturing - Kino.pdf',
    description: 'Advanced smart manufacturing and Industry 4.0 implementation',
    skills: ['Smart Manufacturing', 'Industry 4.0', 'Digital Transformation'],
    relevance: 'Cutting-edge manufacturing technology and automation'
  },
  {
    id: 'digital-manufacturing-design-technology-specialization',
    name: 'Digital Manufacturing & Design Technology Specialization',
    provider: 'Coursera',
    kind: 'certification',
    topic: 'Manufacturing & Automation',
    year: '2024'
  },
  {
    id: 'pmi-agile',
    name: 'PMI Agile Project Management',
    provider: 'PMI',
    kind: 'certification',
    topic: 'Project Management',
    year: '2023',
    filePath: '/certificates/PMI - Aglie.pdf',
    description: 'Agile project management methodology and implementation',
    skills: ['Agile', 'Project Management', 'Scrum', 'Team Leadership'],
    relevance: 'Modern project management for manufacturing initiatives'
  },
  {
    id: 'pmi-waterfall',
    name: 'PMI Waterfall Project Management',
    provider: 'PMI',
    kind: 'certification',
    topic: 'Project Management',
    year: '2023',
    filePath: '/certificates/PMI - Waterfall.pdf',
    description: 'Traditional waterfall project management methodology',
    skills: ['Waterfall', 'Project Management', 'Planning', 'Risk Management'],
    relevance: 'Structured approach for complex manufacturing projects'
  },
  {
    id: 'aws-ai-ml-dl',
    name: 'AWS AI/ML/DL Certificate',
    provider: 'AWS',
    kind: 'certification',
    topic: 'Data, AI & Cloud',
    year: '2024',
    filePath: '/certificates/AWS/AI ML DL.pdf',
    description: 'Comprehensive AWS certification in Artificial Intelligence, Machine Learning, and Deep Learning',
    skills: ['AWS', 'Machine Learning', 'Deep Learning', 'AI', 'Cloud Computing'],
    relevance: 'Directly relevant to AI-powered manufacturing solutions'
  },

  // Short online courses and employer trainings
  {
    id: 'linkedin-lean-six-sigma',
    name: 'Lean Six Sigma Foundations',
    provider: 'LinkedIn Learning',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2023',
    filePath: '/certificates/LinkedIn/CertificateOfCompletion_Lean Six Sigma Foundations.pdf',
    description: 'Comprehensive Lean Six Sigma methodology and implementation',
    skills: ['Lean Six Sigma', 'DMAIC', 'Process Improvement', 'Quality Management'],
    relevance: 'Proven methodology for manufacturing process optimization'
  },
  {
    id: 'gl-project-management',
    name: 'Project Management',
    provider: 'Great Learning',
    kind: 'course',
    topic: 'Project Management',
    year: '2023',
    filePath: '/certificates/Great Learning/Project Management.pdf',
    description: 'Project management methodologies and tools',
    skills: ['Project Management', 'Planning', 'Execution'],
    relevance: 'Structured project delivery for manufacturing initiatives'
  },
  {
    id: 'linkedin-operations-management',
    name: 'Operations Management Foundations',
    provider: 'LinkedIn Learning',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2023',
    filePath: '/certificates/LinkedIn/CertificateOfCompletion_Operations Management Foundations.pdf',
    description: 'Fundamental operations management principles and practices',
    skills: ['Operations Management', 'Process Optimization', 'Resource Planning'],
    relevance: 'Core operations management for manufacturing excellence'
  },
  {
    id: 'linkedin-supply-chain',
    name: 'Supply Chain Foundations',
    provider: 'LinkedIn Learning',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2023',
    filePath: '/certificates/LinkedIn/CertificateOfCompletion_Supply Chain Foundations.pdf',
    description: 'End-to-end supply chain management and optimization strategies',
    skills: ['Supply Chain Management', 'Logistics', 'Vendor Management'],
    relevance: 'Essential for integrated manufacturing operations'
  },
  {
    id: 'coursera-supply-chain',
    name: 'Supply Chain Management',
    provider: 'Coursera',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2023',
    filePath: '/certificates/Coursera/Coursera 4HTWFWB7Y4XY.pdf',
    description: 'Comprehensive supply chain management and optimization',
    skills: ['Supply Chain', 'Logistics', 'Operations Management'],
    relevance: 'Essential for end-to-end manufacturing operations'
  },
  {
    id: 'gl-supply-chain',
    name: 'Supply Chain Management',
    provider: 'Great Learning',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2023',
    filePath: '/certificates/Great Learning/Supply Chain Management.pdf',
    description: 'Comprehensive supply chain management course',
    skills: ['Supply Chain', 'Logistics', 'Operations'],
    relevance: 'Advanced supply chain optimization strategies'
  },
  {
    id: 'coursera-manufacturing',
    name: 'Manufacturing Process Control',
    provider: 'Coursera',
    kind: 'course',
    topic: 'Manufacturing & Automation',
    year: '2023',
    filePath: '/certificates/Coursera/Coursera 2FYNY8UGZ92F.pdf',
    description: 'Advanced manufacturing process control and optimization',
    skills: ['Process Control', 'Manufacturing', 'Quality Control'],
    relevance: 'Core manufacturing engineering expertise'
  },
  {
    id: 'coursera-data-science',
    name: 'Data Science for Manufacturing',
    provider: 'Coursera',
    kind: 'course',
    topic: 'Data, AI & Cloud',
    year: '2023',
    filePath: '/certificates/Coursera/Coursera 58A4CHMVYE9Z.pdf',
    description: 'Data science applications in manufacturing and predictive analytics',
    skills: ['Data Science', 'Predictive Analytics', 'Manufacturing Intelligence'],
    relevance: 'Critical for predictive maintenance and data-driven manufacturing'
  },
  {
    id: 'aws-iot-intro-1',
    name: 'AWS IoT Introduction 1',
    provider: 'AWS',
    kind: 'course',
    topic: 'Data, AI & Cloud',
    year: '2024',
    filePath: '/certificates/AWS/AWS IoT Intro 1 Certificate.pdf',
    description: 'Introduction to AWS IoT services and implementation',
    skills: ['AWS IoT', 'Cloud Computing', 'IoT Architecture'],
    relevance: 'Essential for smart manufacturing and IoT integration projects'
  },
  {
    id: 'aws-iot-intro-2',
    name: 'AWS IoT Introduction 2',
    provider: 'AWS',
    kind: 'course',
    topic: 'Data, AI & Cloud',
    year: '2024',
    filePath: '/certificates/AWS/AWS IoT Intro 2 Certificate.pdf',
    description: 'Advanced AWS IoT services and best practices',
    skills: ['AWS IoT', 'Cloud Computing', 'IoT Security'],
    relevance: 'Advanced IoT implementation for manufacturing systems'
  },
  {
    id: 'aws-iot-raspberry-pi',
    name: 'IoT with Raspberry Pi on AWS',
    provider: 'AWS',
    kind: 'course',
    topic: 'Data, AI & Cloud',
    year: '2024',
    filePath: '/certificates/AWS/Iot Raspiberry Pi AWS.pdf',
    description: 'Hands-on IoT development using Raspberry Pi and AWS services',
    skills: ['Raspberry Pi', 'AWS IoT', 'Embedded Systems', 'Python'],
    relevance: 'Practical IoT implementation for manufacturing automation'
  },
  {
    id: 'srm-python',
    name: 'Advanced Python Programming',
    provider: 'SRM Institute',
    kind: 'course',
    topic: 'Data, AI & Cloud',
    year: '2020',
    filePath: '/certificates/SRM/Python Certificate.jpg',
    description: 'Advanced Python data structures and development patterns',
    skills: ['Python', 'Data Science', 'Programming'],
    relevance: 'Core data processing for manufacturing intelligence'
  },
  {
    id: 'skillsoft-data-analysis-and-root-cause-analysis-in-six-sigma-with-lean-tools-and-fmea',
    name: 'Data Analysis and Root Cause Analysis in Six Sigma with Lean Tools and FMEA',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-six-sigma-statistical-process-control-basics',
    name: 'Six Sigma Statistical Process Control Basics',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-six-sigma-process-control-tools',
    name: 'Six Sigma Process Control Tools',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-six-sigma-and-lean-foundations-and-principles',
    name: 'Six Sigma and Lean Foundations and Principles',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-lean-six-sigma-white-yellow-belt-certification',
    name: 'Lean Six Sigma White & Yellow Belt Certification',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-using-lean-to-improve-flow-and-pull',
    name: 'Using Lean to Improve Flow and Pull',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-using-lean-to-reduce-waste-and-streamline-value-flow',
    name: 'Using Lean to Reduce Waste and Streamline Value Flow',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-using-lean-to-perfect-organizational-processes',
    name: 'Using Lean to Perfect Organizational Processes',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-quality-procurement-planning',
    name: 'Quality & Procurement Planning',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Quality & Lean Six Sigma',
    year: '2024'
  },
  {
    id: 'skillsoft-fundamentals-of-agile-waterfall-project-management',
    name: 'Fundamentals of Agile & Waterfall Project Management',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-strategically-focused-project-management',
    name: 'Strategically Focused Project Management',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-project-management-practical-exercises',
    name: 'Project Management Practical Exercises',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-managing-a-project-to-minimize-risk-and-maximize-quality',
    name: 'Managing a Project to Minimize Risk and Maximize Quality',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-planning-controlling-the-project-schedule',
    name: 'Planning & Controlling the Project Schedule',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-project-selection-initiation',
    name: 'Project Selection & Initiation',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-scope-schedule-cost-planning',
    name: 'Scope, Schedule, & Cost Planning',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-resource-risk-planning',
    name: 'Resource & Risk Planning',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-defining-a-project-scope-and-team',
    name: 'Defining a Project Scope and Team',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Project Management',
    year: '2024'
  },
  {
    id: 'skillsoft-introduction-to-operations-management',
    name: 'Introduction to Operations Management',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-operations-management-functions-and-strategies',
    name: 'Operations Management Functions and Strategies',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-optimizing-operations-using-demand-forecasting-and-capacity-management',
    name: 'Optimizing Operations Using Demand Forecasting and Capacity Management',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-supply-chain-management-basics',
    name: 'Supply Chain Management Basics',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-supply-chain-foundations-managing-the-process',
    name: 'Supply Chain Foundations: Managing the Process',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-inventory-management-aligning-inventory-with-production-and-demand',
    name: 'Inventory Management: Aligning Inventory with Production and Demand',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-demand-forecasting-in-supply-chain',
    name: 'Demand Forecasting in Supply Chain',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-vendor-management-for-technology-professionals',
    name: 'Vendor Management for Technology Professionals',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Operations & Supply Chain',
    year: '2024'
  },
  {
    id: 'skillsoft-agile-best-practices-for-tech-leaders',
    name: 'Agile Best Practices for Tech Leaders',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-building-and-leading-successful-teams',
    name: 'Building and Leading Successful Teams',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-building-customer-relationships-in-a-virtual-environment',
    name: 'Building Customer Relationships in a Virtual Environment',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-leadership-insights-on-networking-with-your-peers',
    name: 'Leadership Insights on Networking with your Peers',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-synchronize-goals-to-optimize-your-team',
    name: 'Synchronize Goals to Optimize Your Team',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-cultivating-mentor-relationships',
    name: 'Cultivating Mentor Relationships',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-building-a-win-win-relationship-with-your-manager',
    name: 'Building a Win-win Relationship with Your Manager',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-managing-for-operational-excellence',
    name: 'Managing for Operational Excellence',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-implementing-a-process-automation-strategy',
    name: 'Implementing a Process Automation Strategy',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Manufacturing & Automation',
    year: '2024'
  },
  {
    id: 'skillsoft-enabling-business-process-improvement',
    name: 'Enabling Business Process Improvement',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Manufacturing & Automation',
    year: '2024'
  },
  {
    id: 'skillsoft-innovation-with-lean-product-management',
    name: 'Innovation with Lean Product Management',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Manufacturing & Automation',
    year: '2024'
  },
  {
    id: 'skillsoft-problem-solving-choosing-and-implementing-the-right-solution',
    name: 'Problem Solving: Choosing and Implementing the Right Solution',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-problem-solving-defining-and-stating-the-problem',
    name: 'Problem Solving: Defining and Stating the Problem',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-problem-solving-generating-solutions',
    name: 'Problem Solving: Generating Solutions',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-leveraging-the-power-of-analogical-thinking',
    name: 'Leveraging the Power of Analogical Thinking',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-solving-problems-using-systems-thinking-in-the-workplace',
    name: 'Solving Problems Using Systems Thinking in the Workplace',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'skillsoft-design-thinking-for-innovation-defining-opportunities',
    name: 'Design Thinking for Innovation: Defining Opportunities',
    provider: 'Skillsoft',
    kind: 'course',
    topic: 'Leadership & Problem Solving',
    year: '2024'
  },
  {
    id: 'hero-motocorp-prevention-of-sexual-harassment-at-the-workplace',
    name: 'Prevention of Sexual Harassment at the Workplace',
    provider: 'Hero MotoCorp',
    kind: 'course',
    topic: 'Workplace Safety & Compliance',
    year: '2024',
    score: '90%'
  },
  {
    id: 'hero-motocorp-induction-safety-hm1d',
    name: 'Induction Safety HM1D',
    provider: 'Hero MotoCorp',
    kind: 'course',
    topic: 'Workplace Safety & Compliance',
    year: '2024'
  },
  {
    id: 'hero-motocorp-hero-code-of-conduct',
    name: 'Hero Code of Conduct',
    provider: 'Hero MotoCorp',
    kind: 'course',
    topic: 'Workplace Safety & Compliance',
    year: '2023',
    score: '80%'
  },

  // Internship certificates and virtual job simulations
  {
    id: 'bosch-rexroth-internship',
    name: 'Bosch Rexroth Internship',
    provider: 'Bosch Rexroth',
    kind: 'program',
    topic: 'Programs & Experience',
    year: '2023',
    filePath: '/certificates/Internships/Bosch Rexroth Internship Certificate.pdf',
    description: 'Industrial automation and hydraulic systems internship',
    skills: ['Industrial Automation', 'Hydraulic Systems', 'Manufacturing'],
    relevance: 'Hands-on experience with industrial automation systems'
  },
  {
    id: 'techsnap-python',
    name: 'Python Developer Internship Certificate',
    provider: 'TechSnap',
    kind: 'program',
    topic: 'Programs & Experience',
    year: '2021',
    filePath: '/certificates/Internships/TechSnap.pdf',
    description: 'Software development and automation using Python',
    skills: ['Python', 'Automation', 'Scripting'],
    relevance: 'Fundamental coding for AI and automation solutions'
  },
  {
    id: 'goldman-sachs-internship',
    name: 'Goldman Sachs Virtual Experience',
    provider: 'Goldman Sachs',
    kind: 'program',
    topic: 'Programs & Experience',
    year: '2023',
    filePath: '/certificates/Internships/Goldman Sach.pdf',
    description: 'Financial technology and data analysis virtual internship',
    skills: ['Data Analysis', 'Financial Technology', 'Problem Solving'],
    relevance: 'Analytical skills and technology application'
  },
  {
    id: 'bcg-sustainability',
    name: 'Climate & Sustainability Virtual Experience',
    provider: 'BCG (Forage)',
    kind: 'program',
    topic: 'Programs & Experience',
    year: '2022',
    filePath: '/certificates/Extras/BCG Virtual Experience Program Badge.png',
    description: 'Sustainability strategy and carbon footprint analysis simulation',
    skills: ['Sustainability', 'Analysis', 'Strategy'],
    relevance: 'Relevant to green manufacturing and ESG initiatives'
  },

  // Language test
  {
    id: 'ielts-2023',
    name: 'IELTS Academic',
    provider: 'British Council',
    kind: 'language',
    topic: 'Language',
    year: '2023',
    month: 'Nov',
    score: '7.5 overall (CEFR C1)',
    description: 'International English Language Testing System - Academic',
    skills: ['English Proficiency', 'Communication', 'Academic Writing'],
    relevance: 'International communication and academic readiness'
  }
];

export const certificatesOfKind = (kind: CertificateKind) =>
  certificates.filter((cert) => cert.kind === kind);
