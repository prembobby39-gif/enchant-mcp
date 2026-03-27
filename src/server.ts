/**
 * Enchant MCP Server — tool registration and request routing.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { handleScan } from './tools/scan.js';
import { handleBrowse } from './tools/browse.js';
import { handleEnchant } from './tools/enchant.js';

export function createEnchantServer(): McpServer {
  const server = new McpServer({
    name: 'enchant-mcp',
    version: '1.0.0',
  });

  // ─── scan_page ──────────────────────────────────────────────────────────────

  server.tool(
    'scan_page',
    'Analyze a live web page to identify UI components (hero, cards, nav, CTA, etc.) and propose premium animation enhancements. Returns a screenshot + enhancement proposals with scoring. Use this first before enchanting.',
    {
      url: z.string().url().describe('URL of the page to analyze (e.g., http://localhost:3000)'),
      viewport: z.object({
        width: z.number().default(1440),
        height: z.number().default(900),
      }).optional().describe('Viewport dimensions for the scan'),
    },
    async ({ url, viewport }) => {
      return await handleScan({ url, viewport });
    },
  );

  // ─── enchant ────────────────────────────────────────────────────────────────

  server.tool(
    'enchant',
    'Generate code changes for approved animation enhancements. Returns component code, dependency install commands, and step-by-step instructions for applying enhancements. Use scan_page first to get proposals, then call this with the approved ones.',
    {
      enhancements: z.array(z.object({
        componentSelector: z.string().describe('CSS selector of the target element'),
        componentType: z.string().describe('Component type (hero, card, nav, cta, etc.)'),
        patternId: z.string().describe('Pattern ID from the proposal (e.g., text/character-reveal)'),
      })).describe('List of approved enhancements to apply'),
      targetDirectory: z.string().optional().describe('Project source directory for component files'),
    },
    async ({ enhancements, targetDirectory }) => {
      return await handleEnchant({ enhancements, targetDirectory });
    },
  );

  // ─── browse_patterns ────────────────────────────────────────────────────────

  server.tool(
    'browse_patterns',
    'Search and browse the curated animation pattern library. Filter by category (scroll, text, hover, background, micro), component context (hero, card, nav), or impact level.',
    {
      query: z.string().optional().describe('Search term (e.g., "parallax", "hover", "text animation")'),
      category: z.enum(['scroll', 'text', 'hover', 'background', 'threed', 'transition', 'micro'])
        .optional().describe('Filter by animation category'),
      context: z.enum([
        'hero', 'nav', 'card', 'cta', 'footer', 'heading', 'list',
        'image', 'section', 'pricing', 'features', 'testimonials', 'form', 'stats',
      ]).optional().describe('Filter by which UI component type the pattern fits'),
      impactLevel: z.number().min(1).max(5).optional()
        .describe('Minimum impact level (1=subtle, 5=dramatic)'),
      limit: z.number().min(1).max(50).default(20).optional()
        .describe('Maximum number of results to return'),
    },
    async ({ query, category, context, impactLevel, limit }) => {
      return await handleBrowse({ query, category, context, impactLevel, limit });
    },
  );

  return server;
}
