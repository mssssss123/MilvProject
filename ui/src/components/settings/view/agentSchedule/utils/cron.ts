import type { MeAgentConfig } from "../../modelPool/types";

export function isCronConfigEnabled(config: MeAgentConfig): boolean {
  return config.cron?.enabled !== false;
}
