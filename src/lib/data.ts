export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Abdul Haseeb Ahmed",
  title: "Abdul Haseeb Ahmed | AI Engineer & Software Developer",
  description:
    "BS Artificial Intelligence student at FAST-NUCES building intelligent systems across AI, software engineering, and research — from conversational AI and computer vision to graph contrastive learning and efficient fine-tuning.",
  github: "https://github.com/AbdulHaseebGH",
  email: "abdulhaseebahmed0786@gmail.com",
  phone: "+92 314 4057860",
  location: "Islamabad, Pakistan",
  identity: ["Artificial Intelligence", "Software Engineering", "Research"],
  summary:
    "BS Artificial Intelligence student at FAST-NUCES (CGPA 3.59) building intelligent systems at the intersection of AI, software, and research. Experienced in LLMs, computer vision, NLP, and parallel computing — with a track record of Dean's Honor List recognition and competitive programming achievements.",
};

export interface Education {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  coursework: string[];
}

export const education: Education = {
  institution: "FAST – National University of Computer and Emerging Sciences, Islamabad",
  degree: "BS Artificial Intelligence",
  period: "2023 – Present",
  cgpa: "3.59 / 4.00",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Operating Systems",
    "Data Structures & Algorithms",
    "Parallel & Distributed Computing",
  ],
};

export interface Achievement {
  title: string;
  detail?: string;
}

export const achievements: Achievement[] = [
  { title: "Dean's Honor List", detail: "3 times" },
  { title: "2nd Runner-Up", detail: "Comppec Programming Competition (NUST)" },
  { title: "4th Position", detail: "CUST Speed Programming Competition" },
  { title: "Project Execution", detail: "FAST AI Society" },
];

export interface ResumeVariant {
  id: string;
  title: string;
  description: string;
  file: string;
  focus: string;
}

export const resumeVariants: ResumeVariant[] = [
  {
    id: "engg",
    title: "Engineering Resume",
    description:
      "Software engineering focus — full-stack development, systems programming, and project execution.",
    file: "/resumes/engg-resume.pdf",
    focus: "Software Engineering",
  },
  {
    id: "ai",
    title: "AI Resume",
    description:
      "AI/ML focus — deep learning, NLP, computer vision, LLMs, and applied AI projects.",
    file: "/resumes/ai-resume.pdf",
    focus: "Artificial Intelligence",
  },
  {
    id: "research",
    title: "Research Resume",
    description:
      "Research focus — PEFT, graph contrastive learning, parallel computing, and publications.",
    file: "/resumes/research-resume.pdf",
    focus: "Research",
  },
];

export const stats = [
  { label: "CGPA", value: "3.59" },
  { label: "Projects", value: "16+" },
  { label: "Research", value: "3" },
  { label: "Dean's List", value: "3×" },
];

export type ProjectCategory =
  | "AI/ML"
  | "Systems"
  | "Web"
  | "Games"
  | "Research";

export interface Project {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  year: number;
  featured?: boolean;
  highlight?: string;
}

