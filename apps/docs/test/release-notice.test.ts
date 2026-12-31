// The notice of the last version, above the title of the home (spec docs-site).
import { loadRenderers } from "astro:container";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, it } from "vitest";
import ReleaseNotice from "../src/components/home/ReleaseNotice.astro";

it("announces a version with its number, and not one without a date: it is not out yet", async () => {
	const container = await AstroContainer.create({
		renderers: await loadRenderers([getContainerRenderer()]),
	});
	const render = (date?: string, path = "/", version = "0.22.0") =>
		container.renderToString(ReleaseNotice, {
			request: new Request(`https://regula.jotis.me${path}`),
			props: { release: { version, date, entries: [] } },
		});
	expect(await render("2026-12-01")).toContain('href="/changelog/#v0.22.0"');
	expect(await render("2026-12-01", "/en/")).toContain('href="/en/changelog/#v0.22.0"');
	expect(await render()).not.toContain("0.22.0");
	expect(await render("2026-12-01")).toContain("Qué trae esta versión");
	const named = await render("2026-12-31", "/", "1.0.0-beta.0");
	expect(named).toContain("1.0.0-beta.0");
	expect(named).toContain('<span lang="en">The Beta Update</span>');
	expect(named).not.toContain("Qué trae esta versión");
});
