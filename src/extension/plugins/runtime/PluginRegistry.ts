import type { MeAgentLoadedPlugin } from "../protocol/plugin.js";

export class PluginRegistry {
  private readonly plugins = new Map<string, MeAgentLoadedPlugin>();

  replaceAll(plugins: MeAgentLoadedPlugin[]): void {
    this.plugins.clear();
    for (const plugin of plugins) {
      this.plugins.set(`${plugin.name}@${plugin.source}`, plugin);
    }
  }

  list(): MeAgentLoadedPlugin[] {
    return [...this.plugins.values()];
  }
}
