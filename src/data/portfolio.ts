export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Chapati Lahari',
  displayName: 'Lahari',
  firstName: 'LAHARI',
  seriesTag: 'AI / ML PORTFOLIO',
  originalLabel: 'A LAHARI ORIGINAL',
  role: 'Aspiring AI/ML Engineer',
  tagline: ['Aspiring AI/ML Engineer', 'CSE AI & ML Student', 'Generative AI Enthusiast'],
  intro:
    'Motivated AI and Machine Learning engineering student building Generative AI, NLP, and machine learning applications with Python. Experienced with voice assistants, LLM-powered interview assistants, and RAG applications.',
  email: 'lahari3927@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/lahari-chapati-97b687302',
    github: 'https://github.com/lahari3927-cmyk',
  },
  resumePdf: '/assets/Lahari_Chapati_Resume_Updated.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Profile photograph of Lahari',
  },
  interests: ['Generative AI', 'NLP', 'LLM applications', 'Machine Learning'],
};

export const education = [
  {
    school: 'Prathyusha Engineering College',
    place: 'Tiruvallur',
    degree: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    period: '2023 – 2027',
    score: '8.1 CGPA',
  },
  {
    school: 'Sri Chaitanya',
    place: 'Tirupati, Andhra Pradesh',
    degree: 'Senior Secondary (12th-MPC)',
    period: '2021 – 2023',
    score: '90%',
  },
];

