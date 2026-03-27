/**
 * scan_page tool — Analyzes a live page and identifies enhancement opportunities.
 * Returns: screenshot + detected components + enhancement proposals.
 */

import { scanPage } from '../analyzer/page-scanner.js';
import { detectComponents } from '../analyzer/component-detector.js';
import { mapEnhancements } from '../analyzer/opportunity-mapper.js';
import { createMixedResponse, createErrorResponse, type ToolResult } from '../utils/responses.js';
import type { EnhancementProposal } from '../patterns/types.js';

interface ScanInput {
  url: string;
  viewport?: { width: number; height: number };
}

function formatProposals(proposals: readonly EnhancementProposal[]): string {
  if (proposals.length === 0) {
    return 'No enhancement opportunities identified. The page may use dynamic rendering — try waiting for it to fully load.';
  }

  const lines: string[] = [
    '# Enchant — Enhancement Proposals\n',
    `Found **${proposals.length} components** that can be enhanced:\n`,
  ];

  for (let i = 0; i < proposals.length; i++) {
    const proposal = proposals[i]!;
    const comp = proposal.component;

    lines.push(`## ${i + 1}. ${comp.type.toUpperCase()} — \`${comp.tag}\``);
    lines.push(`   Selector: \`${comp.selector}\``);
    lines.push(`   Content: "${comp.textContent.slice(0, 60)}${comp.textContent.length > 60 ? '...' : ''}"`);
    lines.push(`   Confidence: ${Math.round(comp.confidence * 100)}%`);
    lines.push('');

    lines.push('   Suggested enhancements:');
    for (const match of proposal.patterns) {
      const stars = '★'.repeat(match.pattern.impactLevel) + '☆'.repeat(5 - match.pattern.impactLevel);
      lines.push(`   - **${match.pattern.name}** [${stars}] (score: ${match.score})`);
      lines.push(`     ${match.reason}`);
      lines.push(`     Pattern ID: \`${match.pattern.id}\``);
      lines.push(`     Dependencies: ${match.pattern.dependencies.length > 0 ? match.pattern.dependencies.map((d) => d.name).join(', ') : 'none (CSS only)'}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('To apply enhancements, tell me which ones you want and I\'ll use the `enchant` tool to generate the code changes.');
  lines.push('You can say "apply all", pick specific numbers, or skip specific ones.');

  return lines.join('\n');
}

export async function handleScan(input: ScanInput): Promise<ToolResult> {
  try {
    // 1. Scan the page
    const scanResult = await scanPage(input.url, input.viewport);

    // 2. Detect components
    const components = detectComponents(scanResult.elements);

    // 3. Map to enhancement opportunities
    const proposals = mapEnhancements(components);

    // 4. Format the response
    const report = formatProposals(proposals);

    // 5. Include raw data for Claude to use with enchant tool
    const rawData = {
      url: input.url,
      componentsFound: components.length,
      proposalsGenerated: proposals.length,
      components: components.map((c) => ({
        type: c.type,
        selector: c.selector,
        tag: c.tag,
        confidence: c.confidence,
        text: c.textContent.slice(0, 50),
      })),
      proposals: proposals.map((p) => ({
        componentType: p.component.type,
        componentSelector: p.component.selector,
        topPattern: p.patterns[0]?.pattern.id ?? 'none',
        topPatternName: p.patterns[0]?.pattern.name ?? 'none',
        topScore: p.patterns[0]?.score ?? 0,
        allPatterns: p.patterns.map((m) => ({
          id: m.pattern.id,
          name: m.pattern.name,
          score: m.score,
        })),
      })),
    };

    return createMixedResponse(
      `${report}\n\n---\n\n<raw_data>\n${JSON.stringify(rawData, null, 2)}\n</raw_data>`,
      [{ data: scanResult.screenshot }],
    );
  } catch (error) {
    return createErrorResponse('Failed to scan page', error);
  }
}
