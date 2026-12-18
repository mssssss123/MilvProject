import type { MeAgentHookEvent } from "../protocol/events.js";

export type MeAgentHookExecutionEvent =
  | {
      type: "started";
      hookName: string;
      hookEvent: MeAgentHookEvent;
    }
  | {
      type: "response";
      hookName: string;
      hookEvent: MeAgentHookEvent;
      stdout: string;
      stderr: string;
      exitCode?: number;
      outcome: "success" | "blocking" | "non_blocking_error" | "cancelled" | "timeout";
    };

export type MeAgentHookExecutionEventHandler = (event: MeAgentHookExecutionEvent) => void;

export class HookExecutionEventBus {
  private handlers = new Set<MeAgentHookExecutionEventHandler>();

  subscribe(handler: MeAgentHookExecutionEventHandler): () => void {
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }

  emit(event: MeAgentHookExecutionEvent): void {
    for (const handler of this.handlers) {
      handler(event);
    }
  }
}
