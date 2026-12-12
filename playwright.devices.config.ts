import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: 'devices.spec.ts',
  workers: 2,
  reporter: 'list',
  outputDir: 'artifacts/devices',
  use: { baseURL: 'http://127.0.0.1:5191', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview -- --port 5191 --strictPort',
    url: 'http://127.0.0.1:5191',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop-chromium', use: { browserName: 'chromium', viewport: { width: 1366, height: 820 } } },
    ...(process.platform === 'win32'
      ? [{ name: 'windows-edge', use: { channel: 'msedge', browserName: 'chromium' as const } }]
      : []),
    { name: 'desktop-small', use: { browserName: 'chromium', viewport: { width: 1024, height: 768 } } },
    { name: 'phone-320', use: { ...devices['iPhone 13'], viewport: { width: 320, height: 568 }, browserName: 'webkit' } },
    { name: 'phone-landscape', use: { ...devices['iPhone 13 landscape'], browserName: 'webkit' } },
    { name: 'tablet-landscape', use: { ...devices['iPad (gen 7) landscape'], browserName: 'webkit' } },
    { name: 'desktop-webkit', use: { browserName: 'webkit', viewport: { width: 1440, height: 900 } } },
    { name: 'iphone-webkit', use: { ...devices['iPhone 13'], browserName: 'webkit' } },
    { name: 'ipad-webkit', use: { ...devices['iPad (gen 7)'], browserName: 'webkit' } },
  ],
});
