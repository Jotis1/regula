import { createHash } from "node:crypto";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { themeScript } from "@jotis-me/react/theme";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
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
		"/components/[slug]/composiciones": "/components/[slug]/compositions",
		"/standards/stream": "/standards/components",
		// `MarketingNav` is part of `HeaderNav`
		"/components/marketing-nav": "/components/header-nav",
		"/directo": "/live",
	},
	adapter: onVercel ? (await import("@astrojs/vercel")).default() : undefined,
	integrations: [
		react(),
		mdx(),
		sitemap,
		...(onVercel ? [mcpRoute] : []),
		...(process.env.VERCEL_ENV === "production" ? [withoutCanvases] : []),
	],
	// SEC-012: cada página lleva su CSP en una <meta>, con los hashes de sus scripts y estilos. frame-ancestors no
	// cabe en una <meta>: va como cabecera en vercel.json, con las demás cabeceras de seguridad.
	security: {
		csp: {
			// No plugins, no other base for the links and no form to another site: nothing here uses them
			directives: ["object-src 'none'", "base-uri 'none'", "form-action 'self'"],
			// The scripts that run before the first paint: the theme and the version notice of the home
			scriptDirective: {
				hashes: [
					inlineScriptHash("./src/components/ThemeScript.astro"),
					inlineScriptHash("./src/components/home/ReleaseNotice.astro"),
					sha256(themeScript(THEME_KEY)),
					inlineScriptHash("./src/pages/visual/[name].astro"),
				],
			},
			styleDirective: {
				// Los atributos `style=` que React pinta en el servidor (ancho de una barra, color de una muestra). Solo
				// en `style-src-attr`, que no ejecuta código: `script-src` no lleva nunca `unsafe-inline`.
				resources: [{ resource: "'unsafe-inline'", kind: "attribute" }],
				// Los dos <style> que React Aria crea con un texto fijo: usePress (touch-action) y preventScroll del
				// Dialog (overscroll-behavior). Si React Aria cambia ese texto, el e2e de a11y.spec.ts lo detecta.
				hashes: [
					"sha256-38RhXrc7EdReTKsOm23ZPOCUgniTUUcjky8QOOrQx6o=",
					"sha256-gYiS/BvZvRcK27JIXTuwhZ3hs2+VJ1X+2gUlE+farlg=",
				],
			},
		},
	},
	// El texto de la guía sale tal cual: sin comillas tipográficas inglesas
	// Astro does not colour the code either: `CodeSnippet` does, and the sample of `prose` shows it plain
	markdown: { smartypants: false, syntaxHighlight: false },
	vite: { plugins: [tailwindcss()] },
});