export const projects: Project[] = [
  {
    slug: "restaurant-intelligence-platform",
    title: "Restaurant Intelligence Platform",
    description:
      "End-to-end restaurant analytics platform scraping UK-based restaurant data, reviews, and ratings. Built backend modules for sentiment analysis, statistics generation, and AI-powered recommendation workflows.",
    category: "AI/ML",
    tags: ["Python", "Selenium", "FastAPI", "NLP", "Sentiment Analysis"],
    year: 2025,
    featured: true,
  },
  {
    slug: "conversational-ai-assistant",
    title: "Multimodal Conversational AI Assistant",
    description:
      "Full-stack conversational assistant supporting text and voice interactions. Integrated speech processing, LLM-based response generation, and real-time communication via FastAPI backend and React frontend.",
    category: "AI/ML",
    tags: ["FastAPI", "React", "LLMs", "Speech Processing"],
    year: 2025,
    featured: true,
    highlight: "Text + Voice",
  },
  {
    slug: "street-fighter-ai",
    title: "Street Fighter AI Agent",
    description:
      "Real-time gameplay automation system capturing live game state and generating AI-based responses for Street Fighter using computer vision and policy optimization.",
    category: "AI/ML",
    tags: ["Python", "Computer Vision", "Reinforcement Learning"],
    year: 2025,
    featured: true,
  },
  {
    slug: "resume-retrieval-system",
    title: "Semantic Resume Retrieval System",
    description:
      "NLP-based resume parsing and candidate ranking system. Extracts structured candidate information and ranks resumes against recruiter-defined search queries.",
    category: "AI/ML",
    tags: ["Python", "NLP", "Information Retrieval", "Sentence-BERT"],
    year: 2025,
    featured: true,
  },
  {
    slug: "yolov11-lite",
    title: "YOLOv11-Lite Wildlife Detection",
    description:
      "Lightweight YOLOv11 architecture for UAV-based wildlife detection with Ghost-ELAN, DWCBS, CA-SimAM attention, and DySample modules.",
    category: "AI/ML",
    tags: ["PyTorch", "YOLO", "OpenCV", "CUDA"],
    year: 2026,
    featured: true,
    highlight: "92.83% mAP@0.5 · ~16 MB",
  },
  {
    slug: "hybrid-peft",
    title: "Hybrid PEFT",
    description:
      "Combined LoRA and BitFit for parameter-efficient fine-tuning of DistilBERT on AG News classification — training only 792K parameters while 98.82% remain frozen.",
    category: "Research",
    tags: ["PyTorch", "LoRA", "BitFit", "Transformers"],
    year: 2026,
    featured: true,
    highlight: "93.92% accuracy",
  },
  {
    slug: "tecogcl",
    title: "TECoGCL",
    description:
      "Text-Enhanced Graph Contrastive Learning extending CoGCL by integrating Sentence-BERT semantic embeddings with graph-based collaborative filtering through cross-modal contrastive learning.",
    category: "Research",
    tags: ["PyTorch", "Graph Neural Networks", "Sentence-BERT"],
    year: 2026,
    featured: true,
  },
  {
    slug: "urdu-story-generation",
    title: "Urdu Story Generation",
    description:
      "Language model fine-tuned for creative Urdu story generation, exploring low-resource NLP and cultural language preservation.",
    category: "AI/ML",
    tags: ["Python", "Transformers", "LLMs", "NLP"],
    year: 2025,
  },
  {
    slug: "assembly-pacman",
    title: "Assembly Pacman",
    description:
      "Classic Pacman game implemented in x86 Assembly language, demonstrating low-level systems programming and graphics rendering.",
    category: "Games",
    tags: ["Assembly", "x86", "Systems Programming"],
    year: 2024,
  },
  {
    slug: "traffic-scheduler",
    title: "Traffic Scheduler",
    description:
      "Intelligent traffic light scheduling system using optimization algorithms to reduce congestion and improve flow efficiency.",
    category: "Systems",
    tags: ["C++", "Algorithms", "Simulation"],
    year: 2024,
  },
  {
    slug: "operating-system-simulation",
    title: "Operating System Simulation",
    description:
      "Complete OS simulation featuring process scheduling, memory management, file systems, and inter-process communication.",
    category: "Systems",
    tags: ["C", "Systems Programming", "OS Concepts"],
    year: 2024,
  },
  {
    slug: "snake",
    title: "Snake",
    description:
      "Classic Snake game built with OpenGL, featuring smooth rendering, collision detection, and score tracking.",
    category: "Games",
    tags: ["C++", "OpenGL"],
    year: 2023,
  },
  {
    slug: "brick-breaker",
    title: "Brick Breaker",
    description:
      "Arcade-style brick breaker game with physics-based ball movement, power-ups, and progressive difficulty levels.",
    category: "Games",
    tags: ["C++", "OpenGL"],
    year: 2023,
  },
  {
    slug: "tic-tac-toe-ai",
    title: "Tic Tac Toe AI",
    description:
      "Unbeatable Tic Tac Toe AI using minimax algorithm with alpha-beta pruning for optimal move selection.",
    category: "AI/ML",
    tags: ["Python", "Minimax", "Game AI"],
    year: 2024,
  },
  {
    slug: "pathfinding-visualizer",
    title: "Pathfinding Algorithm Visualizer",
    description:
      "Interactive Streamlit tool implementing BFS, DFS, Dijkstra, and A* with customizable environments for demonstrating graph search and shortest-path algorithms.",
    category: "Web",
    tags: ["Python", "Streamlit", "Algorithms"],
    year: 2025,
  },
  {
    slug: "ontology-query-engine",
    title: "Ontology Query System",
    description:
      "Designed domain ontologies from online resources and implemented semantic querying over structured knowledge bases using OWL and RDF.",
    category: "Research",
    tags: ["Python", "OWL", "RDF", "Semantic Web"],
    year: 2025,
  },
];

