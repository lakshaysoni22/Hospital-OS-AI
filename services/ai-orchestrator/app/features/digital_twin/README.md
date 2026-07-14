# Digital Twin AI Orchestration Architecture

The Digital Twin has a dedicated AI orchestration boundary for future LangGraph, MCP, and RAG workflows.

This folder is a placeholder only. It contains no agents, prompts, graph nodes, tools, retrieval code, or operational logic.

Future responsibilities:

- `graphs/`: Digital Twin-specific LangGraph workflows.
- `mcp/`: MCP tool adapters for Digital Twin operations.
- `rag/`: retrieval interfaces for operational context.
- `tools/`: backend-approved tools callable by agents.

Rules:

- Agents must not invent operational truth.
- Agent outputs must be grounded in backend contracts, approved tools, or retrieval sources.
- Backend services remain the authority for business decisions.

