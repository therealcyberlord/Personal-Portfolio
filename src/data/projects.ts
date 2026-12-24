import { Headphones, Bot, Network, Database, Activity, BrainCircuit, Clapperboard, Plane, type LucideIcon } from "lucide-react";

type BaseProject = {
  name: string;
  description: string;
  url: string;
  icon: LucideIcon;
  tags?: string[];
  stats?: {
    views?: string;
    forks?: string;
    impact?: string;
    team?: string;
  };
};

export type Project =
  | (BaseProject & { kind: "repo" })
  /** Renders an embedded YouTube player; the whole card can't be a link around it */
  | (BaseProject & { kind: "video"; youtubeId: string; credits: string[] });

export const projects: Project[] = [
  {
    name: "Boston From Above | 3D City Fly-Over Rendered in Blender",
    description: "A 45-second cinematic fly-over of downtown Boston, from the harbour over Faneuil Hall, the North End, the State House and Boston Common to the Back Bay towers and the skyline. Built in Blender from the City of Boston's open 3D city model and aerial photos, with procedural facades, trees and water, and parks recreated from real mapped data. Generated with Claude Opus.",
    url: "https://www.youtube.com/watch?v=4UHMXYG6NaE",
    kind: "video",
    youtubeId: "4UHMXYG6NaE",
    icon: Clapperboard,
    tags: ["Blender", "Cycles", "Procedural Modeling", "Open GIS Data"],
    credits: [
      "Music: 'Clear Skies' by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au",
      "3D buildings, terrain and aerial photos: City of Boston Planning Department, Boston 3D city model (public domain, PDDL)",
      "Cambridge buildings and distant land: © OpenStreetMap contributors (ODbL), openstreetmap.org/copyright",
    ],
  },
  {
    kind: "repo",
    name: "Boston Flyover | Browser Flight Game",
    description: "Fly a seaplane over downtown Boston and through ten golden rings, one above each landmark. Plays right in the browser on a computer, tablet or phone, with keyboard or touch controls. Written in plain JavaScript and WebGL2 with no libraries and no build step, on the City of Boston's open 3D city model. Generated with Claude.",
    url: "https://boston-flyover-game.xingyubiancyberland.workers.dev",
    icon: Plane,
    tags: ["JavaScript", "WebGL2", "GLSL", "Open GIS Data"],
  },
  {
    kind: "repo",
    name: "COVID Exploratory Data Analysis",
    description: "Created an interactive data visualization notebook to help users explore the global impact of COVID-19. Started during my senior year of high school and continuously expanded throughout college. Now one of the most popular notebooks in Kaggle's health category.",
    url: "https://www.kaggle.com/code/therealcyberlord/coronavirus-covid-19-visualization-prediction",
    icon: Activity,
    tags: ["Python", "Pandas", "Matplotlib", "Scikit-learn"],
    stats: {
      views: "574K+",
      forks: "10K+",
      impact: "Top 1% in Health"
    }
  },
  {
    kind: "repo",
    name: "Grove",
    description: "A terminal-based equity research workbench that routes a stock question to specialized AI subagents (sentiment, financials, deep dives, comparisons), then synthesizes a sourced markdown report. It pulls from SEC EDGAR filings, market data, and live search, with every claim cited from tool results rather than fabricated. Built on a Deep Agents orchestrator-subagent pattern.",
    url: "https://github.com/therealcyberlord/Grove",
    icon: Network,
    tags: ["Python", "Deep Agents", "FastAPI", "PostgreSQL"],
    stats: {
      impact: "Agentic equity research"
    }
  },
  {
    kind: "repo",
    name: "MindSLM",
    description: "A privacy-centric framework for deploying small language models (SLMs) designed for mental health therapy applications. Includes training workflows using UnSloth, evaluation scripts with RougeL and BERTScore, and LLM-as-a-judge evaluation.",
    url: "https://github.com/therealcyberlord/MindSLM",
    icon: BrainCircuit,
    tags: ["Python", "PyTorch", "UnSloth", "Transformers"],
    stats: {
      impact: "Privacy-focused AI"
    }
  },
  {
    kind: "repo",
    name: "Human Detection in Video and Audio",
    description: "An ML for Child Rescue project that detects faces in video with DETR ResNet-50 and transcribes the audio track. Its custom pipeline pairs Whisper with Pyannote Audio and RoBERTa for diarized transcription with sentiment analysis.",
    url: "https://github.com/apoorvasaraswat5/HumanDetection",
    icon: Headphones,
    tags: ["Python", "FastAPI", "Next.js", "PyTorch", "Whisper"],
    stats: {
      impact: "ML for Social Good"
    }
  },
  {
    kind: "repo",
    name: "Hintings AI",
    description: "A RAG system for document Q&A with external API integrations for web search and image generation. Built with LangChain, Chroma, and NeMo Guardrails. Earned a Best Product nomination among all intern projects at AI Camp.",
    url: "https://github.com/tjpel/HinTinGs",
    icon: Bot,
    tags: ["Python", "LangChain", "Chroma", "NeMo Guardrails"],
    stats: {
      team: "Team of 4",
      impact: "Best Product Nomination"
    }
  },
  {
    kind: "repo",
    name: "PandasFlow",
    description: "A multi-step agent that answers questions over arbitrarily large CSV datasets. Instead of feeding tables into the model, it exposes controlled tools for filtering, aggregation, and correlation, so analysis scales past the context window without a code sandbox. Built on LlamaIndex Workflows.",
    url: "https://github.com/therealcyberlord/PandasFlow",
    icon: Database,
    tags: ["Python", "LlamaIndex", "Pandas", "LLM Agents"],
    stats: {
      impact: "Agentic data analysis"
    }
  },
];
