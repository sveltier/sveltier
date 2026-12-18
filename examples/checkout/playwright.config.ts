import { defineConfig, devices } from '@playwright/test';

// The app as it ships: built, then served by `vite preview`.
export default defineConfig({
	testDir: 'e2e',
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	use: { baseURL: 'http://localhost:4177' },
	webServer: {
		command: 'npm run build && npm run preview -- --port 4177 --strictPort',
		port: 4177,
		reuseExistingServer: !process.env.CI
	},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
