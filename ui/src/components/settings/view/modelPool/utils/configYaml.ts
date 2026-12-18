import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import type { MeAgentConfig } from "../types";

export function safeParseYaml(text: string): MeAgentConfig | null {
  try {
    const value = parseYaml(text);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value as MeAgentConfig;
    }
    return null;
  } catch {
    return null;
  }
}

export function configToYamlString(config: MeAgentConfig): string {
  return stringifyYaml(config, { indent: 2, lineWidth: 0 });
}
