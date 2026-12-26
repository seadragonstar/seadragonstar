import { defineConfig, devices } from '@playwright/test';
import astroConfig from './astro.config';

// 起動中の開発サーバー（4321）を誤ってテストしないよう、別のポートを使う。
const port = 4322;
// "/<repo>" で公開される場合にも対応するため、Astro の base に合わせる。
const base = (astroConfig.base ?? '/').replace(/\/?$/, '/');
const baseURL = `http://localhost:${port}${base}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run preview -- --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
