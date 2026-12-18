export type MeAgentPermissionHookDecision =
  | {
      behavior: "allow";
      updatedInput?: Record<string, unknown>;
      updatedPermissions?: unknown[];
    }
  | {
      behavior: "deny";
      message?: string;
      interrupt?: boolean;
    };

export type MeAgentHookSpecificOutput = {
  hookEventName: string;
  additionalContext?: string;
  initialUserMessage?: string;
  watchPaths?: string[];
  permissionDecision?: "allow" | "deny" | "ask" | "passthrough";
  permissionDecisionReason?: string;
  updatedInput?: Record<string, unknown>;
  updatedMCPToolOutput?: unknown;
  decision?: MeAgentPermissionHookDecision;
  retry?: boolean;
  worktreePath?: string;
};

export type MeAgentHookSyncOutput = {
  type: "sync";
  continue?: boolean;
  suppressOutput?: boolean;
  stopReason?: string;
  decision?: "approve" | "block";
  reason?: string;
  systemMessage?: string;
  specific?: MeAgentHookSpecificOutput;
  raw?: unknown;
};

export type MeAgentHookAsyncOutput = {
  type: "async";
  raw?: unknown;
};

export type MeAgentHookOutput = MeAgentHookSyncOutput | MeAgentHookAsyncOutput;
