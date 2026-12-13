import Trinitylogo from "/images/logos/Trinity.jpeg";
import CICSlogo from "/images/logos/CICS.jpeg";
import AICampLogo from "/images/logos/AICamp.png";
import ACMMLLogo from "/images/logos/ACMML.jpeg";
import UMassLogo from "/images/logos/UMass.png";

export type ResumeExperience = {
  title: string;
  institution: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string[];
  logo: string;
  /** Logo ships with its own background, so render it edge to edge instead of on a white tile */
  logoFullBleed?: boolean;
}

export type EducationEntry = {
  degree: string;
  institution: string;
  graduationLabel: string;
  location: string;
  logo: string;
  bullets: string[];
};

export const educationData: EducationEntry[] = [
  {
    degree: "M.S. in Computer Science",
    institution: "University of Massachusetts Amherst",
    graduationLabel: "Graduated Dec 2024",
    location: "Amherst, MA",
    logo: UMassLogo,
    bullets: [
      "GPA: 3.86 / 4.0",
      "Relevant Coursework: Master's Project, Neural Networks, Intelligent Visual Computing, Software Engineering, Machine Learning, Algorithms for Data Science, Technical Project Management",
      "Extracurricular Activities: Vice President, UMass ACM Machine Learning Club",
    ]
  },
  {
    degree: "B.S. in Computer Science",
    institution: "University of Massachusetts Amherst",
    graduationLabel: "Graduated Dec 2023",
    location: "Amherst, MA",
    logo: UMassLogo,
    bullets: [
      "GPA: 3.76 / 4.0",
    ]
  }
];

export const resumeData: ResumeExperience[] = [
  {
    title: "Software Engineer II",
    institution: "Trinity Life Sciences",
    startDate: "2025-01",
    endDate: "Present",
    location: "Greater Boston, MA",
    description: [
      "Build a quantitative analytics platform from 0 to 1, generating six-figure revenue and cutting manual work on client deliverables by 40%",
      "Architect multi-agent systems using LangChain to synthesize slide decks, transcripts, crosstabs, and survey data into commercial insights for life sciences market research",
      "Own the agent orchestration layer for a new digital twins product simulating pharma audiences, building out Agent2Agent (A2A) support to integrate agents from other engineering teams",
      "Ship full-stack features (Node.js, React, PostgreSQL, AWS) for enterprise platforms used by 1,000+ monthly active users"
    ],
    logo: Trinitylogo,
    logoFullBleed: true
  },
  {
    title: "NLP Researcher",
    institution: "UMass BioNLP Lab",
    startDate: "2024-02",
    endDate: "2025-01",
    location: "Amherst, MA",
    description: [
      "Co-authored and presented MedQA-CS, a benchmark for evaluating LLMs via simulated clinical examinations (EACL 2026)",
      "Researched agentic design patterns (planning, reflection, GraphRAG) and test-time compute scaling, benchmarked across medical reasoning tasks of varying difficulty",
      "Curated a synthetic dataset to fine-tune Qwen/Llama as LLM-as-a-judge evaluators, achieving 93% agreement with experts on information gathering and physical exam sections"
    ],
    logo: CICSlogo
  },
  {
    title: "AI Engineer Intern (First Intern Hire)",
    institution: "Trinity Life Sciences",
    startDate: "2024-06",
    endDate: "2024-08",
    location: "Greater Boston, MA",
    description: [
      "Integrated OpenFDA as an external medical knowledge source into RAG pipelines, automating weekly updates via cron jobs",
      "Enhanced hybrid search to recognize industry terminology and synonyms using Weaviate and spaCy"
    ],
    logo: Trinitylogo,
    logoFullBleed: true
  },
  {
    title: "Undergraduate Course Assistant",
    institution: "Manning College of Information and Computer Sciences, UMass Amherst",
    startDate: "2023-02",
    endDate: "2023-12",
    location: "Amherst, MA",
    description: [
      "Supported course delivery by grading assignments while assisting professors with course material preparation",
      "Provided guidance to students in courses: CS 389 (Introduction to Machine Learning) and CS 383 (Artificial Intelligence)"
    ],
    logo: CICSlogo
  },
  {
    title: "Machine Learning Intern",
    institution: "AI Camp Inc. (Edtech Startup)",
    startDate: "2023-05",
    endDate: "2023-08",
    location: "Palo Alto, CA",
    description: [
      "Built a PoC RAG system for document question-answering (LangChain, Chroma, OpenAI API, NeMo Guardrails), earning a Best Product nomination out of 6 engineering teams"
    ],
    logo: AICampLogo
  },
  {
    title: "Vice President",
    institution: "UMass Machine Learning Club",
    startDate: "2021-05",
    endDate: "2023-07",
    location: "Amherst, MA",
    description: [
      "Organized events, workshops, and projects to foster a community of ML enthusiasts at UMass"
    ],
    logo: ACMMLLogo
  },
  {
    title: "Undergraduate Research Assistant",
    institution: "University of Massachusetts Amherst",
    startDate: "2021-09",
    endDate: "2022-01",
    location: "Amherst, MA",
    description: [
      "Conducted research on graph neural networks with the Zhou Lin Quantum Chemistry group",
      "Applied PyTorch Geometric to model molecular properties as part of the Zhou Lin Quantum Chemistry group"
    ],
    logo: UMassLogo
  }
];
