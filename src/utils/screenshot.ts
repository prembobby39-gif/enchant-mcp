/**
 * Screenshot capture utilities using Puppeteer.
 * Handles full-page and element-specific screenshots.
 */

import type { Page } from 'puppeteer-core';

const MAX_WIDTH = 1440;
const DEFAULT_VIEWPORT = { width: 1440, height: 900 };
const NAVIGATION_TIMEOUT = 30_000;

export interface ScreenshotOptions {
  readonly width?: number;
  readonly height?: number;
  readonly fullPage?: boolean;
  readonly selector?: string;
}

/**
 * Capture a screenshot of a page, returned as base64 PNG.
 */
export async function captureScreenshot(
  page: Page,
  url: string,
  options: ScreenshotOptions = {},
): Promise<string> {
  const width = Math.min(options.width ?? DEFAULT_VIEWPORT.width, MAX_WIDTH);
  const height = options.height ?? DEFAULT_VIEWPORT.height;

  await page.setViewport({ width, height });

  await page.goto(url, {
    waitUntil: 'networkidle2',
    timeout: NAVIGATION_TIMEOUT,
  });

  // Wait a bit for animations to settle
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 1000)));

  let buffer: Buffer;

  if (options.selector) {
    const element = await page.$(options.selector);
    if (!element) {
      throw new Error(`Element not found: ${options.selector}`);
    }
    buffer = await element.screenshot({ type: 'png' }) as Buffer;
  } else {
    buffer = await page.screenshot({
      type: 'png',
      fullPage: options.fullPage ?? false,
    }) as Buffer;
  }

  return buffer.toString('base64');
}

/**
 * Capture element-specific screenshot by selector.
 */
export async function captureElementScreenshot(
  page: Page,
  selector: string,
): Promise<string | null> {
  const element = await page.$(selector);
  if (!element) {
    return null;
  }

  const buffer = await element.screenshot({ type: 'png' }) as Buffer;
  return buffer.toString('base64');
}
