import type { MeAgentLoadedPlugin } from "../protocol/plugin.js";

export function discoverBuiltinPlugins(plugins: MeAgentLoadedPlugin[] = []): MeAgentLoadedPlugin[] {
  return plugins.filter((plugin) => plugin.source === "builtin");
}
