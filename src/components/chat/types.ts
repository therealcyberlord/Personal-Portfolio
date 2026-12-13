import type { ComponentType } from "react";

export type TopicKey =
  | "now" | "experience" | "skills" | "education" | "projects" | "research" | "contact"
  | "grove" | "pandasflow" | "covid-visualization" | "mindslm" | "humandet" | "hintings";

export type AskProps = { ask: (topic: TopicKey) => void; busy: boolean };

export type Topic = {
  /** The visitor's question, shown on the button and in their bubble */
  question: string;
  title?: string;
  /** Spoken paragraphs; these stream in word by word */
  paragraphs: string[];
  Body?: ComponentType<AskProps>;
  /** Use the full column width (for answers with visuals) */
  wide?: boolean;
  next: TopicKey[];
};
