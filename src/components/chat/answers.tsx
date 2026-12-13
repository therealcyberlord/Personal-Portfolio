import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import useSequence from "@/hooks/useSequence";
import { projects } from "@/data/projects";
import { resumeData } from "@/data/resume";
import { SITE } from "@/data/site";
import type { AskProps } from "./types";

const Panel = ({ children }: { children: ReactNode }) => (
  <div className="mt-4 rounded-xl border border-navy-800 bg-navy-950/60 p-4 text-sm" aria-hidden="true">
    {children}
  </div>
);

const Note = ({ children }: { children: ReactNode }) => (
  <p className="mt-2 text-sm text-navy-500">{children}</p>
);

const mono = "font-mono text-[12.5px] leading-relaxed";

/** Tags and the outbound link for a project, read from the shared project data. */
const ProjectFooter = ({ name }: { name: string }) => {
  const project = projects.find((p) => p.name === name);
  if (!project) return null;
  const site = project.url.includes("kaggle.com") ? "Open on Kaggle" : "View on GitHub";
  return (
    <>
      {project.tags && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-navy-800 px-2 py-0.5 font-mono text-xs text-navy-300">{tag}</li>
          ))}
        </ul>
      )}
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 font-medium text-gold-400 hover:text-gold-300">
        {site}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </>
  );
};

/** One line of agent output: running with a caret, then marked done. */
const AgentLine = ({ text, state }: { text: string; state: "hidden" | "running" | "done" }) =>
  state === "hidden" ? null : (
    <div>
      <span className="text-navy-500">↳ </span>{text}{" "}
      {state === "running"
        ? <span className="text-navy-500">… <span className="chat-caret inline-block h-3.5 w-1.5 translate-y-0.5 bg-gold-300" /></span>
        : <span className="text-gold-300">done</span>}
    </div>
  );

const lineState = (i: number, step: number) => (step > i ? "done" : step === i ? "running" : "hidden");

const GROVE_LINES = [
  "planner · splitting into 3 tasks",
  "financials agent · reading SEC EDGAR 10-Ks",
  "market agent · 8 quarters of price data",
  "comparison agent · aligning fiscal years",
  "writing report · 14 citations",
];
const GROVE_STEPS = [500, 900, 700, 800, 600] as const;

export const GroveAnimation = () => {
  const step = useSequence(GROVE_STEPS);
  return (
    <>
      <div className={`mt-4 min-h-[11rem] rounded-xl border border-navy-800 bg-navy-950 p-4 text-navy-400 ${mono}`} aria-hidden="true">
        <div className="text-navy-200">› compare NVDA and AMD gross margins</div>
        {GROVE_LINES.map((line, i) => <AgentLine key={line} text={line} state={lineState(i, step)} />)}
        {step >= GROVE_LINES.length && <div className="text-gold-300">✓ report.md written</div>}
      </div>
      <ProjectFooter name="Grove" />
    </>
  );
};

const PF_STAGES = ["Setup", "Can I answer this?", "Pick columns", "Call tools", "Answer"];
const PF_COLUMNS = ["order_id", "date", "region", "customer", "order_value"];
const PF_PICKED = [1, 2, 4];
const PF_ROWS = [
  ["10421", "2024-03-02", "West", "Acme Co", "$92.10"],
  ["10422", "2023-11-18", "East", "Brightline", "$40.00"],
  ["10423", "2024-07-09", "West", "Northwind", "$76.30"],
  ["10424", "2024-01-21", "South", "Hooli", "$55.80"],
];
const PF_TOOLS = ["filter(date, year == 2024) → 812,340 rows", "group_by(region).mean(order_value)", "sort(desc).first()"];
// steps: 0 setup, 1 answerable, 2 columns, 3-5 tool calls, 6 answer, 7 finished
const PF_STEPS = [650, 650, 900, 450, 450, 650, 400] as const;
const pfStage = (step: number) => [0, 1, 2, 3, 3, 3, 4, 5][step];

const Stage = ({ label, state }: { label: string; state: "todo" | "on" | "done" }) => (
  <span className={`rounded-full px-2.5 py-0.5 text-xs transition-colors duration-300 ${
    state === "on" ? "bg-gold-500 text-navy-950 ring-4 ring-gold-500/20"
      : state === "done" ? "bg-gold-400/15 text-gold-200"
        : "bg-navy-800 text-navy-400"}`}>{label}</span>
);

