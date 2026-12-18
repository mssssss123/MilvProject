import path from 'node:path';
import os from 'node:os';

export function computerUseDirectory(env = process.env) {
  if (env.MEAGENT_COMPUTER_USE_DIRECTORY) return path.resolve(env.MEAGENT_COMPUTER_USE_DIRECTORY);
  return path.join(path.resolve(env.MEAGENT_HOME || path.join(os.homedir(), '.meagent')), 'computer-use');
}

export function computerUseMcpConfigPath(env = process.env) {
  return env.MEAGENT_COMPUTER_USE_MCP_CONFIG || path.join(computerUseDirectory(env), 'mcp.json');
}
