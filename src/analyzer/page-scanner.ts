/**
 * Page scanner — extracts DOM structure and screenshot via Puppeteer.
 * This is the raw data collection layer before classification.
 */

import type { Page } from 'puppeteer-core';
import { getBrowser } from '../utils/browser.js';
import { captureScreenshot } from '../utils/screenshot.js';
import type { PageScanResult, RawElement, BoundingBox } from '../patterns/types.js';

const NAVIGATION_TIMEOUT = 30_000;

/**
 * DOM extraction script that runs inside the browser context.
 * Collects all semantically interesting elements with their metadata.
 */
function extractDomElements(): RawElement[] {
  const SEMANTIC_SELECTORS = [
    'nav', 'header', 'main', 'footer', 'section', 'article', 'aside', 'form',
  ];

  const CLASS_HINTS = [
    'hero', 'card', 'cta', 'pricing', 'feature', 'testimonial', 'review',
    'nav', 'footer', 'header', 'stat', 'metric', 'counter', 'grid',
    'banner', 'showcase', 'gallery', 'team', 'about', 'contact', 'faq',
  ];

  const seen = new Set<Element>();
  const results: RawElement[] = [];

  function generateSelector(el: Element): string {
    if (el.id) return `#${el.id}`;

    const tag = el.tagName.toLowerCase();
    const parent = el.parentElement;
    if (!parent) return tag;

    const siblings = Array.from(parent.children).filter(
      (s) => s.tagName === el.tagName,
    );

    if (siblings.length === 1) {
      return `${generateSelector(parent)} > ${tag}`;
    }

    const index = siblings.indexOf(el) + 1;
    return `${generateSelector(parent)} > ${tag}:nth-child(${index})`;
  }

  function collectElement(el: Element): void {
    if (seen.has(el)) return;
    seen.add(el);

    const rect = el.getBoundingClientRect();

    // Skip invisible or tiny elements
    if (rect.width < 50 || rect.height < 20) return;

    const attributes: Record<string, string> = {};
    for (const attr of Array.from(el.attributes)) {
      if (['class', 'id', 'role', 'aria-label', 'data-testid', 'href'].includes(attr.name)) {
        attributes[attr.name] = attr.value;
      }
    }

    results.push({
      tagName: el.tagName.toLowerCase(),
      id: el.id || '',
      className: el.className || '',
      selector: generateSelector(el),
      boundingBox: {
        x: Math.round(rect.x),
        y: Math.round(rect.y),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
      childCount: el.children.length,
      textSnippet: (el.textContent || '').trim().slice(0, 100),
      attributes,
    });
  }

  // Collect semantic HTML elements
  for (const selector of SEMANTIC_SELECTORS) {
    document.querySelectorAll(selector).forEach(collectElement);
  }

  // Collect elements matching class/id hints
  for (const hint of CLASS_HINTS) {
    const classSelector = `[class*="${hint}" i]`;
    const idSelector = `[id*="${hint}" i]`;
    document.querySelectorAll(classSelector).forEach(collectElement);
    document.querySelectorAll(idSelector).forEach(collectElement);
  }

  // Collect large sections (likely content areas)
  document.querySelectorAll('div, section').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width > 600 && rect.height > 200 && el.children.length > 1) {
      collectElement(el);
    }
  });

  // Collect prominent headings
  document.querySelectorAll('h1, h2, h3').forEach(collectElement);

  // Collect buttons and CTAs
  document.querySelectorAll('button, a[href]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width > 80 && rect.height > 30) {
      collectElement(el);
    }
  });

  return results;
}

/**
 * Scan a page: capture screenshot and extract DOM structure.
 */
export async function scanPage(
  url: string,
  viewport?: { width: number; height: number },
): Promise<PageScanResult> {
  const browser = await getBrowser();
  const page: Page = await browser.newPage();

  try {
    const width = viewport?.width ?? 1440;
    const height = viewport?.height ?? 900;

    // Capture screenshot
    const screenshot = await captureScreenshot(page, url, { width, height });

    // Extract DOM elements
    const elements = await page.evaluate(extractDomElements);

    return {
      screenshot,
      elements,
      url,
    };
  } finally {
    await page.close();
  }
}
