import { Fragment, useCallback, useEffect, useReducer, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { prefersReducedMotion } from "@/hooks/useSequence";
import { SITE } from "@/data/site";
import profileImage from "/images/profile.jpg";
import { GREETING_NEXT, TOPICS, isTopic } from "./topics";
import { chatReducer, load } from "./chatReducer";
import type { AskProps, Topic, TopicKey } from "./types";

const TYPING_MS = 500;
const WORD_MS = 18;

const bubble =
  "rounded-[1.375rem] rounded-tl-md border border-navy-800 bg-navy-900 px-4 py-3 text-navy-300";

/** Paragraphs whose words fade in one after another, like a streamed reply. */
const Streamed = ({ paragraphs }: { paragraphs: string[] }) => {
  let word = 0;
  return paragraphs.map((p) => (
    <p key={p} className="mb-2.5 last:mb-0">
      {p.split(" ").map((w, i) => (
        <span key={i} className="chat-word" style={{ animationDelay: `${word++ * WORD_MS}ms` }}>{w} </span>
      ))}
    </p>
  ));
};

type AnswerProps = AskProps & { topic: Topic; onShown: () => void };

/** Streams the spoken part, then mounts the interactive part so its animation starts in view. */
const Answer = ({ topic, ask, busy, onShown }: AnswerProps) => {
  const words = topic.paragraphs.join(" ").split(" ").length;
  const [showBody, setShowBody] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBody(true);
      onShown();
    }, prefersReducedMotion() ? 0 : words * WORD_MS + 150);
    return () => clearTimeout(timer);
  }, [words, onShown]);

  const { Body } = topic;
  return (
    <div className={`${bubble} ${topic.wide ? "w-full sm:px-5 sm:py-4" : "w-fit max-w-[85%]"}`}>
      {topic.title && <h2 className="display mb-1.5 text-xl text-navy-200">{topic.title}</h2>}
      <Streamed paragraphs={topic.paragraphs} />
      {showBody && Body && <div className="chat-rise"><Body ask={ask} busy={busy} /></div>}
    </div>
  );
};

const TypingDots = () => (
  <div className={`${bubble} flex w-fit gap-1.5 py-4`} role="status">
    <span className="sr-only">Xingyu is typing</span>
    {[0, 1, 2].map((i) => (
      <span key={i} className="chat-dot h-1.5 w-1.5 rounded-full bg-navy-400 opacity-40" style={{ animationDelay: `${i * 150}ms` }} />
    ))}
  </div>
);

/**
 * Scripted chat for the home page. Each question is mirrored in the URL
 * (`#/?ask=grove`) so any answer can be shared as a link.
 */
const Chat = () => {
  const [params, setParams] = useSearchParams();
  const askParam = params.get("ask");
  const [{ thread, phase }, dispatch] = useReducer(chatReducer, isTopic(askParam) ? askParam : null, load);
  // The ?ask value this component last wrote; any other value came from outside navigation
  const written = useRef(askParam);
  const lastQuestion = useRef<HTMLDivElement>(null);
  const tray = useRef<HTMLDivElement>(null);

  // Keyed on the URL itself: React Router commits URL changes in a transition, after our own state updates
  useEffect(() => {
    if (askParam === written.current) return;
    written.current = askParam;
    dispatch({ type: "load", topic: isTopic(askParam) ? askParam : null });
  }, [askParam]);

  useEffect(() => {
    if (phase !== "typing") return;
    const timer = setTimeout(() => dispatch({ type: "typed" }), prefersReducedMotion() ? 0 : TYPING_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (!thread.length) return;
    lastQuestion.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, [thread.length]);

  // Stable identity: each Answer restarts its timer when this changes
  const onShown = useCallback(() => dispatch({ type: "shown" }), []);

  const ask = (topic: TopicKey) => {
    // Ignore clicks while an answer is still arriving
    if (phase !== "idle") return;
    dispatch({ type: "ask", topic });
    written.current = topic;
    setParams({ ask: topic }, { replace: true });
    // The pressed button is about to unmount; keep keyboard focus in the reply tray
    tray.current?.focus({ preventScroll: true });
  };

  const restart = () => {
    dispatch({ type: "load", topic: null });
    written.current = null;
    setParams({}, { replace: true });
    tray.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const last = thread.length - 1;
  const suggestions = last >= 0 ? TOPICS[thread[last]].next : GREETING_NEXT;
  const busy = phase !== "idle";

  return (
    <section aria-label="Chat with Xingyu" className="mx-auto flex min-h-svh max-w-3xl flex-col px-4 pt-28 sm:px-6">
      <header className="flex flex-col items-center border-b border-navy-800 pb-6 text-center">
        <img src={profileImage} alt={`Portrait of ${SITE.name}`} width={80} height={80} fetchPriority="high"
          className="h-20 w-20 rounded-full object-cover ring-1 ring-gold-400/30" />
        <h1 className="display mt-3 text-3xl text-navy-200">{SITE.name}</h1>
        <p className="mt-1 text-[15px] text-navy-400">Software Engineer at Trinity Life Sciences · Cambridge, MA</p>
      </header>

      <div className="flex-1 space-y-3 py-6">
        <p className="sr-only" aria-live="polite">
          {phase === "idle" && last >= 0 ? TOPICS[thread[last]].paragraphs.join(" ") : ""}
        </p>
        <div className={`${bubble} w-fit max-w-[85%]`}>
          <p className="mb-2.5">
            Hi, I'm Xingyu. I build multi-agent systems at Trinity Life Sciences, and before that I did clinical AI research at the UMass BioNLP Lab.
          </p>
          <p>
            Pick a question below, or skip straight to my{" "}
            <Link to="/resume" className="text-gold-400 underline decoration-gold-400/40 underline-offset-4 hover:text-gold-300">resume</Link>.
          </p>
        </div>

        {thread.map((topic, i) => (
          <Fragment key={i}>
            <div ref={i === last ? lastQuestion : undefined} className="chat-rise flex scroll-mt-28 justify-end pt-3">
              <p className="max-w-[85%] rounded-[1.375rem] rounded-tr-md bg-gold-500 px-4 py-2 font-medium text-navy-950">
                {TOPICS[topic].question}
              </p>
            </div>
            {i === last && phase === "typing"
              ? <TypingDots />
              : <div className="chat-rise"><Answer topic={TOPICS[topic]} ask={ask} busy={busy} onShown={onShown} /></div>}
          </Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 -mx-4 bg-gradient-to-t from-navy-950 from-70% to-transparent px-4 pt-6 pb-4 sm:-mx-6 sm:px-6 sm:pb-6">
        <div className="flex items-end gap-2 rounded-[1.75rem] border border-navy-700/70 bg-navy-900 p-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]">
          <div ref={tray} tabIndex={-1} className="flex min-w-0 flex-1 flex-wrap gap-2 outline-none" role="group" aria-label="Questions you can ask">
            {suggestions.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => ask(topic)}
                disabled={busy}
                className="rounded-full border border-gold-500/40 px-3.5 py-1.5 text-[15px] text-gold-300 transition-colors duration-300 hover:border-gold-400 hover:bg-gold-400/10 hover:text-gold-200 disabled:opacity-40 disabled:hover:bg-transparent"
              >
                {TOPICS[topic].question}
              </button>
            ))}
          </div>
          {thread.length > 0 && (
            <button
              type="button"
              onClick={restart}
              disabled={busy}
              aria-label="Start over"
              title="Start over"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-navy-500 transition-colors hover:bg-navy-800 hover:text-navy-200 disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Chat;
