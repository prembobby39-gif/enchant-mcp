/**
 * enchant tool — Generates code changes for approved enhancements.
 * Returns instructions + code for Claude to apply via Edit/Write tools.
 */

import { patternRegistry } from '../patterns/registry.js';
import { createTextResponse, createErrorResponse, type ToolResult } from '../utils/responses.js';
import type { PackageDependency } from '../patterns/types.js';

interface EnchantmentRequest {
  componentSelector: string;
  componentType: string;
  patternId: string;
}

interface EnchantInput {
  enhancements: EnchantmentRequest[];
  targetDirectory?: string;
}

function deduplicateDeps(deps: PackageDependency[]): PackageDependency[] {
  const seen = new Map<string, PackageDependency>();
  for (const dep of deps) {
    if (!seen.has(dep.name)) {
      seen.set(dep.name, dep);
    }
  }
  return Array.from(seen.values());
}

function generateEnchantmentInstructions(
  enhancements: EnchantmentRequest[],
): string {
  const allDeps: PackageDependency[] = [];
  const sections: string[] = [];
  const componentFiles: string[] = [];

  sections.push('# Enchant — Implementation Instructions\n');
  sections.push('Follow these steps to apply the enhancements:\n');

  // Step 1: Create component files
  sections.push('## Step 1: Create Enhancement Components\n');
  sections.push('Create these component files in your project (e.g., `src/components/enchant/`):\n');

  for (const enhancement of enhancements) {
    const pattern = patternRegistry.getById(enhancement.patternId);
    if (!pattern) {
      sections.push(`> ⚠️ Pattern not found: \`${enhancement.patternId}\` — skipping.\n`);
      continue;
    }

    allDeps.push(...pattern.dependencies);

    const fileName = pattern.id.split('/').pop() ?? pattern.id;
    const componentPath = `src/components/enchant/${fileName}.tsx`;
    componentFiles.push(componentPath);

    sections.push(`### ${pattern.name} → \`${componentPath}\`\n`);
    sections.push('```tsx');
    sections.push(pattern.code.component);
    sections.push('```\n');

    if (pattern.code.styles) {
      sections.push('**Add to globals.css:**\n');
      sections.push('```css');
      sections.push(pattern.code.styles);
      sections.push('```\n');
    }

    if (pattern.code.helpers) {
      sections.push('**Helper utilities:**\n');
      sections.push('```typescript');
      sections.push(pattern.code.helpers);
      sections.push('```\n');
    }
  }

  // Step 2: Install dependencies
  const uniqueDeps = deduplicateDeps(allDeps);
  if (uniqueDeps.length > 0) {
    sections.push('## Step 2: Install Dependencies\n');
    const installCmd = `npm install ${uniqueDeps.map((d) => `${d.name}@${d.version}`).join(' ')}`;
    sections.push(`\`\`\`bash\n${installCmd}\n\`\`\`\n`);
  }

  // Step 3: Apply to target files
  sections.push('## Step 3: Apply Enhancements\n');
  sections.push('For each enhancement, modify the target page/component:\n');

  for (const enhancement of enhancements) {
    const pattern = patternRegistry.getById(enhancement.patternId);
    if (!pattern) continue;

    const fileName = pattern.id.split('/').pop() ?? pattern.id;

    sections.push(`### Apply ${pattern.name} to ${enhancement.componentType}\n`);
    sections.push(`**Target:** Element matching \`${enhancement.componentSelector}\`\n`);
    sections.push(`**Mode:** ${pattern.usage.wrapperMode}\n`);
    sections.push(`**Import:** \`import { ${getExportName(pattern.name)} } from "./components/enchant/${fileName}"\`\n`);
    sections.push(`**Instructions:** ${pattern.usage.instructions}\n`);
    sections.push(`**Example:**\n\`\`\`tsx\n${pattern.usage.example}\n\`\`\`\n`);
  }

  // Summary
  sections.push('## Summary\n');
  sections.push(`- **${enhancements.length}** enhancements to apply`);
  sections.push(`- **${componentFiles.length}** component files to create`);
  sections.push(`- **${uniqueDeps.length}** dependencies to install`);
  sections.push(`\nApply these changes using the Edit and Write tools. Create the component files first, then modify the target pages.`);

  return sections.join('\n');
}

function getExportName(patternName: string): string {
  return patternName.replace(/\s+/g, '');
}

export async function handleEnchant(input: EnchantInput): Promise<ToolResult> {
  try {
    if (!input.enhancements || input.enhancements.length === 0) {
      return createErrorResponse('No enhancements specified. Use scan_page first to get enhancement proposals.');
    }

    // Validate all pattern IDs exist
    const invalidIds = input.enhancements
      .filter((e) => !patternRegistry.getById(e.patternId))
      .map((e) => e.patternId);

    if (invalidIds.length > 0) {
      return createErrorResponse(
        `Unknown pattern IDs: ${invalidIds.join(', ')}. Use browse_patterns to see available patterns.`,
      );
    }

    const instructions = generateEnchantmentInstructions(input.enhancements);
    return createTextResponse(instructions);
  } catch (error) {
    return createErrorResponse('Failed to generate enchantment instructions', error);
  }
}
