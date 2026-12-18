export class MeAgentLifecycleRuntimeError extends Error {
  readonly name = "MeAgentLifecycleRuntimeError";

  constructor(
    readonly code: "hook_blocked" | "hook_failed",
    message: string,
    readonly details?: Record<string, unknown>,
  ) {
    super(message);
  }
}
