import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema
} from '@modelcontextprotocol/sdk/types.js';

export function createMcpServer(): Server {
  const mcpServer = new Server(
    {
      name: 'hello-mcp-server',
      version: '1.0.0'
    },
    {
      capabilities: {
        tools: {}
      }
    }
  );

  mcpServer.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'hello',
      description: 'A test tool that says hello',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Optional name to include in the greeting'
          }
        },
        additionalProperties: false
      }
    }
  ]
}));

  mcpServer.setRequestHandler(CallToolRequestSchema, async request => {
    if (request.params.name !== 'hello') {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Unknown tool: ${request.params.name}`
          }
        ]
      };
    }

    const rawName = request.params.arguments?.name;
    const name =
      typeof rawName === 'string' && rawName.trim().length > 0
        ? rawName.trim()
        : '(no name provided)';

    return {
      content: [
        {
          type: 'text',
          text: `Hello from MCP Server! 👋 This proves the MCP → Copilot Studio → M365 path works. You said: ${name}`
        }
      ]
    };
  });

  return mcpServer;
}

export const mcpServer = createMcpServer();
