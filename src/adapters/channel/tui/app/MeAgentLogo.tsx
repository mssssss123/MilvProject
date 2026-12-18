import React from "react";
import { Box, Text, useStdout } from "ink";
import { meAgentDarkBlueTheme } from "./theme.js";

const ANSI_SHADOW_LOGO = [
  "███╗   ███╗███████╗ █████╗  ██████╗ ███████╗███╗   ██╗████████╗",
  "████╗ ████║██╔════╝██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝",
  "██╔████╔██║█████╗  ███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ",
  "██║╚██╔╝██║██╔══╝  ██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ",
  "██║ ╚═╝ ██║███████╗██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ",
  "╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ",
];

const ME_WIDTH = 19;
// Border, padding and margins on the welcome card.
const ANSI_SHADOW_MIN_TERMINAL_COLS = ANSI_SHADOW_LOGO[0].length + 8;
const STANDARD_LOGO = ["MeAgent"];

export function MeAgentLogo({ tagline }: { tagline?: string } = {}): React.ReactNode {
  const { stdout } = useStdout();
  const cols = stdout?.columns ?? 80;
  const useShadow = cols >= ANSI_SHADOW_MIN_TERMINAL_COLS;

  return (
    <Box flexDirection="column">
      {useShadow
        ? ANSI_SHADOW_LOGO.map((line, index) => {
            const me = line.slice(0, ME_WIDTH);
            const agent = line.slice(ME_WIDTH);
            return (
              <Text key={index}>
                <Text color={meAgentDarkBlueTheme.brand} bold>
                  {me}
                </Text>
                <Text color={meAgentDarkBlueTheme.brandAccent} bold>
                  {agent}
                </Text>
              </Text>
            );
          })
        : STANDARD_LOGO.map((line, index) => (
            <Text key={index} color={meAgentDarkBlueTheme.brandAccent} bold>
              {line}
            </Text>
          ))}
      {tagline ? (
        <Box marginTop={1}>
          <Text color={meAgentDarkBlueTheme.brandAccent} bold>
            {"↗  "}
          </Text>
          <Text color={meAgentDarkBlueTheme.subtle}>{tagline}</Text>
        </Box>
      ) : null}
    </Box>
  );
}

export function CondensedLogo(): React.ReactNode {
  return (
    <Text>
      <Text color={meAgentDarkBlueTheme.brand} bold>
        Me
      </Text>
      <Text color={meAgentDarkBlueTheme.brandAccent} bold>
        Agent
      </Text>
      <Text color={meAgentDarkBlueTheme.brandAccent}> ↗</Text>
    </Text>
  );
}
