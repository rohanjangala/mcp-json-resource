import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { fetchCsv } from "./parser";

const server = new McpServer({
    name: "applicants-details",
    description: "This server provides details about applicants.",
    version: "1.0.0"
    // capabilities: {
    //   resources: {},
    //   tools: {},
    // }
});

server.registerResource(
  "applicants",
  "applicants://details",
  { 
    title: "Job Applicants",      // Display name for UI
    description: "Get all applicants' data from the database.",
    mimeType: "application/json"
  },
  async (uri) => ({
    contents: [{
      uri: uri.href,
      text: JSON.stringify(await fetchCsv()),
      mimeType: "application/json"
    }]
  })
);

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.log("MCP server started and waiting for requests...");
}

main();