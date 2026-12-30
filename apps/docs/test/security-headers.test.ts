// SEC-012 (A02): las cabeceras de seguridad que Vercel envía en todas las rutas de la web. `astro preview` no lee
// vercel.json, así que el e2e no las ve: este test lee el archivo, y tras el despliegue se mira la respuesta real.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

interface VercelConfig {
	headers?: { source: string; headers: { key: string; value: string }[] }[];
}

const config = JSON.parse(
	readFileSync(fileURLToPath(new URL("../vercel.json", import.meta.url)), "utf8"),
) as VercelConfig;

/** Las cabeceras de la regla que cubre todas las rutas, por nombre en minúsculas. */
function headersForAllRoutes(c: VercelConfig): Map<string, string> {
	const rule = c.headers?.find((h) => h.source === "/(.*)");
	return new Map((rule?.headers ?? []).map((h) => [h.key.toLowerCase(), h.value]));
}

describe("cabeceras de seguridad de la web (SEC-012)", () => {
	const headers = headersForAllRoutes(config);

	it("se aplican a todas las rutas", () => {
		expect(config.headers?.some((h) => h.source === "/(.*)")).toBe(true);
	});

	it("la CSP de la cabecera impide que otra web la enmarque", () => {
		expect(headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
	});

	it("fuerza HTTPS durante al menos un año", () => {
		const hsts = headers.get("strict-transport-security") ?? "";
		const maxAge = Number(/max-age=(\d+)/.exec(hsts)?.[1] ?? 0);
		expect(maxAge).toBeGreaterThanOrEqual(31_536_000);
	});

	it("no deja adivinar el tipo de un archivo", () => {
		expect(headers.get("x-content-type-options")).toBe("nosniff");
	});

	it("no manda la ruta completa a otros orígenes", () => {
		expect(headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
	});

	it("apaga la cámara, el micrófono y la ubicación, que la web no usa", () => {
		const policy = headers.get("permissions-policy") ?? "";
		for (const feature of ["camera", "microphone", "geolocation"])
			expect(policy).toContain(`${feature}=()`);
	});
});

// The CSP of each built page (the <meta> Astro writes): reads `dist/`, so it runs after the build, as pages.test.ts.
describe("CSP de las páginas construidas (SEC-012)", () => {
	const dist = fileURLToPath(new URL("../dist", import.meta.url));
	const pages = existsSync(dist)
		? (readdirSync(dist, { recursive: true }) as string[]).filter((f) => f.endsWith("index.html"))
		: [];
	const hash = (script: string) => `'sha256-${createHash("sha256").update(script).digest("base64")}'`;

	it("hay build", () => {
		expect(pages.length).toBeGreaterThan(100);
	});

	it("cada página cierra los plugins, la dirección base y los formularios a otra web", () => {
		const missing = pages.flatMap((page) => {
			const html = readFileSync(join(dist, page), "utf8");
			// Un aviso de redirección no lleva CSP ni contenido
			if (html.includes('http-equiv="refresh"')) return [];
			const csp = /<meta http-equiv="content-security-policy" content="([^"]*)"/.exec(html)?.[1] ?? "";
			return ["object-src 'none'", "base-uri 'none'", "form-action 'self'"]
				.filter((directive) => !csp.includes(directive))
				.map((directive) => `${page}: ${directive}`);
		});
		expect(missing.slice(0, 10)).toEqual([]);
	});

	it("cada script en línea de cada página, también el del tema, tiene su hash en script-src", () => {
		const missing: string[] = [];
		for (const page of pages) {
			const html = readFileSync(join(dist, page), "utf8");
			const csp = /<meta http-equiv="content-security-policy" content="([^"]*)"/.exec(html)?.[1];
			// A redirect stub has neither CSP nor scripts
			if (csp === undefined && !html.includes("<script")) continue;
			const allowed = /script-src ([^;]*)/.exec(csp ?? "")?.[1]?.split(" ") ?? [];
			for (const [, attrs = "", body = ""] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
				// Data blocks do not run and files are covered by 'self'
				if (!body || /\bsrc=|type="application\/(ld\+)?json"/.test(attrs)) continue;
				if (!allowed.includes(hash(body))) missing.push(`${page}: ${body.trim().slice(0, 60)}`);
			}
		}
		expect([...new Set(missing)].slice(0, 10)).toEqual([]);
	});
});
