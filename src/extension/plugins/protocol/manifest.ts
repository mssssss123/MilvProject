import type { MeAgentHooksSettings } from "../../hooks/protocol/settings.js";

export type MeAgentPluginManifest = {
  name: string;
  version?: string;
  description?: string;
  commands?: string | string[];
  agents?: string | string[];
  skills?: string | string[];
  hooks?: string | MeAgentHooksSettings;
  mcpServers?: Record<string, unknown>;
  lspServers?: Record<string, unknown>;
  outputStyles?: string | string[];
  marketplace?: MeAgentMarketplaceReference;
  mcpb?: string;
  settings?: Record<string, unknown>;
};

export type MeAgentMarketplaceReference = {
  name: string;
  plugin: string;
  version?: string;
  source?: "marketplace" | "git" | "zip" | "mcpb";
  url?: string;
};