export interface ResearchItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: number;
  status: "Published" | "In Progress" | "Preprint";
  institution: string;
  highlight?: string;
}

export const research: ResearchItem[] = [
  {
    slug: "hybrid-peft",
    title: "Hybrid PEFT: LoRA + BitFit for Efficient Transformer Fine-Tuning",
    description:
      "Proposed Hybrid PEFT combining LoRA with BitFit bias adaptation for efficient fine-tuning of DistilBERT. Achieved 93.92% accuracy on AG News while training only 792K parameters (98.82% frozen), closely matching full fine-tuning performance.",
    tags: ["LoRA", "BitFit", "LLMs", "PEFT", "DistilBERT"],
    year: 2026,
    status: "In Progress",
    institution: "FAST-NUCES",
    highlight: "93.92% accuracy · 792K params trained",
  },
  {
    slug: "tecogcl",
    title: "TECoGCL: Text-Enhanced Graph Contrastive Learning for Recommendation",
    description:
      "Extended CoGCL by integrating Sentence-BERT semantic embeddings with graph-based collaborative filtering through cross-modal contrastive learning. Benchmarked parallel implementations using CUDA, OpenMP, MPI, and OpenCL.",
    tags: ["Graph Neural Networks", "Contrastive Learning", "Sentence-BERT", "Parallel Computing"],
    year: 2026,
    status: "In Progress",
    institution: "FAST-NUCES",
  },
  {
    slug: "yolov11-lite",
    title: "YOLOv11-Lite for UAV Wildlife Detection",
    description:
      "Designed a lightweight YOLOv11 architecture with Ghost-ELAN, DWCBS, CA-SimAM attention, and DySample modules. Achieved 92.83% mAP@0.5 on the WAID dataset with an approximately 16 MB model suitable for UAV deployment.",
    tags: ["Computer Vision", "YOLO", "Edge AI", "UAV"],
    year: 2026,
    status: "In Progress",
    institution: "FAST-NUCES",
    highlight: "92.83% mAP@0.5 · ~16 MB model",
  },
  {
    slug: "urdu-story-generation",
    title: "Creative Urdu Story Generation with Fine-Tuned Language Models",
    description:
      "Exploring low-resource language modeling for creative Urdu text generation using transformer-based architectures.",
    tags: ["NLP", "Low-Resource Languages", "LLMs"],
    year: 2025,
    status: "In Progress",
    institution: "FAST-NUCES",
  },
  {
    slug: "ontology-query-engine",
    title: "Semantic Query Engine for Ontology-Based Knowledge Graphs",
    description:
      "Designed domain ontologies from online resources and implemented semantic querying over structured knowledge bases using OWL and RDF.",
    tags: ["Ontologies", "OWL", "RDF", "Semantic Web"],
    year: 2025,
    status: "Preprint",
    institution: "FAST-NUCES",
  },
];

export interface TimelineEntry {
  year: number;
  highlights: string[];
}

export const timeline: TimelineEntry[] = [
  {
    year: 2026,
    highlights: ["Hybrid PEFT", "TECoGCL", "YOLOv11-Lite"],
  },
  {
    year: 2025,
    highlights: [
      "Conversational AI",
      "Restaurant Intelligence",
      "Resume Parsing",
      "Street Fighter AI",
    ],
  },
  {
    year: 2024,
    highlights: [
      "Operating Systems",
      "Assembly Programming",
      "Ontologies",
      "Pathfinding Visualizer",
    ],
  },
  {
    year: 2023,
    highlights: ["OpenGL", "Snake", "Brick Breaker"],
  },
];

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "AI / Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "HuggingFace Transformers",
      "OpenCV",
      "YOLO",
      "LoRA",
      "BitFit",
      "LLMs",
      "Sentence-BERT",
      "RAG",
    ],
  },
  {
    name: "Software Engineering",
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "FastAPI",
      "Flask",
      "Node.js",
      "Tailwind CSS",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    name: "Systems & Parallel Computing",
    skills: ["C", "C++", "Assembly", "Linux", "CUDA", "MPI", "OpenMP", "OpenCL"],
  },
  {
    name: "Data & Tools",
    skills: [
      "MongoDB",
      "MySQL",
      "Selenium",
      "BeautifulSoup",
      "Git",
      "GitHub",
      "Postman",
      "Streamlit",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];
