import { defineConfig } from "@playwright/test";

// Browser tests of the generated artifact (dist-artifact/project): bundle with React 18, sheet and previews
// against the approved screenshots. In CI, in the Windows job, where they were captured (design, Risks).
export default defineConfig({
	testDir: "e2e",
	use: { browserName: "chromium" },
});
