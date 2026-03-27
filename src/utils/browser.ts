/**
 * Puppeteer browser singleton.
 * Reuses a single browser instance across all tool invocations.
 */

import puppeteer, { type Browser } from 'puppeteer-core';

let browserInstance: Browser | null = null;

/**
 * Find the Chrome/Chromium executable on the system.
 */
function findChrome(): string {
  const candidates = [
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    // Linux
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
    '/snap/bin/chromium',
  ];

  // Check CHROME_PATH env var first
  if (process.env['CHROME_PATH']) {
    return process.env['CHROME_PATH'];
  }

  for (const candidate of candidates) {
    try {
      const fs = require('fs');
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    } catch {
      // skip
    }
  }

  // Fallback — let puppeteer try to find it
  return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
}

export async function getBrowser(): Promise<Browser> {
  if (browserInstance?.connected) {
    return browserInstance;
  }

  browserInstance = await puppeteer.launch({
    headless: true,
    executablePath: findChrome(),
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
  });

  return browserInstance;
}

export async function closeBrowser(): Promise<void> {
  if (browserInstance) {
    await browserInstance.close();
    browserInstance = null;
  }
}

// Cleanup on process exit
function handleExit(): void {
  if (browserInstance) {
    browserInstance.close().catch(() => {});
    browserInstance = null;
  }
}

process.on('SIGINT', handleExit);
process.on('SIGTERM', handleExit);
process.on('exit', handleExit);
