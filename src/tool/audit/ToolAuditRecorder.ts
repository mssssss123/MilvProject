import type { PermissionDecision, PermissionDecisionReason, PermissionMode } from "../../permission/index.js";
import type { MeAgentToolErrorCode } from "../protocol/errors.js";

export type MeAgentPermissionAuditRecord = {
  type: "permission";
  sessionId: string;
  turnId: string;
  toolCallId: string;
  toolName: string;
  mode: PermissionMode;
  decision: PermissionDecision["type"];
  review?: import("../../permission/review/ApprovalReviewer.js").ReviewRecord;
  reason: PermissionDecisionReason;
  createdAt: string;
};

export type MeAgentToolAuditRecord = {
  type: "tool";
  sessionId: string;
  turnId: string;
  toolCallId: string;
  toolName: string;
  status: "success" | "error";
  errorCode?: MeAgentToolErrorCode;
  startedAt: string;
  completedAt: string;
  durationMs: number;
};

export type MeAgentToolAuditRecorder = {
  recordPermission(record: MeAgentPermissionAuditRecord): void | Promise<void>;
  recordTool(record: MeAgentToolAuditRecord): void | Promise<void>;
};
