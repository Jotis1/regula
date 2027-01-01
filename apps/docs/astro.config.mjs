import { createHash } from "node:crypto";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { themeScript } from "@jotis-me/react/theme";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { examplesInEnglish } from "./src/lib/example-texts.ts";
import { isNoindex, sitemapXml } from "./src/lib/sitemap.ts";
import { THEME_KEY } from "./src/lib/theme-key.mjs";

const SITE = "https://regula.jotis.me";

// `/mcp` is the only server route (spec mcp-server). The Vercel adapter moves the static output out of `dist/`
// and needs symlinks to bundle the function, so it is registered only in the Vercel build; locally and in CI
// the site stays fully static and the MCP handler is tested directly (design D2).
const onVercel = Boolean(process.env.VERCEL);

const mcpRoute = {
	name: "regula-mcp-route",
	hooks: {
		"astro:config:setup": ({ injectRoute }) =>
			injectRoute({ pattern: "/mcp", entrypoint: "./src/features/mcp/route.ts", prerender: false }),
	},
};

// SEO-003: the sitemap, written once the build knows every page. A page is listed unless its HTML carries `noindex`
// (the internal ones and the redirects), so the page itself decides, and there is no list of paths to keep in sync.
const sitemap = {
	name: "regula-sitemap",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			const indexable = pages
				.map((page) => page.pathname)
				.filter((pathname) => {
					const file = new URL(`${pathname}index.html`, dir);
					return existsSync(file) && !isNoindex(readFileSync(file, "utf8"));
				});
			writeFileSync(new URL("sitemap.xml", dir), sitemapXml(SITE, indexable));
		},
	},
};

// The canvases for tests and captures are not part of the published site. Previews, CI and local builds keep them.
const withoutCanvases = {
	name: "regula-without-canvases",
	hooks: {
		"astro:build:done": ({ dir }) => {
			for (const folder of ["visual/", "showcase/"]) rmSync(new URL(folder, dir), { recursive: true });
		},
	},
};

// Astro hashes the scripts it bundles, not the `is:inline` ones: the hash of each comes from the file that holds it,
// with the line ends the browser hashes. Without it the script only runs while it sits before the CSP <meta>.
function inlineScriptHash(file) {
	const source = readFileSync(new URL(file, import.meta.url), "utf8");
	const script = /<script is:inline>([\s\S]*?)<\/script>/.exec(source)?.[1];
	if (script === undefined) throw new Error(`${file} has no <script is:inline>`);
	return sha256(script.replaceAll("\r\n", "\n"));
}
const sha256 = (text) => `sha256-${createHash("sha256").update(text).digest("base64")}`;

export default defineConfig({
	site: SITE,
	// The compositions route used to be in Spanish; old links keep working (LNG-004)
	redirects: {
		// One by one: a redirect with a parameter cannot point to a page that also has the language in its address
		"/components/modal/composiciones": "/components/modal/compositions",
		"/components/slideout/composiciones": "/components/slideout/compositions",
		"/standards/stream": "/standards/components",
		// `MarketingNav` is part of `HeaderNav`
		"/components/marketing-nav": "/components/header-nav",
		"/directo": "/live",
		// The recipes by type of page: what cannot be composed again is in the card of its component
		"/recipes/product-home": "/standards/composition",
		"/recipes/local-business": "/standards/composition",
		"/recipes/catalogue": "/standards/composition",
		"/recipes/pricing": "/standards/composition",
		"/recipes/dashboard": "/standards/composition",
		"/recipes/management-list": "/components/table",
		"/recipes/form": "/components/modal",
		"/recipes/board": "/components/card",
		"/recipes/calendar": "/components/calendar-view",
		"/recipes/live-panel": "/components/chat-box",
		"/en/recipes/product-home": "/en/standards/composition",
		"/en/recipes/local-business": "/en/standards/composition",
		"/en/recipes/catalogue": "/en/standards/composition",
		"/en/recipes/pricing": "/en/standards/composition",
		"/en/recipes/dashboard": "/en/standards/composition",
		"/en/recipes/management-list": "/en/components/table",
		"/en/recipes/form": "/en/components/modal",
		"/en/recipes/board": "/en/components/card",
		"/en/recipes/calendar": "/en/components/calendar-view",
		"/en/recipes/live-panel": "/en/components/chat-box",
	},
	// LOC-005: Spanish at the root and English in `/en/`. The pages come from `src/pages/[...lang]/`
	i18n: { locales: ["es", "en"], defaultLocale: "es" },
	adapter: onVercel ? (await import("@astrojs/vercel")).default() : undefined,
	integrations: [
		react(),
		mdx(),
		sitemap,
		...(onVercel ? [mcpRoute] : []),
		...(process.env.VERCEL_ENV === "production" ? [withoutCanvases] : []),
	],
	// SEC-012: each page carries its CSP in a <meta>, with the hashes of its scripts and styles. frame-ancestors does
	// not fit in a <meta>: it goes as a header in vercel.json, with the other security headers.
	security: {
		csp: {
			// No plugins, no other base for the links and no form to another site: nothing here uses them
			directives: ["object-src 'none'", "base-uri 'none'", "form-action 'self'"],
			// The scripts that run before the first paint: the theme
			scriptDirective: {
				hashes: [
					inlineScriptHash("./src/components/ThemeScript.astro"),
					sha256(themeScript(THEME_KEY)),
					inlineScriptHash("./src/pages/visual/[name].astro"),
				],
			},
			styleDirective: {
				// The `style=` attributes that React renders on the server (width of a bar, color of a swatch). Only in
				// `style-src-attr`, which does not run code: `script-src` never carries `unsafe-inline`.
				resources: [{ resource: "'unsafe-inline'", kind: "attribute" }],
				// The two <style> elements that React Aria creates with a fixed text: usePress (touch-action) and
				// preventScroll of the Dialog (overscroll-behavior). If React Aria changes that text, the e2e in
				// a11y.spec.ts detects it.
				hashes: [
					"sha256-38RhXrc7EdReTKsOm23ZPOCUgniTUUcjky8QOOrQx6o=",
					"sha256-gYiS/BvZvRcK27JIXTuwhZ3hs2+VJ1X+2gUlE+farlg=",
				],
			},
		},
	},
	// The text of the guide comes out as it is: without English typographic quotes
	// Astro does not colour the code either: `CodeSnippet` does, and the sample of `prose` shows it plain
	markdown: { smartypants: false, syntaxHighlight: false },
	vite: { plugins: [examplesInEnglish(), tailwindcss()] },
});
