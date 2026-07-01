export const siteConfig = {
  name: "Abdul Haseeb Ahmed",
  title: "Abdul Haseeb Ahmed | AI Engineer & Software Developer",
  description:
    "Professional engineering portfolio showcasing projects, research, technical skills, and engineering growth in AI, software engineering, and systems programming.",
  url: "https://abdulhaseebahmed.dev",
  github: "https://github.com/abdulhaseebahmed",
  email: "abdulhaseeb@example.com",
  identity: ["Artificial Intelligence", "Software Engineering", "Research"],
  summary:
    "Engineering student and developer building intelligent systems at the intersection of AI, software, and research. Passionate about solving complex problems through clean code, rigorous experimentation, and continuous learning.",
};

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
}

export const projects: Project[] = [
  {
    slug: "restaurant-intelligence-platform",
    title: "Restaurant Intelligence Platform",
    description:
      "Full-stack platform leveraging conversational AI and data analytics to optimize restaurant operations, customer engagement, and business intelligence.",
    category: "AI/ML",
    tags: ["Python", "FastAPI", "LLMs", "RAG", "React"],
    year: 2025,
    featured: true,
  },
  {
    slug: "conversational-ai-assistant",
    title: "Conversational AI Assistant",
    description:
      "Intelligent conversational agent with context-aware responses, designed for natural language understanding and multi-turn dialogue management.",
    category: "AI/ML",
    tags: ["Python", "Transformers", "LLMs", "FastAPI"],
    year: 2025,
    featured: true,
  },
  {
    slug: "street-fighter-ai",
    title: "Street Fighter AI",
    description:
      "Reinforcement learning agent trained to play Street Fighter using deep Q-learning and neural network policy optimization.",
    category: "AI/ML",
    tags: ["Python", "PyTorch", "Reinforcement Learning"],
    year: 2025,
    featured: true,
  },
  {
    slug: "resume-retrieval-system",
    title: "Resume Retrieval System",
    description:
      "Semantic search system for resume parsing and retrieval using Sentence-BERT embeddings and vector similarity matching.",
    category: "AI/ML",
    tags: ["Python", "Sentence-BERT", "RAG", "NLP"],
    year: 2025,
    featured: true,
  },
  {
    slug: "yolov11-lite",
    title: "YOLOv11-Lite",
    description:
      "Lightweight object detection model optimized for edge deployment with reduced parameters while maintaining detection accuracy.",
    category: "AI/ML",
    tags: ["Python", "PyTorch", "YOLO", "OpenCV", "CUDA"],
    year: 2026,
    featured: true,
  },
  {
    slug: "hybrid-peft",
    title: "Hybrid PEFT",
    description:
      "Hybrid parameter-efficient fine-tuning approach combining LoRA and BitFit techniques for efficient LLM adaptation.",
    category: "Research",
    tags: ["Python", "PyTorch", "LoRA", "BitFit", "Transformers"],
    year: 2026,
    featured: true,
  },
  {
    slug: "tecogcl",
    title: "TECoGCL",
    description:
      "Temporal Edge-aware Graph Contrastive Learning framework for representation learning on dynamic graph structures.",
    category: "Research",
    tags: ["Python", "PyTorch", "Graph Neural Networks"],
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
    title: "Pathfinding Visualizer",
    description:
      "Interactive visualization tool comparing A*, Dijkstra, and BFS pathfinding algorithms on customizable grid maps.",
    category: "Web",
    tags: ["JavaScript", "React", "Algorithms"],
    year: 2024,
  },
  {
    slug: "ontology-query-engine",
    title: "Ontology Query Engine",
    description:
      "Semantic query engine for ontology-based knowledge graphs, supporting SPARQL-like queries and inference reasoning.",
    category: "Research",
    tags: ["Python", "Ontologies", "Semantic Web"],
    year: 2024,
  },
];

export interface ResearchItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: number;
  status: "Published" | "In Progress" | "Preprint";
}

export const research: ResearchItem[] = [
  {
    slug: "hybrid-peft",
    title: "Hybrid Parameter-Efficient Fine-Tuning for Large Language Models",
    description:
      "A novel hybrid approach combining LoRA and BitFit for efficient adaptation of large language models with minimal parameter overhead.",
    tags: ["LoRA", "BitFit", "LLMs", "PEFT"],
    year: 2026,
    status: "In Progress",
  },
  {
    slug: "tecogcl",
    title: "TECoGCL: Temporal Edge-aware Graph Contrastive Learning",
    description:
      "Framework for learning robust node representations on temporal graphs using edge-aware contrastive objectives.",
    tags: ["Graph Neural Networks", "Contrastive Learning", "Temporal Graphs"],
    year: 2026,
    status: "In Progress",
  },
  {
    slug: "yolov11-lite",
    title: "YOLOv11-Lite: Efficient Object Detection for Edge Devices",
    description:
      "Lightweight variant of YOLOv11 optimized for real-time inference on resource-constrained edge hardware.",
    tags: ["Computer Vision", "YOLO", "Edge AI"],
    year: 2026,
    status: "In Progress",
  },
  {
    slug: "urdu-story-generation",
    title: "Creative Urdu Story Generation with Fine-Tuned Language Models",
    description:
      "Exploring low-resource language modeling for creative Urdu text generation using transformer-based architectures.",
    tags: ["NLP", "Low-Resource Languages", "LLMs"],
    year: 2025,
    status: "In Progress",
  },
  {
    slug: "ontology-query-engine",
    title: "Semantic Query Engine for Ontology-Based Knowledge Graphs",
    description:
      "Design and implementation of a query engine supporting semantic reasoning over structured ontology knowledge bases.",
    tags: ["Ontologies", "Semantic Web", "Knowledge Graphs"],
    year: 2024,
    status: "Preprint",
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
    name: "AI Engineering",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "LoRA",
      "BitFit",
      "Sentence-BERT",
      "LLMs",
      "RAG",
      "OpenCV",
      "YOLO",
    ],
  },
  {
    name: "Software Engineering",
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "Tailwind CSS",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    name: "Systems Programming",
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
      "Vercel",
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

export const externalLinks = [
  { href: siteConfig.github, label: "GitHub", external: true },
];
