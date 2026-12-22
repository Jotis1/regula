import { defineConfig } from "@playwright/test";

// 127.0.0.1 and not localhost: where localhost resolves to ::1 first, the server and the browser can miss each other
export default defineConfig({
	testDir: "e2e",
	use: { browserName: "chromium", baseURL: "http://127.0.0.1:4400" },
	webServer: {
		command: "bun run preview --port 4400 --host 127.0.0.1",
		url: "http://127.0.0.1:4400",
		reuseExistingServer: true,
	},
});
