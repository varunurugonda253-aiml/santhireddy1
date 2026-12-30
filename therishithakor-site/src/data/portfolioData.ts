export interface RoleCard {
  index: string;
  label: string;
}

export interface ProjectEntry {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  footnote: string;
  accentHex: string;
  mockupKind:
    | 'python-logic'
    | 'html-css-study'
    | 'hackathon-sprint'
    | 'problem-steps'
    | 'data-stats-study'
    | 'mobile-app-vision';
}

export interface ClotheslineCampaign {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  bandBg: string;
  bandText: string;
  prints: {
    id: string;
    title: string;
    subtitle: string;
    bg: string;
    fg: string;
    accent: string;
    badge?: string;
    slides?: number;
  }[];
}

export interface PhotoTile {
  id: string;
  title: string;
  category: string;
  camera: string;
  aspect: 'landscape' | 'portrait' | 'square';
  col: number;
  row: number;
  w: number;
  h: number;
  palette: [string, string, string];
  motif:
    | 'badminton'
    | 'concert-acoustic'
    | 'botanical-bottle'
    | 'leaves-macro'
    | 'stage-pyro'
    | 'football-night'
    | 'duo-stage'
    | 'soccer-day'
    | 'architecture';
}

export interface DoorConfig {
  id: number;
  slug: string;
  plateTitle: string;
  navLabel: string;
  hoverTitle: string;
  hoverEyebrow: string;
  hoverPoints: string[];
  pageTitle: string;
  pageIntro: string;
  color: string;
  colorDark: string;
  glowRgb: string;
  spillRgb: string;
  projects?: ProjectEntry[];
  clotheslines?: ClotheslineCampaign[];
  photos?: PhotoTile[];
}

export interface StoryChapter {
  index: string;
  year: number;
  dateRange: string;
  title: string;
  org: string;
  bullets: string[];
  isNow?: boolean;
  lightGlow: [string, string];
  darkGlow: [string, string];
}

export const OWNER_PROFILE = {
  fullName: 'Madi Reddy Sannith Reddy',
  shortName: 'Sannith',
  title: 'Engineering Student',
  email: 'sannithreddy.madireddy@gmail.com',
  phone: '+91-7330634730',
  phoneHref: 'tel:+917330634730',
  location: 'Karimnagar, Telangana',
  university: 'SR University, Warangal',
  degreeDuration: '2025–2029',
  about:
    'Computer Science undergraduate at SR University, Warangal, with a strong interest in coding, innovation, and technology-driven solutions. I aim to contribute to impactful projects by combining analytical thinking with hands-on development skills. Motivated to continually learn, experiment, and grow through internships and hackathons.',
};

export const ROLES: RoleCard[] = [
  { index: '01 / 05', label: 'Engineering Student' },
  { index: '02 / 05', label: 'Python Developer' },
  { index: '03 / 05', label: 'Full Stack Dev' },
  { index: '04 / 05', label: 'Problem Solving' },
  { index: '05 / 05', label: 'Team Management' },
];

export const RESUME_SKILLS = [
  'Python Developer',
  'Full Stack Developer',
  'Problem Solving',
  'Communication Skills',
  'Team Management',
];

export const RESUME_LANGUAGES = ['English', 'Hindi', 'Telugu'];

export const STRENGTHS_AND_INTERESTS = [
  'Enjoys learning new things related to problem-solving and coding.',
  'Confident, disciplined and eager to learn new technology.',
  'Deeply interested in data and statistics.',
  'Passionate about developing web and mobile applications that simplify human life.',
];