export const experience = [
  {
    company: 'SADRE Solutions Pvt. Ltd. (ProjeXus EPBL Internship)',
    role: 'Technical Intern',
    place: 'Virtual live internship',
    period: 'June 2026 – September 2026',
    points: [
      'Completed the 60-day ProjeXus Experiential Project-Based Learning (EPBL) industry-based virtual live internship under structured industry mentorship.',
      'Worked on the Voice-Based Intelligent Learning Assistant project in partnership with Innovation Nest.',
      'Received a Performance: Excellent evaluation (Certificate ID: PROJEXUS-2026-0120).',
    ],
  },
  {
    company: 'Top Grade',
    role: 'AI Intern',
    place: '',
    period: 'April 2026 – June 2026',
    points: [
      'Developed a Python-powered voice assistant for natural, voice-based interaction.',
      'Implemented speech recognition, NLP, and text-to-speech functionality for real-time query handling.',
      'Optimized query-processing logic, improving response efficiency by 20%.',
      'Collaborated with the engineering team to test, debug, and refine assistant performance across use cases.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  problem: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  demo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'voice-assistant',
    title: 'AI-Based Voice Assistant',
    year: 'Featured project',
    genre: 'AI • NLP • Voice',
    problem: 'Enable natural voice interaction through speech recognition, query processing, and spoken responses.',
    logline:
      'A Python voice assistant that processes voice queries with speech recognition and NLP, then responds through text-to-speech.',
    stack: ['Python', 'Speech Recognition', 'NLP', 'Text-to-Speech'],
    build: [
      'Developed a Python-based voice assistant capable of processing voice queries using speech recognition and NLP, and generating responses through text-to-speech.',
      'Implemented an end-to-end speech-to-text, query-processing, response-generation, and text-to-speech pipeline.',
      'Optimized query-processing logic to improve response efficiency by 20%.',
    ],
    features: [
      'Voice-query processing',
      'Speech recognition',
      'NLP-based query processing',
      'Text-to-speech responses',
      'Real-time query handling',
    ],
    metrics: [{ value: '20%', label: 'improved response efficiency' }],
    github: 'https://github.com/lahari3927-cmyk/ai-based-voice-assistant-using-python',
    palette: { from: '#24060b', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'flow',
  },
  {
    id: 'interview-assistant',
    title: 'AI Interview Preparation Assistant',
    year: 'Featured project',
    genre: 'Generative AI • LLMs',
    problem: 'Support interview preparation with role-specific questions and contextual feedback on candidate responses.',
    logline:
      'A Generative AI interview assistant that creates technical and HR questions for selected roles and provides personalized feedback.',
    stack: ['Generative AI', 'LLMs', 'Prompt Engineering'],
    build: [
      'Developed an LLM-powered assistant that generates technical and HR interview questions based on user-selected roles.',
      'Applied prompt engineering to generate personalized interview feedback and context-aware responses.',
      'Designed conversational workflows for question generation, candidate response evaluation, and feedback generation.',
    ],
    features: [
      'Role-based technical and HR questions',
      'Conversational interview-preparation workflow',
      'Candidate response evaluation',
      'Personalized feedback',
      'Context-aware responses',
    ],
    metrics: [],
    github: 'https://github.com/lahari3927-cmyk/AI-Interview-Preparation-Assistant',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'end-to-end-projects',
    title: 'End-to-End AI/ML Projects',
    org: 'Self-directed projects',
    detail: 'Built and deployed multiple AI/ML projects, including a RAG-style chatbot and a voice assistant.',
    laurel: 'Project work',
  },
  {
    id: 'college-hackathons',
    title: 'AI/ML Hackathons',
    org: 'College-level participation',
    detail: 'Collaborated in teams to design and demonstrate working prototypes.',
    laurel: 'Team collaboration',
  },
  {
    id: 'continued-learning',
    title: 'Continued Learning',
    org: 'Workshops and guided courses',
    detail: 'Attended workshops and completed guided courses on Generative AI, prompt engineering, and LLM applications.',
    laurel: 'Ongoing learning',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'AWS', name: 'Foundations of Prompt Engineering' },
  { issuer: 'Infosys Springboard', name: 'AI and Data Science' },
  { issuer: 'Simplilearn', name: 'UI/UX Design Using ChatGPT' },
  { issuer: 'Anthropic', name: 'AI Fluency: Framework and Foundations' },
  { issuer: 'NASSCOM', name: 'Generative AI' },
  { issuer: 'NIELIT', name: 'AI & ML Using Python' },
  { issuer: 'Deloitte', name: 'Data Analytics and Job Simulation' },
  { issuer: 'Cisco', name: 'Python Essentials 1 & 2' },
  { issuer: 'IBM', name: 'Artificial Intelligence Fundamentals' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages listed on the resume',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'SQL', mono: 'SQL' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Methods and application areas',
    skills: [
      { name: 'Artificial Intelligence', mono: 'AI' },
      { name: 'Machine Learning Fundamentals', mono: 'ML' },
      { name: 'Generative AI', mono: 'Gen' },
      { name: 'NLP', mono: 'NLP' },
      { name: 'LLM Applications', mono: 'LLM' },
      { name: 'RAG Applications', mono: 'RAG' },
      { name: 'Prompt Engineering', mono: 'Pr' },
      { name: 'Semantic Search', mono: 'SS' },
      { name: 'Model Evaluation', mono: 'ME' },
      { name: 'Feature Engineering', mono: 'FE' },
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries',
    subtitle: 'Data and machine learning',
    skills: [
      { name: 'NumPy', mono: 'Np' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Matplotlib', mono: 'Mp' },
      { name: 'LangChain', mono: 'Lc' },
      { name: 'FAISS', mono: 'Fa' },
      { name: 'Hugging Face', mono: 'Hf' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Analysis',
    subtitle: 'Core analytical skills',
    skills: [
      { name: 'Data Preprocessing', mono: 'DP' },
      { name: 'Data Analysis', mono: 'DA' },
      { name: 'Basic Statistics', mono: 'St' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Development and collaboration',
    skills: [
      { name: 'Jupyter Notebook', mono: 'Jn' },
      { name: 'Google Colab', mono: 'Gc' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'GitHub', mono: 'Gh' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'No web stack listed in the provided resume',
    skills: [],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['AI-Based Voice Assistant', 'Cisco Python Essentials 1 & 2'],
  'Generative AI': ['AI Interview Preparation Assistant', 'NASSCOM Generative AI'],
  NLP: ['AI-Based Voice Assistant', 'Professional summary'],
  'LLM Applications': ['AI Interview Preparation Assistant'],
  'RAG Applications': ['Professional summary', 'RAG-style chatbot'],
  'Prompt Engineering': ['AI Interview Preparation Assistant', 'AWS Foundations of Prompt Engineering'],
  'Semantic Search': ['Professional summary'],
  NumPy: ['Technical skills'],
  Pandas: ['Technical skills'],
  'Scikit-learn': ['Technical skills'],
  Matplotlib: ['Technical skills'],
  LangChain: ['Professional summary'],
  FAISS: ['Professional summary'],
  'Hugging Face': ['Professional summary'],
  'Data Preprocessing': ['Core skills'],
  'Data Analysis': ['Core skills', 'Deloitte Data Analytics and Job Simulation'],
  'Basic Statistics': ['Core skills'],
  'Jupyter Notebook': ['Tools'],
  'Google Colab': ['Tools'],
  'VS Code': ['Tools'],
  GitHub: ['Tools'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Education',
    period: '2021 – 2027',
    synopsis: 'Academic studies in MPC and Computer Science and Engineering (Artificial Intelligence and Machine Learning).',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Senior Secondary',
        description: 'Senior Secondary (12th-MPC) at Sri Chaitanya, Tirupati, Andhra Pradesh — 90%.',
        tags: ['MPC', '90%'],
        runtime: '2021 – 2023',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'AI & ML Engineering',
        description: 'B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning) at Prathyusha Engineering College, Tiruvallur — 8.1 CGPA.',
        tags: ['B.E.', 'AI & ML', '8.1 CGPA'],
        runtime: '2023 – 2027',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Industry Experience',
    period: '2026',
    synopsis: 'AI internship experience and an industry-mentored experiential project-based learning internship.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'AI Intern',
        description: 'Built a Python voice assistant with speech recognition, NLP, and text-to-speech at Top Grade; optimized query processing for a reported 20% response-efficiency improvement.',
        tags: ['Python', 'Speech Recognition', 'NLP'],
        runtime: 'April 2026 – June 2026',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'Technical Intern',
        description: 'Completed the ProjeXus EPBL virtual live internship at SADRE Solutions Pvt. Ltd., working on the Voice-Based Intelligent Learning Assistant with Innovation Nest.',
        tags: ['EPBL', 'Industry mentorship', 'Excellent performance'],
        runtime: 'June 2026 – September 2026',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'AI project', title: 'Voice Assistant', detail: 'Python • Speech recognition • NLP • Text-to-speech', palette: crimson },
  { label: 'Generative AI', title: 'Interview Assistant', detail: 'Role-based questions • Context-aware feedback', palette: ocean },
  { label: 'Internship', title: 'Top Grade', detail: 'AI Intern • April – June 2026', palette: amber },
  { label: 'EPBL Internship', title: 'ProjeXus', detail: 'Performance: Excellent', palette: violet },
  { label: 'Education', title: 'B.E. AI & ML', detail: 'Prathyusha Engineering College • Expected 2027', palette: jade },
  { label: 'Learning', title: 'Generative AI', detail: 'Workshops, courses, and self-directed projects', palette: crimson },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.E. · AI & ML',
    lines: ['Prathyusha Engineering College, Tiruvallur', '2023 – 2027 · 8.1 CGPA'],
  },
  {
    kicker: 'Skills',
    title: 'AI, data, and Python',
    lines: ['Generative AI · NLP · Machine Learning fundamentals', 'NumPy · Pandas · Scikit-learn · Matplotlib'],
    chips: ['Python', 'SQL', 'LangChain', 'FAISS', 'Hugging Face'],
  },
  {
    kicker: 'Experience',
    title: 'Learning through practice',
    lines: ['AI Intern · Top Grade · April – June 2026', 'Technical Intern · SADRE Solutions · June – September 2026'],
  },
  {
    kicker: 'Projects',
    title: 'Two featured projects',
    lines: ['AI-Based Voice Assistant', 'AI Interview Preparation Assistant'],
  },
  {
    kicker: 'Certified',
    title: 'Nine certifications',
    lines: ['AWS · Infosys Springboard · Simplilearn · Anthropic · NASSCOM', 'NIELIT · Deloitte · Cisco · IBM'],
  },
];

export type ProfileId = 'lahari' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'lahari',
    name: 'Lahari',
    blurb: 'About, education, experience, and projects',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience, and skills first',
    color: '#4cc9ff',
    order: ['story', 'journey', 'skills', 'originals', 'about', 'moments', 'picks'],
  },
  {
    id: 'developer',
    name: 'Technical',
    blurb: 'Projects and technical skills first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'about', 'moments', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Highlights',
    blurb: 'Projects, learning, and activities first',
    color: '#ffb547',
    order: ['picks', 'originals', 'moments', 'about', 'skills', 'journey', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Lahari', meta: 'Summary • Interests', palette: violet },
  journey: { nav: 'Education & Experience', card: 'My Journey', meta: 'Education • Internships', palette: amber },
  originals: { nav: 'Projects', card: 'Featured Projects', meta: `${projects.length} projects`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Career Highlights', meta: 'Projects • Learning • Internships', palette: jade },
  skills: { nav: 'Skills', card: 'Technical Skills', meta: `${skillCategories.length} categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'Activities & Certifications', meta: `${achievements.length} activities • ${certifications.length} certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'Resume', meta: 'View and download', palette: violet },
};
