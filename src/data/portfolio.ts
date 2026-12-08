export type ProjectCategory = 'AI & Vision' | 'Systems & Data' | 'Research';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: ProjectCategory;
  featured?: boolean;
  academic?: boolean;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  codeUrl?: string;
  demoUrl?: string;
  certificateUrl?: string;
}

export interface ResearchHighlight {
  id: string;
  institution: string;
  program: string;
  role: string;
  advisor: string;
  location: string;
  period: string;
  title: string;
  summary: string;
  bullets: string[];
  specs: { label: string; value: string }[];
  tags: string[];
  certificateUrl: string;
}

export interface BitratePreset {
  kbps: number;
  label: string;
  codecNote: string;
  motionSuccess: number;
  colorRppgScore: number;
  augmentedPyTorchGain: string;
  baselinePyTorchScore: number;
  augmentedPyTorchScore: number;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Industry' | 'Research';
  highlightMetric?: string;
  summary: string;
  bullets: string[];
  tags: string[];
  certificateUrl?: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string;
  detail?: string;
  status: 'Current' | 'Completed';
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  skills: string[];
}

export interface LifestyleItem {
  id: string;
  title: string;
  tag: string;
  location: string;
  caption: string;
  image: string;
}

export interface KeynoteChapter {
  id: string;
  index: string;
  label: string;
  startFrame: number;
  seekFrame: number;
  endFrame: number;
}

export const profile = {
  name: 'Zihan Xu',
  chineseName: '徐梓汉',
  preferredName: 'Patrick',
  monogram: 'ZX',
  headline: 'AI, Computer Vision & Software Engineer',
  location: 'Melbourne, Australia',
  timezone: 'Australia/Melbourne',
  email: 'zxu17667@student.unimelb.edu.au',
  github: 'https://github.com/patrickxuzihan',
  githubHandle: 'github.com/patrickxuzihan',
  linkedin: 'https://linkedin.com/in/zihan-xu',
  linkedinHandle: 'linkedin.com/in/zihan-xu',
  website: 'https://patrickxuzihan.github.io',
  demoUrl: 'https://patrickxuzihan.github.io/ml-lab/',
  resumeUrl: './Zihan_Xu_CV.pdf',
  portraitUrl: './images/portrait.jpg',
  avatarUrl: './images/avatar.jpg',
};

export const keynoteChapters: KeynoteChapter[] = [
  { id: 'intro', index: '01', label: 'Intro', startFrame: 0, seekFrame: 42, endFrame: 109 },
  { id: 'vision', index: '02', label: 'Vision AI', startFrame: 110, seekFrame: 185, endFrame: 244 },
  { id: 'systems', index: '03', label: 'Systems', startFrame: 245, seekFrame: 310, endFrame: 359 },
  { id: 'markets', index: '04', label: 'Markets', startFrame: 360, seekFrame: 425, endFrame: 479 },
  { id: 'beyond', index: '05', label: 'Beyond Code', startFrame: 480, seekFrame: 540, endFrame: 594 },
  { id: 'bento', index: '06', label: 'Summary', startFrame: 595, seekFrame: 655, endFrame: 720 },
];

export const bitratePresets: BitratePreset[] = [
  {
    kbps: 144,
    label: '144 kbps',
    codecNote: 'Moderate H.264',
    motionSuccess: 100,
    colorRppgScore: 73,
    augmentedPyTorchGain: '+18 pts',
    baselinePyTorchScore: 74,
    augmentedPyTorchScore: 92,
    summary:
      'At ~144 kbps, color-based rPPG signals already lose up to 27 points from chroma compression, while motion-based breathing holds steady.',
  },
  {
    kbps: 64,
    label: '64 kbps',
    codecNote: 'Constrained Stream',
    motionSuccess: 100,
    colorRppgScore: 54,
    augmentedPyTorchGain: '+37 pts',
    baselinePyTorchScore: 51,
    augmentedPyTorchScore: 88,
    summary:
      'Macroblock quantization erodes subtle RGB pulse variations; compression-augmented training restores spatial-temporal fidelity.',
  },
  {
    kbps: 32,
    label: '32 kbps',
    codecNote: 'Low-Bandwidth Video',
    motionSuccess: 100,
    colorRppgScore: 36,
    augmentedPyTorchGain: '+45 pts',
    baselinePyTorchScore: 39,
    augmentedPyTorchScore: 84,
    summary:
      'Optical-flow chest displacement persists through aggressive compression where skin-tone color shifts disappear.',
  },
  {
    kbps: 9,
    label: '9 kbps',
    codecNote: 'Extreme Compression',
    motionSuccess: 100,
    colorRppgScore: 19,
    augmentedPyTorchGain: '+52 pts',
    baselinePyTorchScore: 27,
    augmentedPyTorchScore: 79,
    summary:
      'Motion-based breathing preserves 100% detection success down to ~9 kbps; compression augmentation adds +37–52 points over no augmentation.',
  },
];