export const PandasFlowAnimation = () => {
  const step = useSequence(PF_STEPS);
  const stage = pfStage(step);
  const picked = (c: number) => step >= 2 && PF_PICKED.includes(c);
  return (
    <>
      <Panel>
        <div className={`text-navy-300 ${mono}`}>› Which region had the highest average order in 2024?</div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PF_STAGES.map((s, i) => <Stage key={s} label={s} state={stage > i ? "done" : stage === i ? "on" : "todo"} />)}
        </div>
        <div tabIndex={-1} className="mt-3 overflow-x-auto rounded-lg bg-navy-900">
          <table className={`w-full ${mono} text-[11.5px]`}>
            <thead>
              <tr>{PF_COLUMNS.map((c, i) => (
                <th key={c} className={`border-b border-navy-800 px-2.5 py-1.5 text-left font-medium transition-colors duration-300 ${picked(i) ? "bg-gold-400/15 text-gold-300" : "text-navy-500"}`}>{c}</th>
              ))}</tr>
            </thead>
            <tbody>
              {PF_ROWS.map((row) => (
                <tr key={row[0]}>{row.map((v, i) => (
                  <td key={i} className={`whitespace-nowrap px-2.5 py-1 transition-colors duration-300 ${picked(i) ? "bg-gold-400/10 text-navy-200" : "text-navy-400"}`}>{v}</td>
                ))}</tr>
              ))}
              <tr><td colSpan={5} className="px-2.5 py-1 italic text-navy-500">… 1.2 million more rows the model never sees</td></tr>
            </tbody>
          </table>
        </div>
        <div className={`mt-3 min-h-[4.5rem] text-navy-300 ${mono}`}>
          {PF_TOOLS.slice(0, Math.max(0, step - 2)).map((t) => <div key={t} className="chat-rise"><span className="text-gold-300">↳ </span>{t}</div>)}
          {step >= 6 && (
            <div className="chat-rise mt-2 rounded-r-lg border-l-2 border-gold-400 bg-navy-900 px-3 py-2 font-serif text-[15px] text-navy-200">
              West, with an average order of $84.20
            </div>
          )}
        </div>
      </Panel>
      <Note>Example run on a sample sales file.</Note>
      <ProjectFooter name="PandasFlow" />
    </>
  );
};

const COVID_STEPS = [500, 500] as const;
const COVID_CURVE = "M10 125 C 60 122, 80 95, 110 100 S 160 120, 190 110 S 240 40, 270 60 S 320 115, 350 105 S 400 10, 430 25 S 480 110, 510 115";

export const CovidAnimation = () => {
  const step = useSequence(COVID_STEPS);
  const cell = (code: string, done: boolean) => (
    <div className={`flex items-center gap-3 rounded-md bg-navy-900 px-3 py-1.5 ${mono}`}>
      <span className="text-navy-500">In</span><span className="text-navy-300">{code}</span>
      {done && <span className="ml-auto text-gold-300">✓</span>}
    </div>
  );
  return (
    <>
      <Panel>
        <div className="space-y-1.5">
          {cell("df = load_jhu_daily_cases()", step >= 1)}
          {cell("plot_new_cases(df, smooth=7)", step >= 2)}
        </div>
        <svg viewBox="0 0 520 140" className="mt-2 w-full">
          <line x1="10" y1="125" x2="510" y2="125" className="stroke-navy-800" />
          {step >= 2 && <>
            <path d={`${COVID_CURVE} L510 125 L10 125 Z`} className="chat-rise fill-gold-400/10" />
            <path d={COVID_CURVE} pathLength={1} className="chat-draw fill-none stroke-gold-400" strokeWidth={2.5} />
          </>}
          {[["2020", 40], ["2021", 230], ["2022", 420]].map(([y, x]) => (
            <text key={y} x={x} y="138" className="fill-navy-500 font-serif text-[10px]">{y}</text>
          ))}
        </svg>
      </Panel>
      <dl className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-navy-800 bg-navy-800">
        {[["574K+", "views"], ["10K+", "forks"]].map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse bg-navy-950/80 px-3 py-2.5">
            <dt className="text-xs text-navy-500">{l}</dt>
            <dd className="display text-2xl text-navy-200"><AnimatedCounter value={v} /></dd>
          </div>
        ))}
        <div className="flex flex-col-reverse bg-navy-950/80 px-3 py-2.5"><dt className="text-xs text-navy-500">in Health</dt><dd className="display text-2xl text-navy-200">Top 1%</dd></div>
      </dl>
      <Note>The chart is illustrative; the notebook has the real data.</Note>
      <ProjectFooter name="COVID Exploratory Data Analysis" />
    </>
  );
};

