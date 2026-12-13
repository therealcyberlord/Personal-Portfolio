import {
  ContactBody, CovidAnimation, ExperienceTimeline, GroveAnimation, HintingsAnimation, HumanDetectionAnimation,
  MindSlmAnimation, PandasFlowAnimation, ProjectPicker, ResearchBody, SkillsList,
} from "./answers";
import type { Topic, TopicKey } from "./types";

export const GREETING_NEXT: TopicKey[] = ["now", "grove", "experience", "skills", "research"];

export const TOPICS: Record<TopicKey, Topic> = {
  now: {
    question: "What are you working on now?",
    paragraphs: [
      "Right now I'm building multi-agent systems for life sciences market research at Trinity Life Sciences. I'm also leading development of the user-facing features for a new digital twins product.",
      "Outside of work, I like to tinker with side projects, whether that's building AI agents, working on this portfolio, or trying something completely new.",
    ],
    next: ["experience", "skills", "grove"],
  },
  experience: {
    question: "Your experience",
    paragraphs: ["Here's a timeline of my career so far. Click any bar to hear about that role."],
    Body: ExperienceTimeline,
    wide: true,
    next: ["now", "education", "skills", "projects"],
  },
  skills: {
    question: "What's your tech stack?",
    paragraphs: ["Mostly Python and TypeScript. I'm comfortable across the full stack. On the AI side, I use LangChain and Deep Agents day to day, and PyTorch and Hugging Face Transformers when I'm training models."],
    Body: SkillsList,
    wide: true,
    next: ["projects", "experience", "contact"],
  },
  education: {
    question: "Where did you study?",
    paragraphs: [
      "I did both my bachelor's and my master's in computer science at UMass Amherst. I was in the accelerated master's program, so I finished undergrad in December 2023 and the master's just a year later.",
      "The master's is where I went deep on neural networks, visual computing and machine learning. Before that, a lot of my undergrad went into the machine learning club, which I helped run as vice president.",
    ],
    next: ["experience", "research"],
  },
  projects: {
    question: "Show me your projects",
    paragraphs: ["Here are some things I've built. Filter by type, or open one to see it in action."],
    Body: ProjectPicker,
    wide: true,
    next: ["grove", "research", "contact"],
  },
  research: {
    question: "Your research",
    title: "MedQA-CS: benchmarking LLMs' clinical skills",
    paragraphs: ["This paper was accepted at the EACL 2026 main conference. Instead of multiple-choice questions, it tests LLMs in simulated patient encounters, the same way medical students are examined."],
    Body: ResearchBody,
    next: ["mindslm", "experience", "contact"],
  },
  contact: {
    question: "How do I reach you?",
    paragraphs: ["Email is the best way to reach me, but I'm also on LinkedIn and GitHub."],
    Body: ContactBody,
    next: ["now", "projects"],
  },
  grove: {
    question: "Show me Grove",
    title: "Grove",
    paragraphs: ["This is a terminal workbench I built for stock research. It hands your question to specialist subagents, then writes a report where every claim cites its source."],
    Body: GroveAnimation,
    wide: true,
    next: ["pandasflow", "projects", "now"],
  },
  pandasflow: {
    question: "Tell me about PandasFlow",
    title: "PandasFlow",
    paragraphs: ["This is an agent I built to answer questions about spreadsheets of any size. Instead of pasting the data into the model, it picks the columns that matter and calls tools to filter and aggregate, so it works on files far bigger than the context window."],
    Body: PandasFlowAnimation,
    wide: true,
    next: ["grove", "hintings", "projects"],
  },
  "covid-visualization": {
    question: "The COVID notebook",
    title: "COVID-19 data analysis",
    paragraphs: ["I started this notebook in my senior year of high school to make sense of the pandemic with public data, and kept expanding it through college. It became one of the most popular notebooks in Kaggle's health category."],
    Body: CovidAnimation,
    wide: true,
    next: ["projects", "research"],
  },
  mindslm: {
    question: "What's MindSLM?",
    title: "MindSLM",
    paragraphs: ["Therapy conversations are about as private as data gets, so sending them to a cloud model isn't ideal. With MindSLM, I fine-tuned small language models that are good enough for mental health support but small enough to run on your own device."],
    Body: MindSlmAnimation,
    wide: true,
    next: ["research", "projects"],
  },
  humandet: {
    question: "Human detection project",
    title: "Human detection in video and audio",
    paragraphs: ["Our team of six built this for ML for Child Rescue to help investigators get through hours of footage. It finds everyone who appears, makes a thumbnail of each face with timestamps, and transcribes the audio with who said what and how they said it."],
    Body: HumanDetectionAnimation,
    wide: true,
    next: ["projects"],
  },
  hintings: {
    question: "Hintings AI",
    title: "Hintings AI",
    paragraphs: ["I was the ML engineer on a team of four at AI Camp Inc. (an ed-tech startup), and this is the document Q&A assistant we built. It answers from your documents, uses web search or a calculator when it needs to, and checks every answer with NVIDIA's NeMo Guardrails so it stays on topic. It was nominated for Best Product."],
    Body: HintingsAnimation,
    wide: true,
    next: ["grove", "projects"],
  },
};

export const isTopic = (value: string | null): value is TopicKey =>
  value !== null && Object.prototype.hasOwnProperty.call(TOPICS, value);
