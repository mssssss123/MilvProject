import type { MeAgentMarketplaceReference } from "./manifest.js";

export type MeAgentPluginMarketplaceStatus = "resolved" | "deferred";

export type MeAgentMarketplaceResolution = {
  status: MeAgentPluginMarketplaceStatus;
  reference: MeAgentMarketplaceReference;
  reason?: string;
};

export function resolveMarketplaceReference(reference: MeAgentMarketplaceReference): MeAgentMarketplaceResolution {
  if (reference.source === "git" || reference.source === "zip" || reference.source === "mcpb") {
    return {
      status: "deferred",
      reference,
      reason: `${reference.source} installation is not implemented in the local runtime.`,
    };
  }
  return { status: "resolved", reference };
}
