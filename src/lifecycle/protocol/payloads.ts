import type { CanonicalMessage } from "../../model/index.js";
import type { MeAgentHookEvent } from "../../extension/hooks/protocol/events.js";
import type { MeAgentHookBaseInput } from "../../extension/hooks/protocol/input.js";
import type { MeAgentHookEffect, MeAgentLifecycleError } from "./effects.js";

export type LifecycleDispatchInput = {
  event: MeAgentHookEvent;
  baseInput: MeAgentHookBaseInput;
  payload?: Record<string, unknown>;
  matchQuery?: string;
  signal?: AbortSignal;
  env?: NodeJS.ProcessEnv;
  resolveCommandEnv?: () => Promise<NodeJS.ProcessEnv>;
};

export type LifecycleDispatchResult = {
  effects: MeAgentHookEffect[];
  messages: CanonicalMessage[];
  events: unknown[];
  blockingErrors: MeAgentLifecycleError[];
  nonBlockingErrors: MeAgentLifecycleError[];
};

export function emptyLifecycleDispatchResult(): LifecycleDispatchResult {
  return {
    effects: [],
    messages: [],
    events: [],
    blockingErrors: [],
    nonBlockingErrors: [],
  };
}
