import {
  MessageSquare,
  Palette,
  Code2,
  Search,
  AudioLines,
  BrainCircuit,
  PenTool,
  Image,
  Video,
  Music,
  FileText,
  Monitor,
  Zap,
  Workflow,
  Database,
  BarChart3,
  BriefcaseBusiness,
  GraduationCap,
  Presentation,
  BookOpen
} from 'lucide-react';

export const tools = [

  // 01 — Writing & Content

  {
    name: 'ChatGPT',
    slug: 'chatgpt',
    description: 'An AI assistant for writing, brainstorming, coding and everyday problem-solving.',
    category: 'Writing & Content',
    categoryId: '01',
    pricing: 'Free / Paid',
    icon: MessageSquare,
    color: 'olive',
    url: 'https://chatgpt.com'
  },
  {
    name: 'Claude',
    slug: 'claude',
    description: 'An AI assistant for writing, analysis, reasoning and coding.',
    category: 'Writing & Content',
    categoryId: '01',
    pricing: 'Free / Paid',
    icon: BrainCircuit,
    color: 'sand',
    url: 'https://claude.ai'
  },
  {
    name: 'Grammarly',
    slug: 'grammarly',
    description: 'Improve grammar, clarity, tone and writing quality with AI-powered suggestions.',
    category: 'Writing & Content',
    categoryId: '01',
    pricing: 'Free / Paid',
    icon: PenTool,
    color: 'olive',
    url: 'https://www.grammarly.com'
  },
  {
    name: 'Jasper',
    slug: 'jasper',
    description: 'An AI platform designed for marketing content and brand communication.',
    category: 'Writing & Content',
    categoryId: '01',
    pricing: 'Paid',
    icon: FileText,
    color: 'terracotta',
    url: 'https://www.jasper.ai'
  },

  // 02 — Image Generation

  {
    name: 'Midjourney',
    slug: 'midjourney',
    description: 'Create detailed and imaginative visuals using natural language prompts.',
    category: 'Image Generation',
    categoryId: '02',
    pricing: 'Paid',
    icon: Palette,
    color: 'terracotta',
    url: 'https://www.midjourney.com'
  },
  {
    name: 'Canva',
    slug: 'canva',
    description: 'Create presentations, graphics and visual content using AI-powered design tools.',
    category: 'Image Generation',
    categoryId: '02',
    pricing: 'Free / Paid',
    icon: Image,
    color: 'olive',
    url: 'https://www.canva.com'
  },
  {
    name: 'Adobe Firefly',
    slug: 'adobe-firefly',
    description: 'Generate and edit images using Adobe generative AI tools.',
    category: 'Image Generation',
    categoryId: '02',
    pricing: 'Free / Paid',
    icon: Palette,
    color: 'sand',
    url: 'https://firefly.adobe.com'
  },

  // 03 — Coding & Development

  {
    name: 'GitHub Copilot',
    slug: 'github-copilot',
    description: 'An AI coding assistant that helps developers write and understand code.',
    category: 'Coding & Development',
    categoryId: '03',
    pricing: 'Free / Paid',
    icon: Code2,
    color: 'sand',
    url: 'https://github.com/features/copilot'
  },
  {
    name: 'Cursor',
    slug: 'cursor',
    description: 'An AI-powered code editor designed to help developers write and understand code.',
    category: 'Coding & Development',
    categoryId: '03',
    pricing: 'Free / Paid',
    icon: Monitor,
    color: 'olive',
    url: 'https://cursor.com'
  },
  {
    name: 'Replit',
    slug: 'replit',
    description: 'An online development environment with AI-assisted coding and app building.',
    category: 'Coding & Development',
    categoryId: '03',
    pricing: 'Free / Paid',
    icon: Code2,
    color: 'terracotta',
    url: 'https://replit.com'
  },

  // 04 — Video & Animation

  {
    name: 'Runway',
    slug: 'runway',
    description: 'Create and edit videos using generative AI tools.',
    category: 'Video & Animation',
    categoryId: '04',
    pricing: 'Free / Paid',
    icon: Video,
    color: 'olive',
    url: 'https://runwayml.com'
  },
  {
    name: 'Synthesia',
    slug: 'synthesia',
    description: 'Create AI-generated videos featuring virtual presenters and avatars.',
    category: 'Video & Animation',
    categoryId: '04',
    pricing: 'Free / Paid',
    icon: Video,
    color: 'terracotta',
    url: 'https://www.synthesia.io'
  },
  {
    name: 'Pika',
    slug: 'pika',
    description: 'Generate and transform videos using AI-powered creative tools.',
    category: 'Video & Animation',
    categoryId: '04',
    pricing: 'Free / Paid',
    icon: Video,
    color: 'sand',
    url: 'https://pika.art'
  },

  // 05 — Audio & Music

  {
    name: 'ElevenLabs',
    slug: 'elevenlabs',
    description: 'Generate realistic AI voices, speech and audio experiences.',
    category: 'Audio & Music',
    categoryId: '05',
    pricing: 'Free / Paid',
    icon: AudioLines,
    color: 'terracotta',
    url: 'https://elevenlabs.io'
  },
  {
    name: 'Suno',
    slug: 'suno',
    description: 'Generate original songs and music from text prompts.',
    category: 'Audio & Music',
    categoryId: '05',
    pricing: 'Free / Paid',
    icon: Music,
    color: 'olive',
    url: 'https://suno.com'
  },
  {
    name: 'Descript',
    slug: 'descript',
    description: 'Edit audio and video using text-based editing and AI features.',
    category: 'Audio & Music',
    categoryId: '05',
    pricing: 'Free / Paid',
    icon: AudioLines,
    color: 'sand',
    url: 'https://www.descript.com'
  },

  // 06 — Research & Learning

  {
    name: 'Perplexity',
    slug: 'perplexity',
    description: 'An AI-powered search engine for exploring topics and finding information.',
    category: 'Research & Learning',
    categoryId: '06',
    pricing: 'Free / Paid',
    icon: Search,
    color: 'olive',
    url: 'https://www.perplexity.ai'
  },
  {
    name: 'Elicit',
    slug: 'elicit',
    description: 'Use AI to search academic papers and assist with research.',
    category: 'Research & Learning',
    categoryId: '06',
    pricing: 'Free / Paid',
    icon: Search,
    color: 'sand',
    url: 'https://elicit.com'
  },
  {
    name: 'NotebookLM',
    slug: 'notebooklm',
    description: 'Research and understand your documents using an AI-powered notebook.',
    category: 'Research & Learning',
    categoryId: '06',
    pricing: 'Free',
    icon: BookOpen,
    color: 'terracotta',
    url: 'https://notebooklm.google.com'
  },

  // 07 — Productivity & Automation

  {
    name: 'Notion AI',
    slug: 'notion-ai',
    description: 'Organize information, write content and manage work with AI features.',
    category: 'Productivity & Automation',
    categoryId: '07',
    pricing: 'Paid',
    icon: FileText,
    color: 'sand',
    url: 'https://www.notion.com/product/ai'
  },
  {
    name: 'Zapier',
    slug: 'zapier',
    description: 'Connect applications and automate repetitive tasks without manual work.',
    category: 'Productivity & Automation',
    categoryId: '07',
    pricing: 'Free / Paid',
    icon: Zap,
    color: 'terracotta',
    url: 'https://zapier.com'
  },
  {
    name: 'Make',
    slug: 'make',
    description: 'Build visual workflows that connect apps and automate processes.',
    category: 'Productivity & Automation',
    categoryId: '07',
    pricing: 'Free / Paid',
    icon: Workflow,
    color: 'olive',
    url: 'https://www.make.com'
  },

  // 08 — Data & Analytics

  {
    name: 'Microsoft Power BI',
    slug: 'power-bi',
    description: 'Analyze data and create interactive business intelligence dashboards.',
    category: 'Data & Analytics',
    categoryId: '08',
    pricing: 'Free / Paid',
    icon: BarChart3,
    color: 'terracotta',
    url: 'https://www.microsoft.com/power-platform/products/power-bi'
  },
  {
    name: 'Tableau',
    slug: 'tableau',
    description: 'Explore, visualize and communicate insights from complex datasets.',
    category: 'Data & Analytics',
    categoryId: '08',
    pricing: 'Free / Paid',
    icon: BarChart3,
    color: 'olive',
    url: 'https://www.tableau.com'
  },
  {
    name: 'Julius AI',
    slug: 'julius-ai',
    description: 'Analyze datasets, create visualizations and ask questions about data.',
    category: 'Data & Analytics',
    categoryId: '08',
    pricing: 'Free / Paid',
    icon: Database,
    color: 'sand',
    url: 'https://julius.ai'
  },

  // 09 — Business & Marketing

  {
    name: 'HubSpot',
    slug: 'hubspot',
    description: 'Manage marketing, sales and customer relationships with AI-powered features.',
    category: 'Business & Marketing',
    categoryId: '09',
    pricing: 'Free / Paid',
    icon: BriefcaseBusiness,
    color: 'terracotta',
    url: 'https://www.hubspot.com'
  },
  {
    name: 'Copy.ai',
    slug: 'copy-ai',
    description: 'Generate marketing copy and automate go-to-market workflows.',
    category: 'Business & Marketing',
    categoryId: '09',
    pricing: 'Free / Paid',
    icon: PenTool,
    color: 'olive',
    url: 'https://www.copy.ai'
  },
  {
    name: 'Gamma',
    slug: 'gamma',
    description: 'Create presentations, documents and visual content with AI.',
    category: 'Business & Marketing',
    categoryId: '09',
    pricing: 'Free / Paid',
    icon: Presentation,
    color: 'sand',
    url: 'https://gamma.app'
  },

  // 10 — Education & Study

  {
    name: 'Quizlet',
    slug: 'quizlet',
    description: 'Create flashcards, practice tests and study materials.',
    category: 'Education & Study',
    categoryId: '10',
    pricing: 'Free / Paid',
    icon: GraduationCap,
    color: 'olive',
    url: 'https://quizlet.com'
  },
  {
    name: 'Khan Academy',
    slug: 'khan-academy',
    description: 'Learn academic subjects through lessons, exercises and educational resources.',
    category: 'Education & Study',
    categoryId: '10',
    pricing: 'Free',
    icon: BookOpen,
    color: 'terracotta',
    url: 'https://www.khanacademy.org'
  },
  {
    name: 'Wolfram Alpha',
    slug: 'wolfram-alpha',
    description: 'Solve mathematical problems and explore computational knowledge.',
    category: 'Education & Study',
    categoryId: '10',
    pricing: 'Free / Paid',
    icon: BrainCircuit,
    color: 'sand',
    url: 'https://www.wolframalpha.com'
  }

];