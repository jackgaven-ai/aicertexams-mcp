#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const CERTIFICATIONS = {
  "CCAR-F": {
    code: "CCAR-F",
    name: "Claude Certified Architect – Foundations",
    level: "Foundations",
    audience: "Solution architects, technical leads, and AI engineers designing Claude-based systems",
    focus: [
      "Agentic workflows and multi-turn orchestration",
      "Tool use design, structured outputs, and validation",
      "Context management, prompt caching, and compaction strategies",
      "Claude Code & Agent SDK architectural trade-offs",
      "Reliability, latency, cost, and safety guardrails"
    ],
    practiceUrl: "https://aicertexams.com",
    studyTips: [
      "Focus on architectural trade-offs in scenario stems rather than memorizing API syntax.",
      "Review prompt caching boundaries and when to use subagents vs. context compaction.",
      "Practice distinguishing deterministic validation from LLM-based judgment."
    ]
  },
  "CCDV-F": {
    code: "CCDV-F",
    name: "Claude Certified Developer – Foundations",
    level: "Foundations",
    audience: "Application developers building production integrations with the Anthropic API and Claude SDKs",
    focus: [
      "Messages API, streaming, and error handling",
      "Tool definitions, tool_choice, and JSON schema outputs",
      "Prompt engineering, system prompts, and evaluation loops",
      "Token budgeting, batching, and rate-limit resilience",
      "Security, prompt injection mitigation, and least-privilege tool scoping"
    ],
    practiceUrl: "https://aicertexams.com",
    studyTips: [
      "Master tool_use round-trips and handling tool_result errors gracefully.",
      "Understand structured output enforcement and schema design.",
      "Practice timed scenario questions to spot subtle API and safety constraints."
    ]
  },
  "CCAR-P": {
    code: "CCAR-P",
    name: "Claude Certified Architect – Professional",
    level: "Professional",
    audience: "Senior architects designing enterprise-scale multi-agent and production Claude platforms",
    focus: [
      "Enterprise multi-agent topologies and state isolation",
      "High-throughput caching, routing, and model tiering",
      "Compliance, auditability, and human-in-the-loop approval gates",
      "Complex failure recovery, observability, and evaluation pipelines"
    ],
    practiceUrl: "https://aicertexams.com",
    studyTips: [
      "Expect deep multi-constraint scenarios combining cost, compliance, and reliability.",
      "Know when to isolate subagents vs. share context across workflows.",
      "Review enterprise security boundaries and deterministic policy enforcement."
    ]
  }
};

const server = new McpServer({
  name: "aicertexams-mcp",
  version: "1.0.0"
});

server.registerTool(
  "list_claude_certifications",
  {
    title: "List Claude Certifications",
    description: "List supported Anthropic Claude certification tracks (CCAR-F, CCDV-F, CCAR-P) with target audience and practice links.",
    inputSchema: {}
  },
  async () => {
    const items = Object.values(CERTIFICATIONS).map((cert) => ({
      code: cert.code,
      name: cert.name,
      level: cert.level,
      audience: cert.audience,
      practiceUrl: cert.practiceUrl
    }));
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(items, null, 2)
        }
      ]
    };
  }
);

server.registerTool(
  "get_exam_blueprint",
  {
    title: "Get Exam Blueprint",
    description: "Get the exam focus areas, study tips, and preparation guidance for a specific Claude certification code.",
    inputSchema: {
      code: z.enum(["CCAR-F", "CCDV-F", "CCAR-P"]).describe("Certification code: CCAR-F, CCDV-F, or CCAR-P")
    }
  },
  async ({ code }) => {
    const cert = CERTIFICATIONS[code];
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(cert, null, 2)
        }
      ]
    };
  }
);

server.registerTool(
  "get_practice_resources",
  {
    title: "Get Practice Resources",
    description: "Get structured study checklist and mock exam resources from aicertexams.com for a certification track.",
    inputSchema: {
      code: z.enum(["CCAR-F", "CCDV-F", "CCAR-P"]).optional().describe("Optional certification code to filter resources")
    }
  },
  async ({ code }) => {
    const selected = code ? [CERTIFICATIONS[code]] : Object.values(CERTIFICATIONS);
    const result = {
      platform: "AI Cert Exams",
      url: "https://aicertexams.com",
      tracks: selected.map((c) => ({
        code: c.code,
        name: c.name,
        studyTips: c.studyTips,
        practiceUrl: c.practiceUrl
      }))
    };
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
