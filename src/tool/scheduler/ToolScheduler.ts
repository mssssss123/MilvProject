import type { MeAgentToolResult } from "../protocol/result.js";
import type { MeAgentToolCall, MeAgentToolRuntimeContext } from "../protocol/types.js";

export type MeAgentToolScheduler = {
  executeAll(calls: MeAgentToolCall[], context: MeAgentToolRuntimeContext): Promise<MeAgentToolResult[]>;
};
