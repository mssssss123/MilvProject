import type { MeAgentToolResult } from "../protocol/result.js";
import type { MeAgentToolCall, MeAgentToolRuntimeContext } from "../protocol/types.js";
import type { ToolRuntime } from "../execution/ToolRuntime.js";
import type { MeAgentToolScheduler } from "./ToolScheduler.js";

export class SequentialToolScheduler implements MeAgentToolScheduler {
  constructor(private readonly runtime: ToolRuntime) {}

  async executeAll(
    calls: MeAgentToolCall[],
    context: MeAgentToolRuntimeContext,
  ): Promise<MeAgentToolResult[]> {
    const results: MeAgentToolResult[] = [];
    for (const call of calls) {
      results.push(await this.runtime.execute(call, context));
    }
    return results;
  }
}
