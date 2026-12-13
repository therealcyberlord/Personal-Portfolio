import type { TopicKey } from "./types";

export type Phase = "typing" | "answering" | "idle";
export type State = { thread: TopicKey[]; phase: Phase };
export type Action =
  | { type: "ask"; topic: TopicKey }
  | { type: "typed" }
  | { type: "shown" }
  | { type: "load"; topic: TopicKey | null };

export const load = (topic: TopicKey | null): State =>
  topic ? { thread: [topic], phase: "typing" } : { thread: [], phase: "idle" };

export const chatReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ask":
      return { thread: [...state.thread, action.topic], phase: "typing" };
    case "typed":
      return { ...state, phase: "answering" };
    case "shown":
      return { ...state, phase: "idle" };
    case "load":
      return load(action.topic);
  }
};
