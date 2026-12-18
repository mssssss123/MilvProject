export type MeAgentToolInputSchema = {
  type: "object";
  properties?: Record<string, MeAgentJsonSchema>;
  required?: string[];
  additionalProperties?: boolean;
  [key: string]: unknown;
};

export type MeAgentJsonSchema = {
  type?: string | string[];
  properties?: Record<string, MeAgentJsonSchema>;
  required?: string[];
  additionalProperties?: boolean;
  items?: MeAgentJsonSchema;
  enum?: unknown[];
  [key: string]: unknown;
};

export type MeAgentToolValidationIssue = {
  path: string;
  code: "required" | "unknown_property" | "invalid_type" | "invalid_enum" | "invalid_schema";
  message: string;
};

export type MeAgentToolValidationResult =
  | { ok: true; input: unknown }
  | { ok: false; issues: MeAgentToolValidationIssue[] };
