import { defineConfig } from "@playwright/test";

// Lo que depende del navegador en el teclado o el portapapeles (pegar, autocompletar) va en e2e/cross-browser/ y corre
// también en Firefox y WebKit. Todo lo demás, solo en Chromium: las capturas aprobadas se hicieron con él.
const CROSS_BROWSER = /cross-browser[\\/].*\.spec\.ts$/;

// Two copies of the repo at the same time need a port each
const PORT = process.env.DOCS_PORT ?? "4321";
const BASE = `http://127.0.0.1:${PORT}`;

export default defineConfig({
	testDir: "e2e",
	// TST-004: en CI, un test que solo pasa al reintentar sale como "flaky" y hace fallar la ejecución. El reintento
	// queda para que el informe diga que es inestable, y no un fallo sin más.
	retries: process.env.CI ? 1 : 0,
	failOnFlakyTests: !!process.env.CI,
	// 127.0.0.1 and not localhost: on Windows localhost is ::1 and 127.0.0.1, `astro preview` listened only on ::1, and a
	// failed attempt fell back to the address with nobody listening (ERR_CONNECTION_REFUSED). The `preview` script fixes
	// the host.
	use: { baseURL: BASE },
	projects: [
		{ name: "chromium", use: { browserName: "chromium" } },
		{ name: "firefox", use: { browserName: "firefox" }, testMatch: CROSS_BROWSER },
		{ name: "webkit", use: { browserName: "webkit" }, testMatch: CROSS_BROWSER },
	],
	webServer: {
		command: `bun run preview --port ${PORT}`,
		url: BASE,
		reuseExistingServer: true,
	},
});
