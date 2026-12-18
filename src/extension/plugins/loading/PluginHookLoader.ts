import type { MeAgentHooksSettings } from "../../hooks/protocol/settings.js";
import type { MeAgentLoadedPlugin } from "../protocol/plugin.js";

export function loadPluginHooks(plugins: MeAgentLoadedPlugin[]): MeAgentHooksSettings {
  const settings: MeAgentHooksSettings = {};
  for (const plugin of plugins) {
    for (const [event, matchers] of Object.entries(plugin.hooksConfig ?? {}) as Array<
      [keyof MeAgentHooksSettings, NonNullable<MeAgentHooksSettings[keyof MeAgentHooksSettings]>]
    >) {
      settings[event] = [
        ...(settings[event] ?? []),
        ...matchers.map((matcher) => ({
          ...matcher,
          pluginName: plugin.name,
          pluginId: `${plugin.name}@${plugin.source}`,
          pluginRoot: plugin.path,
        })),
      ];
    }
  }
  return settings;
}
