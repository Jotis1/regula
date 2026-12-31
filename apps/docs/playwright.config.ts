import { defineConfig } from "@playwright/test";

// What depends on the browser in the keyboard or the clipboard (paste, autocomplete) goes in e2e/cross-browser/ and
// also runs in Firefox and WebKit. Everything else, only in Chromium: the approved screenshots were made with it.
// The battery that goes through every component runs in the three too, except what is marked with `@chromium`.
const CROSS_BROWSER = /(cross-browser[\\/].*|playground-canvas)\.spec\.ts$/;
// In a PR that only changes the site (scripts/ci-changes.ts), Firefox and WebKit run its own tests and the battery.
const SITE_ONLY =
	/(cross-browser[\\/](header-reveal|mobile-menu|playground-expand|terminal)|playground-canvas)\.spec\.ts$/;
const OTHERS = {
	testMatch: process.env.E2E_BROWSERS === "site" ? SITE_ONLY : CROSS_BROWSER,
	grepInvert: /@chromium/,
};

// Two copies of the repo at the same time need a port each
const PORT = process.env.DOCS_PORT ?? "4321";
const BASE = `http://127.0.0.1:${PORT}`;

export default defineConfig({
	testDir: "e2e",
	// TST-004: in the CI, a test that only passes when retried does not fail the run. The `github` reporter leaves its name
	// and its error on the page of the run. The new ones are repeated without retries (scripts/repeat-specs.ts).
	retries: process.env.CI ? 1 : 0,
	// The CI keeps how long each test takes: the dots do not say it
	reporter: process.env.CI ? [["dot"], ["github"], ["json", { outputFile: "e2e-times.json" }]] : "list",
	// 127.0.0.1 and not localhost: on Windows localhost is ::1 and 127.0.0.1, `astro preview` listened only on ::1, and a
	// failed attempt fell back to the address with nobody listening (ERR_CONNECTION_REFUSED). The `preview` script fixes
	// the host.
	// Whoever reads Spanish: with a browser in English, each page also shows the notice of its other language
	use: { baseURL: BASE, locale: "es-ES" },
	projects: [
		{ name: "chromium", use: { browserName: "chromium" } },
		{ name: "firefox", use: { browserName: "firefox" }, ...OTHERS },
		{ name: "webkit", use: { browserName: "webkit" }, ...OTHERS },
	],
	webServer: {
		command: `bun run preview --port ${PORT}`,
		url: BASE,
		reuseExistingServer: true,
	},
});