// steps: 0 data, 1 fine-tune, 2-4 evaluation checks, 5 deploy
const MS_STEPS = [600, 1500, 350, 350, 450] as const;
const MS_CHECKS = ["ROUGE-L", "BERTScore", "Judge"];

export const MindSlmAnimation = () => {
  const step = useSequence(MS_STEPS);
  const stage = step <= 1 ? step : step <= 4 ? 2 : 3;
  const box = (i: number, title: string, body: ReactNode) => (
    <div className={`rounded-lg bg-navy-900 p-2.5 transition-[opacity,box-shadow] duration-300 ${stage === i ? "ring-2 ring-gold-400" : ""} ${stage >= i ? "opacity-100" : "opacity-40"}`}>
      <div className="text-[13px] font-medium text-navy-200">{title}</div>
      <div className="mt-0.5 text-xs leading-snug text-navy-400">{body}</div>
    </div>
  );
  return (
    <>
      <Panel>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {box(0, "Data", "Psych8k counseling conversations")}
          {box(1, "Fine-tune", <>Qwen2.5 with Unsloth
            <span className="mt-2 block h-1 overflow-hidden rounded bg-navy-800">
              <span className={`block h-full bg-gradient-to-r from-gold-600 to-gold-200 transition-[width] duration-[1400ms] ease-out ${stage >= 1 ? "w-full" : "w-0"}`} />
            </span></>)}
          {box(2, "Evaluate", <span className="mt-1 flex flex-wrap gap-1">
            {MS_CHECKS.map((c, i) => (
              <span key={c} className={`rounded px-1.5 py-px text-[11px] transition-colors duration-300 ${step >= 3 + i ? "bg-gold-400/15 text-gold-200" : "bg-navy-800 text-navy-500"}`}>
                {step >= 3 + i && "✓ "}{c}
              </span>
            ))}
          </span>)}
          {box(3, "Deploy", "Runs locally. Nothing leaves the device.")}
        </div>
        <svg viewBox="0 0 520 70" className="mt-3 w-full">
          {step >= 1 && <path d="M10 10 C 60 14, 80 40, 140 46 S 260 56, 330 58 S 460 61, 510 62" pathLength={1} className="chat-draw fill-none stroke-gold-300" strokeWidth={2} />}
          <text x="10" y="68" className="fill-navy-500 font-serif text-[10px]">training loss</text>
        </svg>
      </Panel>
      <ProjectFooter name="MindSLM" />
    </>
  );
};

// steps: 1-3 faces found, 4 waveform, 5 speakers
const HD_STEPS = [450, 450, 450, 400, 700] as const;
const HD_PEOPLE = [
  { left: "14%", scale: 1, time: "0:12", mark: "9%" },
  { left: "46%", scale: 0.8, time: "0:47", mark: "35%" },
  { left: "72%", scale: 1, time: "1:30", mark: "68%" },
];
const HD_WAVE = Array.from({ length: 48 }, (_, i) => ({
  h: 18 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 70),
  speaker: i >= 20 && i < 34 ? 2 : 1,
}));

