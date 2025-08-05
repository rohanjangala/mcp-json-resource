"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const parser_1 = require("./parser");
const server = new mcp_js_1.McpServer({
    name: "applicants-details",
    description: "This server provides details about applicants.",
    version: "1.0.0"
    // capabilities: {
    //   resources: {},
    //   tools: {},
    // }
});
server.registerResource("applicants", "applicants://details", {
    title: "Job Applicants", // Display name for UI
    description: "Get all applicants' data from the database.",
    mimeType: "application/json"
}, async (uri) => ({
    contents: [{
            uri: uri.href,
            text: JSON.stringify(await (0, parser_1.fetchCsv)()),
            mimeType: "application/json"
        }]
}));
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.log("MCP server started and waiting for requests...");
}
main();
