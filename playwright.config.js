import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
export default defineConfig({
  testDir: './tests', testMatch: '**/*.spec.js', fullyParallel: false, workers: 2,
  timeout: 45000, retries: 0, reporter: 'list',
  use: {baseURL:'http://127.0.0.1:4175', browserName:'chromium', headless:true,
    launchOptions: existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium',args:['--no-sandbox']} : {},
    trace:'retain-on-failure', screenshot:'only-on-failure'},
  webServer: { command:'node scripts/serve.mjs', port:4175, env:{PORT:'4175'}, reuseExistingServer:false },
});
