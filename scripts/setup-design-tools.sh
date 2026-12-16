#!/usr/bin/env bash
set -euo pipefail

# Install Hallmark into this repository for Codex-compatible agent workflows.
# 21st MCP is configured in the root .mcp.json and completes OAuth on first use.
if ! command -v npx >/dev/null 2>&1; then
  echo "Node.js 18+ and npm/npx are required to install Hallmark." >&2
  exit 1
fi

npx --yes skills add nutlope/hallmark --agent codex

echo
echo "Hallmark skill installed in the local agent skills directory."
echo "Restart/reload your coding agent, then invoke: \$hallmark <design task>"
echo "The 21st MCP server is configured in .mcp.json; sign in when prompted."
