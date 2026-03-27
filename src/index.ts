#!/usr/bin/env node

/**
 * Enchant MCP — Transforms flat UIs into premium, animated interfaces.
 *
 * Tools:
 *   scan_page       — Analyze a page and propose enhancements
 *   enchant         — Generate code for approved enhancements
 *   browse_patterns — Search the animation pattern library
 */

import { createEnchantServer } from './server.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { closeBrowser } from './utils/browser.js';

async function main(): Promise<void> {
  const server = createEnchantServer();
  const transport = new StdioServerTransport();

  // Clean up browser on shutdown
  process.on('SIGINT', async () => {
    await closeBrowser();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    await closeBrowser();
    process.exit(0);
  });

  await server.connect(transport);
  console.error('Enchant MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error starting Enchant MCP:', error);
  process.exit(1);
});
