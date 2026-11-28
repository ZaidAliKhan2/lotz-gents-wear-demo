import { defineConfig } from "@playwright/test";
import nextConfig from "./next.config.mjs";

const origin = "http://127.0.0.1:4173";
const appUrl = `${origin}${nextConfig.basePath}`;
process.env.NEXT_PUBLIC_BASE_PATH = nextConfig.env.NEXT_PUBLIC_BASE_PATH;

export default defineConfig({
  testDir: "./tests",
  testMatch: "*.spec.ts",
  workers: 1,
  use: {
    baseURL: `${appUrl}/`,
    launchOptions: { executablePath: process.env.LOTZ_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: "npm start -- --port 4173 --hostname 127.0.0.1",
    url: appUrl,
    reuseExistingServer: true,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } },
  ],
});
