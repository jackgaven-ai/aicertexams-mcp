# aicertexams-mcp

[![jackgaven-ai/aicertexams-mcp MCP server](https://glama.ai/mcp/servers/jackgaven-ai/aicertexams-mcp/badges/score.svg)](https://glama.ai/mcp/servers/jackgaven-ai/aicertexams-mcp)

A lightweight [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server for **Anthropic Claude Certification** preparation (`CCAR-F`, `CCDV-F`, and `CCAR-P`), powered by [AI Cert Exams](https://aicertexams.com).

## Features

- **Certification Catalog (`list_claude_certifications`)**: Browse Claude certification tracks, target audiences, and difficulty levels.
- **Exam Blueprints (`get_exam_blueprint`)**: Inspect key exam domains, architectural focus areas, and study tips for `CCAR-F`, `CCDV-F`, and `CCAR-P`.
- **Practice Resources (`get_practice_resources`)**: Retrieve structured preparation checklists and mock exam links from [aicertexams.com](https://aicertexams.com).

## Installation & Usage

### Run with Node.js

```bash
git clone https://github.com/jackgaven-ai/aicertexams-mcp.git
cd aicertexams-mcp
npm install
npm start
```

### Claude Desktop / Cursor / MCP Client Config

```json
{
  "mcpServers": {
    "aicertexams": {
      "command": "node",
      "args": ["/path/to/aicertexams-mcp/src/index.js"]
    }
  }
}
```

## Available Tools

| Tool | Description | Parameters |
| --- | --- | --- |
| `list_claude_certifications` | List all supported Claude certification tracks | None |
| `get_exam_blueprint` | Get exam domains and study tips for a track | `code`: `CCAR-F` \| `CCDV-F` \| `CCAR-P` |
| `get_practice_resources` | Get preparation checklists and practice exam links | `code` (optional): `CCAR-F` \| `CCDV-F` \| `CCAR-P` |

## Glama Listing

You can also view this server on [Glama](https://glama.ai/mcp/servers/jackgaven-ai/aicertexams-mcp) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## License

MIT — see [LICENSE](./LICENSE).
