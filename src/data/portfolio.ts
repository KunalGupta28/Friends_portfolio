/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit any section below to update your portfolio content without touching UI
 * components.
 * ============================================================================
 */

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  highlightMetric?: string;
  shortDescription: string;
  bullets: string[];
  tags: string[];
  featured?: boolean;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  type: string;
  date: string;
  bullets: string[];
  focusAreas: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  summary: string;
  credentialUrl?: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score?: string;
  note: string;
  status: 'Current' | 'Completed';
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  badge: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    name: 'Avneet Kaur Bhogal',
    initials: 'AB',
    headline: 'MBA Candidate · Finance and Consulting',
    headerRole: 'MBA · Finance & Consulting',
    location: 'Ludhiana, Punjab',
    email: 'avneet76963@gmail.com',
    mobile: '7696307352',
    linkedinUrl: 'https://www.linkedin.com/in/avneet-kaur-bhogal-970a243a4/',
    linkedinDisplay: 'linkedin.com/in/avneet-kaur-bhogal-970a243a4',
    cvDownloadUrl: '/Avneet-Kaur-Bhogal-CV.pdf',
    cvFileName: 'Avneet-Kaur-Bhogal-CV.pdf',
    photo: {
      webp: '/images/avneet-portrait.webp',
      fallback: '/images/avneet-portrait.jpg',
      alt: 'Portrait of Avneet Kaur Bhogal in formal dark navy blazer and white collared shirt',
    },
    heroIntro:
      'An ambitious and growth-oriented MBA Candidate with a keen interest in financial consulting, business strategy and analytical thinking. Passionate about exploring new perspectives, solving business challenges and continuously developing skills to create meaningful impact.',
    summary: {
      paragraphs: [
        'I am an MBA candidate at Lovely Professional University, with a background in Commerce and a keen interest in Financial Consulting and Strategy, focusing on financial analysis, business research, strategic decision-making, and problem-solving. I am passionate about continuous learning, exploring business trends, and developing practical insights into the corporate world.',
        'Through classroom case discussions, collaborative team assignments, and industry-oriented learning programs, I enjoy breaking down ambiguous business problems into clear, actionable perspectives while steadily strengthening my analytical and executive communication skills.',
      ],
      focusPillars: [
        'Financial Consulting & Strategy',
        'Business Research & Case Analysis',
        'Executive & Team Communication',
      ],
    },
    highlights: [
      {
        value: '₹20,000',
        label: 'Brand Campaign Revenue',
        detail: 'Generated through Pouché promotion & business development',
      },
      {
        value: '9 Ratios',
        label: '3-Year Financial Study',
        detail: 'Liquidity, profitability & solvency benchmark at LPU',
      },
      {
        value: 'BNY Spectrum',
        label: 'Competitive Selection',
        detail: '4-day financial services program & concluding interview',
      },
    ],
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  skills: [
    {
      id: 'tools',
      title: 'Tools & Platforms',
      subtitle: 'Technical stack used for financial modeling, reporting, dashboards, and visual presentation.',
      items: ['MS Excel', 'PowerPoint', 'Power BI', 'Tableau', 'Canva'],
    },
    {
      id: 'core',
      title: 'Core Competencies',
      subtitle: 'Interpersonal and execution strengths honed through presentations, group discussions, and projects.',
      items: [
        'Communication',
        'Team Player',
        'Problem-Solving',
        'Adaptability',
        'Time Management',
      ],
    },
    {
      id: 'domains',
      title: 'Applied Domains',
      subtitle: 'Business and analytical themes explored across projects, certifications, and BNY Spectrum.',
      items: [
        'Financial Ratio Analysis',
        'STP & Brand Positioning',
        'KPI Dashboarding',
        'Retail Sales Analytics',
        'AI in Business',
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'pouche-brand-strategy',
      title: 'Brand the Unbranded – Pouché',
      organization: 'LPU',
      date: 'Aug 2026',
      category: 'Brand Strategy & Marketing',
      highlightMetric: '₹20,000 Revenue Generated',
      shortDescription:
        'Built a fashion accessories brand from concept to revenue using STP segmentation, pricing strategy, and promotional execution.',
      bullets: [
        'Developed a fashion accessories brand, defining brand identity, product positioning and marketing strategy.',
        'Conducted STP analysis and identified target customers, pricing strategies and market opportunities.',
        'Generated ₹20,000 in revenue through product promotion and business development activities.',
      ],
      tags: ['Brand Identity', 'STP Analysis', 'Pricing Strategy', 'Business Development'],
      featured: true,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'global-superstore-dashboard',
      title: 'Global Superstore – Retail Sales Dashboard',
      organization: 'LPU',
      date: 'Oct 2026',
      category: 'Business Intelligence',
      highlightMetric: 'Interactive Power BI KPI Suite',
      shortDescription:
        'Designed an interactive Power BI dashboard tracking retail sales, profit margins, customer segments, and regional trends.',
      bullets: [
        'Developed an interactive Power BI dashboard using Global Superstore data to monitor retail sales and business performance.',
        'Created visualizations and KPI charts to analyse sales, profit, customer segments and regional performance.',
        'Identified product-category and geographical sales trends to derive insights for business decision-making.',
      ],
      tags: ['Power BI', 'KPI Charts', 'Sales & Profit Analysis', 'Data Visualization'],
      featured: false,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'financial-ratio-analysis',
      title: 'Financial Ratio Analysis – Ashok Leyland vs. Force Motors',
      organization: 'LPU',
      date: 'Sep 2026',
      category: 'Corporate Finance',
      highlightMetric: '9 Ratios · 3-Year Benchmark',
      shortDescription:
        'Evaluated three-year financial stability, working capital efficiency, and shareholder returns across two automotive manufacturers.',
      bullets: [
        'Conducted comparative financial analysis using nine liquidity, profitability and solvency ratios.',
        'Analysed three-year financial performance, assessing working capital efficiency, profitability and debt management.',
        'Evaluated financial stability and shareholder returns to identify comparative strengths and areas for improvement.',
      ],
      tags: ['Liquidity & Solvency', 'Profitability Ratios', 'Working Capital', '3-Year Benchmark'],
      featured: false,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'operations-management-apm-industries',
      title: 'Operations Management Study – APM Industries',
      organization: 'LPU · OPRM639',
      date: 'Nov 2026',
      category: 'Operations & Process Consulting',
      highlightMetric: '60% Utilisation · 75% Efficiency',
      shortDescription:
        'Evaluated a B2B plastic injection moulding plant in Ludhiana across process flow, facility layout, capacity bottlenecks, and moving-average demand forecasting.',
      bullets: [
        'Mapped an 11-stage injection moulding process with closed-loop in-house scrap recycling, unit economics (₹11 cost / ₹15 price on cycle parts), and a 1,000 sq. ft. two-storey layout.',
        'Assessed weekly cycle-part capacity (10,000 design, 8,000 effective, 6,000 actual), identifying order volume (60% utilisation) and mould change-overs (75% efficiency) as primary bottlenecks.',
        'Demonstrated a 3-month moving-average forecast (MAD ~2,444 pieces; MAPE ~9.6%) and proposed a 3-month roadmap covering mould grouping, floor zoning, Excel order tracking, and a product website.',
      ],
      tags: ['Operations Analysis', 'Capacity & Bottlenecks', 'Facility Layout', 'Demand Forecasting'],
      featured: false,
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'naturals-bridal360-strategy',
      title: 'Naturals Bridal360 – The Monopoly Blueprint',
      organization: 'BSmart Case Competition',
      date: 'MBA Case Study',
      category: 'Strategic Growth Consulting',
      highlightMetric: 'Hybrid Marketplace · 3-City Pilot',
      shortDescription:
        'Proposed a hybrid bridal beauty marketplace combining Naturals’ 1,000+ salon hubs with verified independent artists across a six-stage bridal journey.',
      bullets: [
        'Compared salon-only, open marketplace, and hybrid models; recommended a hybrid structure using Naturals salons for consultations and trials while independent talent expands specialist reach.',
        'Structured a 5-gate artist verification and wedding-day SLA framework alongside franchise revenue-protection rules and a 12% blended commission plus service-attach model.',
        'Modelled an illustrative 3-year rollout (2,000 to 20,000 bookings; ₹7.0 cr to ₹80.0 cr GBV) governed by pilot rating, on-time fulfilment, and CAC payback gates.',
      ],
      tags: ['Growth Strategy', 'Marketplace Design', 'Unit Economics', 'Go-To-Market Roadmap'],
      featured: false,
      githubUrl: null,
      liveUrl: null,
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: 'bny-spectrum-program',
      title: 'BNY Spectrum Program',
      organization: 'Lovely Professional University',
      type: 'Industry Exposure & Professional Development',
      date: 'Sep 2026',
      bullets: [
        "Qualified through a competitive assessment process to participate in BNY's four-day industry-oriented learning program.",
        'Explored key financial services domains, including Private Equity, Global Institutional Accounting, Financial Reporting, REITs and AI in Business through expert-led sessions.',
        'Participated in the concluding assessment and interview, gaining insights into industry expectations, professional competencies and corporate practices.',
      ],
      focusAreas: [
        'Private Equity',
        'Global Institutional Accounting',
        'Financial Reporting',
        'REITs',
        'AI in Business',
      ],
    },
  ] satisfies ExperienceItem[],

  certifications: [
    {
      id: 'data-vis-excel-powerbi',
      title: 'Data Visualisation through Excel and PowerBI',
      issuer: 'LPU',
      date: 'Sep 2026 – Oct 2026',
      summary:
        'Focused on transforming raw business datasets into clear visual reports and management-ready dashboards.',
    },
    {
      id: 'ai-literacy-ey-lpu',
      title: 'AI Literacy and Application',
      issuer: 'EY & LPU',
      date: 'Sep 2026 – Nov 2026',
      summary:
        'Explored practical AI concepts, workplace productivity applications, and responsible decision support in modern enterprises.',
    },
    {
      id: 'corporate-financial-statement-analysis',
      title: 'Corporate Financial Statement Analysis',
      issuer: 'LinkedIn Learning',
      date: 'Nov 12, 2026 · 3h 47m',
      summary:
        'Covered financial statement analysis techniques to evaluate corporate profitability, liquidity, and financial health.',
      credentialUrl: 'https://drive.google.com/file/d/11f_f-PJfkyQI-Ad3RShflaAE_5I0KfLN/view',
    },
    {
      id: 'financial-modeling-foundations',
      title: 'Financial Modeling Foundations',
      issuer: 'LinkedIn Learning',
      date: 'Nov 22, 2026 · 3h 32m',
      summary:
        'Developed structured financial modeling skills for organising business assumptions, forecasts, and valuation logic.',
      credentialUrl: 'https://drive.google.com/file/d/13cHlU8Aun6NS2-6xEyMzGZXXkqYFhikc/view',
    },
    {
      id: 'fpa-foundations',
      title: 'Financial Planning and Analysis (FP&A) Foundations',
      issuer: 'LinkedIn Learning',
      date: 'Nov 24, 2026 · 3h',
      summary:
        'Focused on core FP&A workflows across financial planning, financial analysis, and budget management.',
      credentialUrl: 'https://drive.google.com/file/d/1k9jP6IyFeyRtu8CkLwAeqwdnWhUCm4MK/view',
    },
  ] satisfies CertificationItem[],

  education: [
    {
      id: 'mba-lpu',
      degree: 'Master of Business Administration',
      institution: 'Lovely Professional University, Phagwara',
      period: 'August 2026 – Present',
      note: 'Building graduate-level foundations in financial consulting, corporate strategy, business research, and team-based case problem-solving.',
      status: 'Current',
    },
    {
      id: 'bcom-kcw',
      degree: 'Bachelor of Commerce',
      institution: 'Khalsa College For Women, Ludhiana',
      period: 'July 2023 – June 2026',
      score: '80%',
      note: 'Developed strong grounding in accounting, corporate finance, taxation, and commercial law while actively participating in academic competitions.',
      status: 'Completed',
    },
    {
      id: 'senior-secondary-sdps',
      degree: 'Senior Secondary',
      institution: 'Spring Dale Public School, Ludhiana',
      period: 'April 2022 – March 2023',
      score: '93%',
      note: 'Completed senior secondary studies with distinction and strong academic consistency across commerce and communication subjects.',
      status: 'Completed',
    },
  ] satisfies EducationItem[],

  achievements: [
    {
      id: 'intra-college-gd',
      title: 'Intra-College Group Discussion Winner',
      context: 'College Competition',
      badge: '1st Place',
      description:
        'Won the intra-college Group Discussion competition by presenting structured viewpoints, active listening, and persuasive reasoning in a collaborative panel setting.',
    },
    {
      id: 'khalsa-2nd-sem-rank',
      title: '3rd Highest Academic Score in 2nd Semester',
      context: 'Khalsa College For Women, Ludhiana',
      badge: 'Top 3 Merit',
      description:
        'Secured the 3rd highest score in the 2nd semester during the Bachelor of Commerce program through consistent academic discipline.',
    },
    {
      id: 'english-top-scorer',
      title: 'School Top Scorer Award in English',
      context: 'School Academic Recognition',
      badge: 'Top Scorer',
      description:
        'Recognized in school for achieving the highest score in English, laying an early foundation for clear written and executive communication.',
    },
  ] satisfies AchievementItem[],
};
