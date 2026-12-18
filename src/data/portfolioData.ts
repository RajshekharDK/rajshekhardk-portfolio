export type ProjectCategory =
  | 'All'
  | 'Healthcare AI'
  | 'Generative AI'
  | 'Computer Vision'
  | 'Robotics & IoT';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  technologies: string[];
  description: string;
  highlights: string[];
  architectureFlow: string[];
  githubUrl: string | null;
  githubNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
  iconName:
    | 'code'
    | 'brain'
    | 'sparkles'
    | 'chart'
    | 'workflow'
    | 'cloud'
    | 'database'
    | 'wrench';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/RAJSHEKHARDK_RESUME_72501ed6.pdf';

export const PERSONAL_INFO = {
  name: 'RAJSHEKHAR DK',
  shortName: 'Rajshekhar DK',
  roleHeadline: 'AI/ML Engineer | Python Developer | Generative AI Enthusiast',
  typingRoles: [
    'AI/ML Engineer',
    'Python Developer',
    'Generative AI Enthusiast',
    'Computer Vision Builder',
  ],
  tagline:
    'Building Intelligent Solutions with Machine Learning, Generative AI & Python.',
  heroIntro:
    'Computer Science Engineering graduate crafting practical machine learning systems, RAG-powered assistants, and computer vision pipelines ready for real-world deployment.',
  aboutBio:
    'I am a Computer Science Engineering graduate passionate about Artificial Intelligence, Machine Learning, Data Science and Generative AI. I have hands-on experience building AI-powered applications, healthcare assistants, medical chatbots, NLP solutions and computer vision projects. I enjoy transforming innovative ideas into practical intelligent applications.',
  availability: 'Available for Entry-Level AI/ML & Data Science Opportunities',
  location: 'Bengaluru, Karnataka, India',
  email: 'rajshekhardk17@gmail.com',
  phone: '+91 6363034475',
  github: 'https://github.com/Rajshekhar',
  linkedin: 'https://www.linkedin.com/in/rajshekhar',
  profilePhoto: '',
};