export const HumanDetectionAnimation = () => {
  const step = useSequence(HD_STEPS);
  return (
    <>
      <Panel>
        <div className="relative h-40 overflow-hidden rounded-lg bg-gradient-to-b from-navy-800 to-navy-950">
          {HD_PEOPLE.map((p, i) => (
            <div key={p.time} className="absolute bottom-0 w-[16%] origin-bottom" style={{ left: p.left, transform: `scale(${p.scale})` }}>
              <div className="relative mx-auto mb-1 aspect-square w-[44%] rounded-full bg-navy-600">
                <div className={`absolute -inset-[7px] rounded border-2 border-gold-300 transition-[opacity,transform] duration-300 ${step > i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}>
                  <span className="absolute -top-5 -left-0.5 whitespace-nowrap rounded-sm bg-gold-300 px-1.5 text-[10px] font-semibold text-navy-950">face · {p.time}</span>
                </div>
              </div>
              <div className="h-16 rounded-t-[2rem] bg-navy-700" />
            </div>
          ))}
          <div className="chat-scan absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-transparent via-gold-300 to-transparent opacity-0" />
        </div>
        <div className="relative mt-2 h-6 rounded bg-navy-900">
          {HD_PEOPLE.map((p, i) => (
            <span key={p.time} className={`absolute top-1 rounded bg-gold-500 px-1.5 text-[10.5px] font-semibold text-navy-950 transition-[opacity,transform] duration-300 ${step > i ? "opacity-100" : "translate-y-1 opacity-0"}`} style={{ left: p.mark }}>{p.time}</span>
          ))}
        </div>
        <div className="mt-3 flex h-10 items-center gap-0.5">
          {HD_WAVE.map((b, i) => (
            <span key={i} className={`flex-1 rounded-sm transition-[transform,background-color] duration-500 ${step >= 4 ? (b.speaker === 1 ? "bg-gold-400" : "bg-navy-400") : "scale-y-[.15] bg-navy-800"}`} style={{ height: `${b.h}%`, transitionDelay: `${(i % 3) * 50}ms` }} />
          ))}
        </div>
        <div className={`mt-2 flex gap-4 text-xs text-navy-300 transition-opacity duration-500 ${step >= 5 ? "opacity-100" : "opacity-0"}`}>
          <span><span className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-gold-400" />Speaker 1 · calm</span>
          <span><span className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-navy-400" />Speaker 2 · upset</span>
        </div>
      </Panel>
      <ProjectFooter name="Human Detection in Video and Audio" />
    </>
  );
};

const HG_DOCS = [
  { title: "[1] Billing policy", text: "Annual plans can be refunded within 6 months, prorated…", hit: true },
  { title: "Onboarding guide", text: "Invite your team from the settings page…", hit: false },
  { title: "[2] Plans FAQ", text: "Prorated refunds are based on unused full months…", hit: true },
];
const HG_TOOLS = ["retrieve → 2 relevant passages", "math tool → $240 × 9 / 12 = $180", "guardrails → on topic, grounded in sources ✓"];
// steps: 1 scanning, 2 matches, 3-5 tool lines, 6 answer
const HG_STEPS = [300, 700, 550, 550, 550, 500] as const;

export const HintingsAnimation = () => {
  const step = useSequence(HG_STEPS);
  return (
    <>
      <Panel>
        <div className={`text-navy-300 ${mono}`}>› What's our refund window for annual plans, and how much is a refund on a $240 plan after 3 months?</div>
        <div className="mt-3 grid gap-1.5 sm:grid-cols-3">
          {HG_DOCS.map((d) => (
            <div key={d.title} className={`rounded-lg bg-navy-900 p-2.5 transition-[opacity,box-shadow] duration-300 ${
              step === 1 ? "ring-2 ring-navy-700" : step >= 2 ? (d.hit ? "ring-2 ring-gold-400" : "opacity-40") : ""}`}>
              <div className="text-xs font-medium text-navy-200">{d.title}</div>
              <div className="mt-0.5 text-[11.5px] leading-snug text-navy-400">{d.text}</div>
            </div>
          ))}
        </div>
        <div className={`mt-3 min-h-[4.5rem] text-navy-300 ${mono}`}>
          {HG_TOOLS.slice(0, Math.max(0, step - 2)).map((t) => <div key={t} className="chat-rise"><span className="text-gold-300">↳ </span>{t}</div>)}
          {step >= 6 && (
            <div className="chat-rise mt-2 rounded-r-lg border-l-2 border-gold-400 bg-navy-900 px-3 py-2 font-serif text-[15px] text-navy-200">
              Annual plans can be refunded within 6 months [1]. After 3 months, a $240 plan gets back $180 [2].
            </div>
          )}
        </div>
      </Panel>
      <Note>Example run on sample company documents.</Note>
      <ProjectFooter name="Hintings AI" />
    </>
  );
};

// Short bar labels and first-person summaries, keyed by the resume entry's title
const ROLE_STORY: Record<string, { label: string; story: string }> = {
  "Software Engineer II": { label: "Software Engineer II", story: "I built a quantitative analytics platform from scratch that now brings in six-figure revenue and cut manual work on client deliverables by 40%. Now I'm building multi-agent systems for market research and leading the user-facing features for a new digital twins product." },
  "NLP Researcher": { label: "NLP Researcher", story: "I co-authored MedQA-CS, a benchmark that tests LLMs in simulated clinical exams, which was accepted at EACL 2026. I also fine-tuned Qwen and Llama models as judges that agree with medical experts 93% of the time." },
  "AI Engineer Intern (First Intern Hire)": { label: "AI Engineer Intern", story: "I was Trinity's first intern hire. I wired OpenFDA into our RAG pipelines with weekly automatic updates, and taught hybrid search to understand industry jargon using Weaviate and spaCy." },
  "Undergraduate Course Assistant": { label: "Course Assistant", story: "I helped teach Intro to Machine Learning and Artificial Intelligence, grading and supporting students alongside the professors." },
  "Machine Learning Intern": { label: "ML Intern", story: "I built a RAG system for document Q&A with LangChain, Chroma and NeMo Guardrails, and our team was nominated for Best Product out of six teams." },
  "Vice President": { label: "Vice President, ML Club", story: "I helped run UMass's machine learning club for two years, organizing workshops, talks and student projects." },
  "Undergraduate Research Assistant": { label: "Undergraduate Research Assistant", story: "I joined the Zhou Lin quantum chemistry group to predict molecular properties with graph neural networks in PyTorch Geometric. It was my first taste of real research." },
};

const toYear = (value: string, end = false) => {
  if (value === "Present") {
    const now = new Date();
    return now.getFullYear() + (now.getMonth() + 1) / 12;
  }
  const [y, m] = value.split("-").map(Number);
  return y + (m - 1 + (end ? 1 : 0)) / 12;
};

export const ExperienceTimeline = () => {
  // Oldest first, so the bars read like a staircase toward today
  const roles = [...resumeData].reverse();
  const [selected, setSelected] = useState(roles.length - 1);
  const first = Math.floor(Math.min(...roles.map((r) => toYear(r.startDate))));
  const last = new Date().getFullYear() + 1;
  const pos = (year: number) => ((year - first) / (last - first)) * 100;
  const years = Array.from({ length: last - first }, (_, i) => first + i);
  const role = roles[selected];

  return (
    <>
      <div className="relative mt-4 h-5 border-b border-dashed border-navy-800 text-xs text-navy-500" aria-hidden="true">
        {years.map((y) => <span key={y} className="absolute" style={{ left: `${pos(y)}%` }}>{y}</span>)}
      </div>
      <ul className="mt-2 space-y-1">
        {roles.map((r, i) => {
          const start = pos(toYear(r.startDate));
          const end = pos(toYear(r.endDate, true));
          const labelLeft = end < 70;
          const on = i === selected;
          return (
            <li key={`${r.institution}-${r.startDate}`} className="relative h-7">
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={on}
                className="group absolute inset-0 w-full text-left text-[13px]"
              >
                <span className={`chat-grow absolute top-0.5 h-6 rounded-md transition-colors ${on ? "bg-gold-500" : "bg-navy-800 group-hover:bg-navy-700"}`} style={{ left: `${start}%`, width: `${Math.max(end - start, 1.5)}%`, animationDelay: `${i * 70}ms` }} />
                <span className={`absolute top-1 whitespace-nowrap transition-colors ${on ? "font-medium text-gold-300" : "text-navy-300 group-hover:text-gold-300"}`} style={labelLeft ? { left: `calc(${end}% + 8px)` } : { right: `calc(${100 - start}% + 8px)` }}>
                  {ROLE_STORY[r.title]?.label ?? r.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 rounded-xl border border-navy-800 bg-navy-950/60 p-4" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-medium text-navy-200">{role.title}</h3>
          <span className="text-sm text-navy-500">{role.startDate.slice(0, 4)} – {role.endDate === "Present" ? "now" : role.endDate.slice(0, 4)}</span>
        </div>
        <p className="text-sm text-navy-500">{role.institution}</p>
        <p className="mt-2 text-navy-300">{ROLE_STORY[role.title]?.story ?? role.description[0]}</p>
      </div>
      <Link to="/resume" className="mt-4 inline-flex items-center gap-1 font-medium text-gold-400 hover:text-gold-300">See the full resume</Link>
    </>
  );
};

const PICKS = [
  { topic: "grove", name: "Grove", line: "Agentic equity research", kind: "agents" },
  { topic: "pandasflow", name: "PandasFlow", line: "Agents over large CSVs", kind: "agents" },
  { topic: "hintings", name: "Hintings AI", line: "RAG, Best Product nominee", kind: "agents" },
  { topic: "mindslm", name: "MindSLM", line: "Small models for therapy", kind: "research" },
  { topic: "covid-visualization", name: "COVID-19 analysis", line: "574K views on Kaggle", kind: "data" },
  { topic: "humandet", name: "Human detection", line: "ML for Child Rescue", kind: "research" },
] as const;
const FILTERS = [["all", "All"], ["agents", "Agents"], ["research", "Research"], ["data", "Data"]] as const;

export const ProjectPicker = ({ ask, busy }: AskProps) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>("all");
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
        {FILTERS.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
            className={`rounded-full border px-3 py-0.5 text-sm transition-colors ${filter === key ? "border-gold-500 bg-gold-500 text-navy-950" : "border-navy-700 text-navy-300 hover:border-navy-600"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {PICKS.filter((p) => filter === "all" || p.kind === filter).map((p) => (
          <button key={p.topic} type="button" onClick={() => ask(p.topic)} disabled={busy}
            className="group rounded-xl border border-navy-800 bg-navy-950/60 px-4 py-3 text-left transition-[transform,background-color,border-color] duration-300 ease-spring hover:-translate-y-0.5 hover:border-navy-700 hover:bg-navy-800/60 disabled:pointer-events-none disabled:opacity-50">
            <span className="flex items-center justify-between font-medium text-navy-200">{p.name}<span className="text-sm text-gold-400 opacity-0 transition-opacity group-hover:opacity-100">Open</span></span>
            <span className="text-sm text-navy-500">{p.line}</span>
          </button>
        ))}
      </div>
      <Link to="/projects" className="mt-4 inline-flex items-center gap-1 font-medium text-gold-400 hover:text-gold-300">Browse all projects as a page</Link>
    </>
  );
};

const SKILL_GROUPS = [
  { title: "Languages", skills: ["Python", "TypeScript", "Java", "C/C++", "SQL"] },
  { title: "Frameworks and libraries", skills: ["React.js", "Node.js", "FastAPI", "Pandas", "Scikit-learn", "Pydantic"] },
  { title: "Databases and tools", skills: ["PostgreSQL", "AWS", "Git", "Sentry", "CI/CD", "Docker", "Redis"] },
  { title: "AI and ML", skills: ["LangChain", "Deep Agents", "LlamaIndex", "vLLM", "PyTorch", "Transformers"] },
];

export const SkillsList = () => {
  let n = 0;
  return (
    <div className="mt-4 space-y-3">
      {SKILL_GROUPS.map((g) => (
        <div key={g.title}>
          <h3 className="mb-1.5 text-sm text-navy-500">{g.title}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {g.skills.map((s) => (
              <li key={s} className="chat-rise rounded-md border border-navy-700 px-2 py-0.5 font-mono text-xs text-navy-300" style={{ animationDelay: `${n++ * 30}ms` }}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export const ResearchBody = () => (
  <>
    <a href="https://aclanthology.org/2026.eacl-long.292/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 font-medium text-gold-400 hover:text-gold-300">
      Read MedQA-CS on ACL Anthology<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
    <p className="mt-4 border-t border-navy-800 pt-3 text-navy-400">
      Earlier, I wrote{" "}
      <a href="https://medium.com/analytics-vidhya/denoising-autoencoder-on-colored-images-using-tensorflow-17bf63e19dad" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300">a tutorial on denoising autoencoders</a>{" "}
      for Analytics Vidhya in 2019.
    </p>
  </>
);

export const ContactBody = () => (
  <ul className="mt-3 space-y-1.5">
    <li><a href={`mailto:${SITE.email}`} className="text-gold-400 hover:text-gold-300">{SITE.email}</a></li>
    <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300">LinkedIn</a></li>
    <li><a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300">GitHub</a></li>
  </ul>
);