export const ncsuResearch: ResearchHighlight = {
  id: 'ncsu-p2p',
  institution: 'North Carolina State University',
  program: '2024 Summer GEARS Program',
  role: 'Research Assistant Intern',
  advisor: 'Prof. Khaled Harfoush',
  location: 'Remote',
  period: 'Jul 2024 – Aug 2024',
  title: 'Fibonacci-Heap Hybrid P2P Overlay Structures for Real-Time Multimedia Streaming',
  summary:
    'Studied Fibonacci-Heap-based hybrid push-pull P2P overlay topologies to reduce latency and sustain stability under peer churn and bandwidth volatility.',
  bullets: [
    'Studied Fibonacci Heap based hybrid P2P overlay structures for real-time multimedia streaming; compared binary-tree and CNN-based baselines for computational efficiency.',
    'Modeled node churn and bandwidth volatility, simulated insert/merge/search operations, and identified scenarios where Fibonacci Heap improved stability and adaptability.',
  ],
  specs: [
    { label: 'Overlay Structure', value: 'Fibonacci-Heap Hybrid' },
    { label: 'Benchmarked Against', value: 'Binary-Tree & CNN Baselines' },
    { label: 'Stress Regimes', value: 'Node Churn & Bandwidth Volatility' },
  ],
  tags: ['Fibonacci Heap', 'Hybrid P2P Overlay', 'Churn Simulation', 'Multimedia Streaming'],
  certificateUrl: './docs/GEARS_2024_Certificate_Zihan_Xu.pdf',
};