export const HERO_METRICS = [
  {value: '04', label: 'End-to-End AI & Robotics Systems'},
  {value: '₹1.6L', label: 'Aerospace Merit Scholarship'},
  {value: '2022–2026', label: 'B.E. Computer Science & Eng.'},
  {value: 'RAG · CNN', label: 'Core Production Focus'},
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary: 'Core languages for algorithmic problem solving and relational querying.',
    items: ['Python', 'SQL'],
    iconName: 'code',
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    summary: 'Supervised learning, neural architectures, and clinical/text NLP.',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'TensorFlow',
      'Scikit-learn',
    ],
    iconName: 'brain',
  },
  {
    id: 'genai',
    category: 'Generative AI',
    summary: 'Context-grounded LLM applications with semantic vector retrieval.',
    items: ['LLMs', 'RAG', 'LangChain', 'Pinecone'],
    iconName: 'sparkles',
  },
  {
    id: 'analytics',
    category: 'Data Analytics',
    summary: 'Exploratory analysis, statistical visualization, and BI reporting.',
    items: ['Power BI', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
    iconName: 'chart',
  },
  {
    id: 'mlops',
    category: 'MLOps',
    summary: 'Reproducible model training runs, metrics tracking, and evaluation.',
    items: ['MLflow', 'Experiment Tracking', 'Model Training'],
    iconName: 'workflow',
  },
  {
    id: 'cloud',
    category: 'Cloud',
    summary: 'Secure cloud compute provisioning, networking, and access policies.',
    items: ['AWS (EC2, IAM, VPC)'],
    iconName: 'cloud',
  },
  {
    id: 'database',
    category: 'Database',
    summary: 'Relational schemas, enterprise cloud stores, and high-dimensional vectors.',
    items: ['MySQL', 'Pinecone', 'SAP HANA Cloud'],
    iconName: 'database',
  },
  {
    id: 'tools',
    category: 'Tools',
    summary: 'Version control, interactive notebooks, and collaborative workflows.',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
    iconName: 'wrench',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'h-wellbeing',
    title: 'H Wellbeing – AI Healthcare Assistant',
    subtitle: 'Full-Stack Multimodal Clinical Triage & Risk Prediction',
    category: 'Healthcare AI',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TensorFlow',
      'Machine Learning',
      'SAP HANA Cloud',
    ],
    description:
      'Developed a full-stack AI healthcare assistant for symptom analysis, disease risk prediction, voice interaction and skin disease detection. Implemented NLP-based triage, CNN-based skin disease classification and machine learning models.',
    highlights: [
      'NLP-driven symptom triage engine routing patient inputs to structured risk assessments.',
      'Convolutional Neural Network (CNN) pipeline trained in TensorFlow for dermatological image classification.',
      'FastAPI asynchronous inference backend backed by SAP HANA Cloud persistence and React client.',
      'Integrated voice interaction workflow for accessible patient intake.',
    ],
    architectureFlow: [
      'React Client & Voice Intake',
      'FastAPI Inference Gateway',
      'NLP Triage + CNN Vision + Scikit-learn Risk Models',
      'SAP HANA Cloud Storage',
    ],
    githubUrl: null,
    githubNote:
      'Repository link is currently a placeholder until the public project URL is finalized. Reach out via email or LinkedIn for a live walkthrough.',
  },
  {
    id: 'medical-chatbot',
    title: 'Medical Chatbot',
    subtitle: 'Retrieval-Augmented Generation Clinical Knowledge Assistant',
    category: 'Generative AI',
    technologies: ['Python', 'LLMs', 'LangChain', 'Pinecone', 'Machine Learning'],
    description:
      'Developed an AI-powered medical chatbot using Large Language Models to provide context-aware healthcare responses. Implemented Retrieval-Augmented Generation (RAG) using LangChain and Pinecone.',
    highlights: [
      'Semantic chunking and embedding pipeline indexing medical reference corpora into Pinecone.',
      'LangChain retrieval chain grounding LLM generation in verified context to minimize hallucinations.',
      'Context-aware conversational memory tailored for multi-turn healthcare queries.',
    ],
    architectureFlow: [
      'User Query Embedding',
      'Pinecone Vector Similarity Search',
      'LangChain Context Assembly',
      'Grounded LLM Response',
    ],
    githubUrl: null,
    githubNote:
      'Repository link is currently a placeholder until the public project URL is finalized. Contact Rajshekhar for source code access.',
  },
  {
    id: 'handwritten-text-recognition',
    title: 'Handwritten Text Recognition Using Machine Learning',
    subtitle: 'Deep Learning OCR Pipeline for Scanned Documents',
    category: 'Computer Vision',
    technologies: ['Python', 'Machine Learning', 'Deep Learning', 'CNN'],
    description:
      'Developed a machine learning-based system to recognize handwritten text from scanned documents and images using image processing and deep learning techniques.',
    highlights: [
      'Automated preprocessing pipeline with noise filtering, binarization, and character/line segmentation.',
      'Convolutional Neural Network feature extraction robust to varying stroke weights and handwriting styles.',
      'Converts unstructured scanned handwritten sheets into searchable digital text.',
    ],
    architectureFlow: [
      'Scanned Image Input',
      'OpenCV Preprocessing & Segmentation',
      'CNN Feature Extraction & Classification',
      'Structured Text Output',
    ],
    githubUrl: null,
    githubNote:
      'Repository link is currently a placeholder until the public project URL is finalized. Source details are available upon request.',
  },
  {
    id: 'night-patrol-robot',
    title: 'Night Patrol Robot',
    subtitle: 'Autonomous Nighttime Surveillance & Anomaly Sensing',
    category: 'Robotics & IoT',
    technologies: [
      'Arduino Uno',
      'Motor Controller',
      'IR Sensor',
      'Night Vision Camera',
      'Bluetooth HC-05',
    ],
    description:
      'Developed an autonomous surveillance system designed to monitor and secure areas during nighttime using sensors and AI-based capabilities.',
    highlights: [
      'Autonomous perimeter navigation driven by Arduino Uno and dual-channel motor controller.',
      'Infrared obstacle and motion detection paired with low-light night vision camera capture.',
      'Bluetooth HC-05 telemetry channel enabling remote override and alert signaling without constant human intervention.',
    ],
    architectureFlow: [
      'IR Sensors & Night Vision Camera',
      'Arduino Uno Control Logic',
      'Motor Driver Actuation',
      'Bluetooth HC-05 Remote Monitoring',
    ],
    githubUrl: null,
    githubNote:
      'Hardware schematics and firmware repository link will be added once published. Contact Rajshekhar for project documentation.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    institution: 'Brindavan College of Engineering',
    location: 'Bengaluru, Karnataka',
    period: 'Dec 2022 – May 2026',
    details:
      'Focused on Artificial Intelligence, Machine Learning, Data Structures, Cloud Architecture, and full-stack software engineering.',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: 'Morarji Desai Residential PU College',
    location: 'Devadurga, Karnataka',
    period: 'July 2020 – April 2022',
    details:
      'Completed foundational coursework in Physics, Chemistry, Mathematics, and Computer Science.',
  },
];

export const ACHIEVEMENT = {
  title: 'Pratt & Whitney – Collins Aerospace Scholarship',
  organization: 'Pratt & Whitney & Collins Aerospace (RTX)',
  period: '2022 – 2026',
  totalAmount: '₹1,60,000',
  annualAmount: '₹40,000 / year',
  duration: '4 Years',
  description:
    'Awarded ₹1,60,000 scholarship over four years (2022–2026), equivalent to ₹40,000 per year, recognizing academic excellence and engineering potential throughout Computer Science undergraduate studies.',
};