export const DOORS: DoorConfig[] = [
  {
    id: 0,
    slug: 'python-developer',
    plateTitle: 'Python\nDeveloper',
    navLabel: 'Python Developer',
    hoverTitle: 'Python Developer',
    hoverEyebrow: 'Foundational programming & logical exploration (2025)',
    hoverPoints: [
      'Learning basics of Python programming',
      'Exploring logical problem-solving',
      'Deep interest in data & statistics',
      'Analytical thinking & code practice',
      'Academic coding coursework (2025)',
    ],
    pageTitle: 'Python Developer',
    pageIntro:
      'Building a strong programming foundation at SR University: learning the basics of Python, logical problem-solving, and exploring an interest in data and statistics.',
    color: '#22304a',
    colorDark: '#1c2840',
    glowRgb: '140, 178, 255',
    spillRgb: '170, 200, 255',
    projects: [
      {
        id: 'python-basics',
        eyebrow: '2025 · ACADEMIC FOCUS',
        title: 'Python Programming & Logic',
        subtitle: 'Foundational coding exercises',
        description:
          'Learning the basics of Python programming and exploring logical problem-solving through structured exercises, loops, functions, and clean algorithmic thinking.',
        tags: ['Python', 'Problem Solving', 'Logic Building'],
        footnote: '2025 Academic Coursework · SR University',
        accentHex: '#3B82F6',
        mockupKind: 'python-logic',
      },
      {
        id: 'data-statistics',
        eyebrow: 'INTEREST AREA',
        title: 'Data & Statistics Exploration',
        subtitle: 'Analytical curiosity',
        description:
          'Deeply interested in data and statistics—combining analytical thinking with hands-on Python scripting to interpret patterns and reason clearly through numbers.',
        tags: ['Data & Statistics', 'Analytical Thinking', 'Python'],
        footnote: 'Academic & Self-Directed Learning',
        accentHex: '#0EA5E9',
        mockupKind: 'data-stats-study',
      },
    ],
  },
  {
    id: 1,
    slug: 'full-stack-developer',
    plateTitle: 'Full Stack\nDeveloper',
    navLabel: 'Full Stack Developer',
    hoverTitle: 'Full Stack Developer',
    hoverEyebrow: 'Web & mobile applications that simplify human life',
    hoverPoints: [
      'Understanding HTML & CSS basics',
      'Simple webpage design structure',
      'Web application development passion',
      'Mobile application design interest',
      'Technology-driven solutions',
    ],
    pageTitle: 'Full Stack Developer',
    pageIntro:
      'Passionate about developing web and mobile applications that simplify human life—starting with understanding HTML and CSS for clean, structured webpage design.',
    color: '#4a3540',
    colorDark: '#3f2d37',
    glowRgb: '232, 168, 200',
    spillRgb: '240, 180, 210',
    projects: [
      {
        id: 'html-css-web',
        eyebrow: '2025 · ACADEMIC PROJECT',
        title: 'HTML & CSS Webpage Design',
        subtitle: 'Simple webpage layout study',
        description:
          'Understanding HTML and CSS for simple webpage design—focusing on clean semantic tags, structured typography, and responsive page layouts.',
        tags: ['HTML', 'CSS', 'Web Design'],
        footnote: '2025 Academic Exploration · SR University',
        accentHex: '#A855F7',
        mockupKind: 'html-css-study',
      },
      {
        id: 'mobile-web-vision',
        eyebrow: 'CORE INTEREST',
        title: 'Everyday Utility Concepts',
        subtitle: 'Web & mobile applications',
        description:
          'Passionate about developing web and mobile applications that simplify human life by turning practical everyday problems into intuitive digital tools.',
        tags: ['Web Apps', 'Mobile Concepts', 'Hands-On Dev'],
        footnote: 'Ongoing Undergraduate Goal (2025–2029)',
        accentHex: '#EC4899',
        mockupKind: 'mobile-app-vision',
      },
    ],
  },
  {
    id: 2,
    slug: 'problem-solving',
    plateTitle: 'Problem\nSolving',
    navLabel: 'Problem Solving',
    hoverTitle: 'Problem Solving',
    hoverEyebrow: 'Analytical mindset & hackathon learning (2025)',
    hoverPoints: [
      'Participated in an internal hackathon',
      'Exploring logical problem-solving',
      'Combining analysis with hands-on code',
      'Enjoys learning new technologies',
      'Growth through internships & hackathons',
    ],
    pageTitle: 'Problem Solving',
    pageIntro:
      'Motivated to continually learn, experiment, and grow through internships and hackathons—breaking real problems down through analytical thinking and code.',
    color: '#7a8670',
    colorDark: '#66705d',
    glowRgb: '180, 218, 152',
    spillRgb: '198, 232, 170',
    projects: [
      {
        id: 'internal-hackathon',
        eyebrow: '2025 · HACKATHON',
        title: 'Internal Hackathon Participation',
        subtitle: 'Rapid teamwork & building',
        description:
          'Participated in an internal hackathon in 2025, collaborating to brainstorm, prototype, and apply analytical problem-solving under time constraints.',
        tags: ['Hackathon 2025', 'Problem Solving', 'Innovation'],
        footnote: 'SR University · 2025 Activity',
        accentHex: '#10B981',
        mockupKind: 'hackathon-sprint',
      },
      {
        id: 'analytical-mindset',
        eyebrow: 'STRENGTH',
        title: 'Structured Analytical Approach',
        subtitle: 'Continuous learning & discipline',
        description:
          'Enjoys learning new things related to problem-solving and coding while staying confident, disciplined, and eager to adopt new technologies.',
        tags: ['Analytical Thinking', 'Discipline', 'Continuous Learning'],
        footnote: 'Core Personal Strength',
        accentHex: '#84CC16',
        mockupKind: 'problem-steps',
      },
    ],
  },
  {
    id: 3,
    slug: 'communication-skills',
    plateTitle: 'Communication\nSkills',
    navLabel: 'Communication Skills',
    hoverTitle: 'Communication Skills',
    hoverEyebrow: 'Languages, clarity & collaborative mindset',
    hoverPoints: [
      'English · Hindi · Telugu',
      'Clear articulation in teams',
      'Confident presentation in hackathons',
      'Active listening & coordination',
      'Connecting ideas with people',
    ],
    pageTitle: 'Communication Skills',
    pageIntro:
      'Comfortable communicating across English, Hindi, and Telugu to collaborate effectively across classrooms, hackathons, and multidisciplinary teams.',
    color: '#a4552c',
    colorDark: '#8c4826',
    glowRgb: '255, 196, 128',
    spillRgb: '255, 196, 128',
    clotheslines: [
      {
        number: '01',
        eyebrow: 'SPOKEN & WRITTEN LANGUAGES',
        title: 'Languages',
        description:
          'Proficient communication across three languages, supporting clear collaboration in academic, technical, and local contexts.',
        tags: ['English', 'Hindi', 'Telugu'],
        bandBg: '#3A3634',
        bandText: '#F0ECE9',
        prints: [
          {
            id: 'lang-en',
            title: 'English',
            subtitle: 'Technical documentation, academic coursework & team collaboration.',
            bg: '#22304A',
            fg: '#F7F3EE',
            accent: '#93C5FD',
            badge: 'Language',
          },
          {
            id: 'lang-hi',
            title: 'Hindi',
            subtitle: 'Interpersonal & cross-regional project communication.',
            bg: '#4A3540',
            fg: '#F5EEE6',
            accent: '#F9A8D4',
            badge: 'Language',
          },
          {
            id: 'lang-te',
            title: 'Telugu',
            subtitle: 'Native regional fluency across Karimnagar & Warangal.',
            bg: '#7A8670',
            fg: '#141812',
            accent: '#E2E8F0',
            badge: 'Language',
          },
        ],
      },
      {
        number: '02',
        eyebrow: 'PERSONAL STRENGTHS',
        title: 'Strengths & Interests',
        description:
          'Key mindset traits and technical interests guiding undergraduate growth at SR University.',
        tags: ['Disciplined', 'Eager to Learn', 'Data & Statistics'],
        bandBg: '#1F242D',
        bandText: '#EBF2F7',
        prints: [
          {
            id: 'str-1',
            title: 'Coding & Problem Solving',
            subtitle: 'Enjoys learning new concepts related to logical problem-solving and code.',
            bg: '#16202C',
            fg: '#E2F1FA',
            accent: '#7EC8E3',
            badge: 'Strength',
          },
          {
            id: 'str-2',
            title: 'Confident & Disciplined',
            subtitle: 'Consistent work ethic and eagerness to learn emerging technologies.',
            bg: '#EFE9E1',
            fg: '#1A1818',
            accent: '#A4552C',
            badge: 'Strength',
          },
          {
            id: 'str-3',
            title: 'Data & Statistics',
            subtitle: 'Deeply interested in data, statistics, and human-centric applications.',
            bg: '#29221F',
            fg: '#F7E7CE',
            accent: '#D6B26E',
            badge: 'Interest',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    slug: 'team-management',
    plateTitle: 'Team\nManagement',
    navLabel: 'Team Management',
    hoverTitle: 'Team Management',
    hoverEyebrow: 'Discipline, initiative & shared goals',
    hoverPoints: [
      'Hackathon coordination & focus',
      'Confident, disciplined workflow',
      'Shared ownership across tasks',
      'Supportive peer collaboration',
      'Committed to impactful teamwork',
    ],
    pageTitle: 'Team Management',
    pageIntro:
      'Combining discipline, clear communication across English, Hindi, and Telugu, and practical problem-solving to keep team projects moving forward.',
    color: '#1e1d1c',
    colorDark: '#121110',
    glowRgb: '214, 178, 110',
    spillRgb: '214, 178, 110',
    photos: [
      {
        id: 'tm1',
        title: 'SR University B.Tech CSE',
        category: 'Education · 2025–2029',
        camera: 'Warangal, Telangana',
        aspect: 'landscape',
        col: 0,
        row: 0,
        w: 360,
        h: 320,
        palette: ['#1E3A5F', '#3B82F6', '#E2E8F0'],
        motif: 'architecture',
      },
      {
        id: 'tm2',
        title: 'Internal Hackathon (2025)',
        category: 'Academic Activity',
        camera: 'Rapid Collaboration',
        aspect: 'landscape',
        col: 1,
        row: 0,
        w: 400,
        h: 320,
        palette: ['#18100C', '#D97706', '#FDE68A'],
        motif: 'concert-acoustic',
      },
      {
        id: 'tm3',
        title: 'Python & Problem Solving',
        category: 'Technical Core',
        camera: 'Logical Programming',
        aspect: 'landscape',
        col: 2,
        row: 0,
        w: 380,
        h: 320,
        palette: ['#07190F', '#22C55E', '#BEF264'],
        motif: 'botanical-bottle',
      },
      {
        id: 'tm4',
        title: 'Full Stack & HTML/CSS',
        category: 'Development Focus',
        camera: 'Web & Mobile Apps',
        aspect: 'square',
        col: 3,
        row: 0,
        w: 360,
        h: 320,
        palette: ['#0F172A', '#6366F1', '#C7D2FE'],
        motif: 'duo-stage',
      },
      {
        id: 'tm5',
        title: 'English · Hindi · Telugu',
        category: 'Languages',
        camera: 'Clear Communication',
        aspect: 'landscape',
        col: 0,
        row: 1,
        w: 360,
        h: 310,
        palette: ['#3B190C', '#EA580C', '#FED7AA'],
        motif: 'stage-pyro',
      },
      {
        id: 'tm6',
        title: 'Data & Statistics',
        category: 'Interest',
        camera: 'Analytical Thinking',
        aspect: 'landscape',
        col: 1,
        row: 1,
        w: 400,
        h: 310,
        palette: ['#0B1F16', '#166534', '#38BDF8'],
        motif: 'football-night',
      },
      {
        id: 'tm7',
        title: 'Acumen Junior College',
        category: 'Intermediate Board',
        camera: 'Education Milestone',
        aspect: 'landscape',
        col: 2,
        row: 1,
        w: 380,
        h: 310,
        palette: ['#292524', '#A88B68', '#FEF3C7'],
        motif: 'soccer-day',
      },
      {
        id: 'tm8',
        title: 'ORBIT e-Techno School',
        category: '10th Schooling',
        camera: 'Education Milestone',
        aspect: 'landscape',
        col: 3,
        row: 1,
        w: 360,
        h: 310,
        palette: ['#090D16', '#2563EB', '#93C5FD'],
        motif: 'badminton',
      },
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    year: 2025,
    dateRange: '2025 — 2029',
    title: 'Bachelor of Computer Science & Engineering',
    org: 'SR University, Warangal',
    bullets: [
      'Computer Science undergraduate with a strong interest in coding, innovation, and technology-driven solutions.',
      'Aiming to contribute to impactful projects by combining analytical thinking with hands-on development skills.',
      'Motivated to continually learn, experiment, and grow through internships and hackathons.',
    ],
    isNow: true,
    lightGlow: ['226,122,58', '92,132,202'],
    darkGlow: ['164,85,44', '60,82,120'],
  },
  {
    index: '02',
    year: 2025,
    dateRange: 'YEAR · 2025',
    title: 'Academic Projects & Activities',
    org: 'SR University · First-Year Explorations',
    bullets: [
      'Learning the basics of Python programming and exploring logical problem-solving.',
      'Understanding HTML and CSS for simple webpage design.',
      'Participated in an internal hackathon.',
    ],
    lightGlow: ['132,174,104', '92,132,202'],
    darkGlow: ['122,134,112', '60,82,120'],
  },
  {
    index: '03',
    year: 2025,
    dateRange: 'EDUCATION',
    title: 'Intermediate Board',
    org: 'Acumen Junior College',
    bullets: [
      'Completed higher secondary intermediate board studies prior to commencing B.Tech in Computer Science & Engineering.',
      'Built strong analytical reasoning, problem-solving discipline, and mathematical curiosity.',
    ],
    lightGlow: ['178,106,148', '226,122,58'],
    darkGlow: ['74,53,64', '164,85,44'],
  },
  {
    index: '04',
    year: 2025,
    dateRange: 'SCHOOLING',
    title: '10th Schooling',
    org: 'ORBIT e-Techno School',
    bullets: [
      'Completed 10th schooling foundation with strong interest in science, logic, and computer technology.',
    ],
    lightGlow: ['226,178,70', '178,142,132'],
    darkGlow: ['214,178,110', '107,92,92'],
  },
  {
    index: '05',
    year: 2025,
    dateRange: 'PROFILE · KARIMNAGAR, TELANGANA',
    title: 'Strengths, Interests & Languages',
    org: 'Languages: English · Hindi · Telugu',
    bullets: [
      'Enjoys learning new things related to problem-solving and coding; confident, disciplined and eager to learn new technology.',
      'Deeply interested in data and statistics, and passionate about developing web and mobile applications that simplify human life.',
    ],
    lightGlow: ['226,122,58', '206,138,150'],
    darkGlow: ['164,85,44', '196,176,176'],
  },
];

export const CONTACT_TOPICS = [
  { value: 'Internship opportunity', label: 'Internship opportunity' },
  { value: 'Hackathon or student project', label: 'Hackathon or student project' },
  { value: 'Python / Full Stack collaboration', label: 'Python or Full Stack collaboration' },
  { value: 'Web or mobile app idea', label: 'Web or mobile app idea' },
  { value: 'General question or connect', label: 'General question or connect' },
];

export const CONTACT_AVAILABILITY = [
  { value: 'Immediate / This semester', label: 'Immediate / This semester' },
  { value: 'Upcoming break / Next month', label: 'Upcoming break / Next month' },
  { value: 'Hackathon weekend', label: 'Upcoming hackathon' },
  { value: 'Flexible', label: 'Flexible schedule' },
];

export const CONTACT_ORG_TYPES = [
  { value: 'Tech company / Recruiter', label: 'Tech company / Internship recruiter' },
  { value: 'Startup / Product team', label: 'Startup / Product team' },
  { value: 'University peer / Hackathon team', label: 'University peer / Hackathon team' },
  { value: 'Mentor / Community', label: 'Mentor / Developer community' },
];