export const projects: ProjectItem[] = [
  {
    id: 'camera-breathing',
    title: 'Camera-Based Breathing Measurement under Video Compression',
    subtitle: 'Personal Project · CV & Physiological Signals',
    period: 'Oct 2026 – Dec 2026',
    category: 'AI & Vision',
    featured: true,
    summary:
      'Built video-based breathing and heart-rate measurement pipelines tested across SCAMPS and UBFC-rPPG under H.264/H.265 compression.',
    problem:
      'Standard camera-based rPPG relies on subtle pixel color changes that degrade sharply once real-world video codecs compress the stream.',
    approach:
      'Combined optical flow motion tracking with MediaPipe, ffmpeg, and WebCodecs, and trained a compression-augmented PyTorch model evaluated with bootstrap statistics.',
    highlights: [
      'Built video-based breathing and heart-rate pipelines tested on SCAMPS and UBFC-rPPG under compression.',
      'Motion-based breathing kept 100% success at ~9 kbps, while color-based signals lost up to 27 points at ~144 kbps.',
      'Trained a compression-augmented PyTorch model achieving +37–52 points vs. no augmentation under heavy compression.',
    ],
    metrics: [
      { label: 'Motion @ ~9 kbps', value: '100% Success' },
      { label: 'Color Loss @ ~144 kbps', value: 'Up to -27 pts' },
      { label: 'PyTorch Aug Gain', value: '+37–52 pts' },
    ],
    tags: ['PyTorch', 'Optical Flow', 'rPPG', 'WebCodecs', 'MediaPipe', 'ffmpeg'],
    codeUrl: 'https://github.com/patrickxuzihan/ml-lab/tree/main/camera-breathing',
    demoUrl: 'https://patrickxuzihan.github.io/ml-lab/',
  },
  {
    id: 'iflytek-respiration',
    title: 'Video Respiration Detection Pipeline',
    subtitle: 'Industry Project · iFLYTEK Co., Ltd.',
    period: 'Nov 2025 – Apr 2026',
    category: 'AI & Vision',
    summary:
      'Developed and launched a video-based respiration detection pipeline combining YOLO segmentation, OpenCV, NumPy/SciPy DSP, and PyTorch inference.',
    problem:
      'Unconstrained real-world video introduces body motion, posture shifts, and background noise that distort respiratory rate estimation.',
    approach:
      'Built an end-to-end computer vision and signal pipeline with motion rejection, body/side ROI selection, FFT BPM estimation, and diagnostic outputs.',
    highlights: [
      'Developed and launched a video-based respiration detection pipeline using YOLO segmentation, OpenCV, NumPy/SciPy signal processing, and PyTorch inference.',
      'Implemented motion rejection, body/side ROI selection, FFT-based BPM estimation, and status classification.',
      'Added structured JSON result export and diagnostic visualizations for engineering review and deployment.',
    ],
    metrics: [
      { label: 'Segmentation', value: 'YOLO + OpenCV' },
      { label: 'Signal DSP', value: 'SciPy + FFT' },
      { label: 'Output', value: 'JSON + Visuals' },
    ],
    tags: ['YOLO', 'OpenCV', 'PyTorch', 'NumPy', 'SciPy', 'FFT'],
  },
  {
    id: 'database-bigdata',
    title: 'Database and Big Data Systems',
    subtitle: 'UW–Madison',
    period: '2024',
    category: 'Systems & Data',
    academic: true,
    summary:
      'Built SQL storage and query components with B-Tree indexing and recovery; implemented distributed workflows with Hadoop, Spark, Cassandra, Hive, Docker, and gRPC.',
    problem:
      'Understanding how transactional storage guarantees relate to horizontally distributed analytical engines across SQL and NoSQL models.',
    approach:
      'Implemented B-Tree indexing and crash recovery in a relational storage layer, then built Docker and gRPC workflows comparing NoSQL and SQL modeling.',
    highlights: [
      'Built SQL storage and query components with B-Tree indexing and recovery.',
      'Implemented distributed workflows with Hadoop, Spark, Cassandra, Hive, Docker, and gRPC.',
      'Compared NoSQL and SQL data modeling under distributed analytical workloads.',
    ],
    metrics: [
      { label: 'Storage', value: 'B-Tree + Recovery' },
      { label: 'Cluster', value: 'Hadoop · Spark' },
      { label: 'Infra', value: 'Docker · gRPC' },
    ],
    tags: ['SQL', 'B-Tree', 'Hadoop', 'Spark', 'Cassandra', 'Hive', 'Docker', 'gRPC'],
  },
  {
    id: 'medical-cv-ml',
    title: 'Medical Image Analysis and Computer Vision',
    subtitle: 'UW–Madison',
    period: '2024',
    category: 'AI & Vision',
    academic: true,
    summary:
      'Built image-processing workflows for representation, filtering, augmentation, and feature extraction; applied KNN and LDA classifiers with cross-validation and tuning.',
    problem:
      'Extracting reliable features from noisy biomedical imagery and validating linear vs. non-parametric classifiers systematically.',
    approach:
      'Designed modular filtering, spatial augmentation, and quantitative feature extraction pipelines evaluated with k-fold cross-validation.',
    highlights: [
      'Built image-processing workflows for representation, filtering, augmentation, and feature extraction.',
      'Applied KNN and LDA classifiers with cross-validation and parameter tuning.',
    ],
    metrics: [
      { label: 'Pipeline', value: 'Filter + Augment' },
      { label: 'Classifiers', value: 'KNN & LDA' },
      { label: 'Validation', value: 'Cross-Validation' },
    ],
    tags: ['Python', 'Computer Vision', 'KNN', 'LDA', 'Cross-Validation'],
  },
  {
    id: 'ml-nlp-rl',
    title: 'Machine Learning, NLP, and Reinforcement Learning',
    subtitle: 'UW–Madison',
    period: '2023',
    category: 'AI & Vision',
    academic: true,
    summary:
      'Implemented KNN, Naive Bayes, natural language processing pipelines, and reinforcement learning experiments with convergence and metric evaluation.',
    problem:
      'Evaluating statistical classifiers, sequential text representations, and agent policy convergence across diverse learning paradigms.',
    approach:
      'Built end-to-end training and evaluation scripts across supervised classification, NLP pipelines, and tabular/value-based RL environments.',
    highlights: [
      'Implemented KNN, Naive Bayes, NLP pipelines, and RL experiments.',
      'Evaluated convergence behavior, generalization, and quantitative benchmark metrics.',
    ],
    metrics: [
      { label: 'Supervised', value: 'KNN · Naive Bayes' },
      { label: 'Language', value: 'NLP Pipelines' },
      { label: 'Sequential', value: 'RL Experiments' },
    ],
    tags: ['Python', 'KNN', 'Naive Bayes', 'NLP', 'Reinforcement Learning'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'iflytek',
    role: 'Algorithm Research Assistant Intern',
    organization: 'iFLYTEK Co., Ltd.',
    location: 'China',
    period: 'Nov 2025 – Apr 2026',
    type: 'Industry',
    highlightMetric: 'Launched Pipeline',
    summary:
      'Developed and launched a video-based respiration detection pipeline using YOLO segmentation, OpenCV, NumPy/SciPy, and PyTorch.',
    bullets: [
      'Developed and launched a video-based respiration detection pipeline using YOLO segmentation, OpenCV, NumPy/SciPy signal processing, and PyTorch inference.',
      'Implemented motion rejection, body/side ROI selection, FFT-based BPM estimation, status classification, JSON result export, and diagnostic visualizations for review and deployment.',
    ],
    tags: ['YOLO', 'PyTorch', 'OpenCV', 'SciPy', 'FFT'],
  },
  {
    id: 'yunhai',
    role: 'Software Development Intern',
    organization: 'Yunhai Technology Co., Ltd.',
    location: 'China',
    period: 'Jun 2023 – Aug 2023',
    type: 'Industry',
    highlightMetric: '+30% Query Speed',
    summary:
      'Maintained finance software modules and optimized MySQL/SQL Server schemas and queries.',
    bullets: [
      'Maintained finance-related software modules; designed and optimized MySQL/SQL Server schemas and queries, improving data retrieval performance by 30%.',
      'Extended API interfaces, completed testing/documentation, and learned C# for desktop application workflows.',
    ],
    tags: ['MySQL', 'SQL Server', 'C#', 'API Design'],
  },
  {
    id: 'boc',
    role: 'Information Technology Intern',
    organization: 'Bank of China, Henan Branch',
    location: 'China',
    period: 'Jul 2023 – Aug 2023',
    type: 'Industry',
    highlightMetric: '5,000+ Records',
    summary:
      'Processed banking records with TDSQL/Oracle and supported Axure prototyping and SIT/UAT testing.',
    bullets: [
      'Used TDSQL and Oracle to process 5,000+ business records; supported CRUD workflows, Axure prototyping, SIT/UAT testing, and data synchronization checks.',
    ],
    tags: ['TDSQL', 'Oracle', 'Axure', 'SIT / UAT'],
  },
];

export const education: EducationItem[] = [
  {
    id: 'unimelb',
    school: 'University of Melbourne',
    degree: 'Master of Information Technology',
    location: 'Melbourne, Australia',
    period: 'Jul 2026 – Jul 2028 (Expected)',
    status: 'Current',
  },
  {
    id: 'uwmadison',
    school: 'University of Wisconsin–Madison',
    degree: 'B.S. in Computer Science',
    location: 'Madison, WI, USA',
    period: 'Sep 2021 – May 2025',
    status: 'Completed',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-vision',
    category: 'AI / ML & Vision',
    subtitle: 'Models & learning',
    skills: [
      'PyTorch',
      'YOLO',
      'OpenCV',
      'NumPy',
      'SciPy',
      'KNN',
      'LDA',
      'Naive Bayes',
      'NLP',
      'Reinforcement Learning',
    ],
  },
  {
    id: 'video-signals',
    category: 'Video & Signals',
    subtitle: 'Codecs & DSP',
    skills: [
      'MediaPipe',
      'ffmpeg (H.264/H.265)',
      'WebCodecs',
      'Optical Flow',
      'rPPG',
      'Bootstrap Statistics',
    ],
  },
  {
    id: 'data-systems',
    category: 'Data & Systems',
    subtitle: 'Databases & infra',
    skills: [
      'MySQL',
      'SQL Server',
      'TDSQL',
      'Oracle',
      'JDBC/ODBC',
      'Hadoop',
      'Spark',
      'Hive',
      'Cassandra',
      'Docker',
      'gRPC',
      'Linux',
    ],
  },
  {
    id: 'languages-frontend',
    category: 'Languages & Frontend',
    subtitle: 'Core & UI',
    skills: [
      'Python',
      'C',
      'Java',
      'SQL',
      'JavaScript',
      'HTML/CSS',
      'React',
      'React Native',
      'Bootstrap',
      'Wit.ai',
    ],
  },
];

export const lifestyleItems: LifestyleItem[] = [
  {
    id: 'snowboard',
    title: 'Snowboarding',
    tag: 'Winter',
    location: 'Mountain Slopes',
    caption: 'Chasing clean lines and steep runs in fresh snow.',
    image: './images/snowboard.jpg',
  },
  {
    id: 'street-camera',
    title: 'Photography',
    tag: 'City',
    location: 'City Walks',
    caption: 'Warm light, architecture, and quiet reflections.',
    image: './images/street-camera.jpg',
  },
  {
    id: 'badminton',
    title: 'Badminton',
    tag: 'Court',
    location: 'On Court',
    caption: 'Fast rallies and weekend sessions with friends.',
    image: './images/badminton.jpg',
  },
  {
    id: 'cat',
    title: 'Off-Court Pause',
    tag: 'Moments',
    location: 'Badminton Shop',
    caption: 'Making a furry friend between badminton sessions.',
    image: './images/cat.jpg',
  },
];
