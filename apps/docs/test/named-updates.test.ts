// The versions with a name: each one is complete, so that none comes out without its picture and nobody notices.

import { loadRenderers } from "astro:container";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import UpdateBanner from "../src/components/updates/UpdateBanner.astro";
import { mergeChangelogs, newestFirst } from "../src/lib/changelog";
import { LANGS } from "../src/lib/i18n";
import { textsOf } from "../src/lib/i18n/texts";
import { NAMED_UPDATES } from "../src/lib/named-updates";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const published = mergeChangelogs([readFileSync(at("../../../packages/react/CHANGELOG.md"), "utf8")]).map(
	(v) => v.version,
);
const container = await AstroContainer.create({
	renderers: await loadRenderers([getContainerRenderer()]),
});
const banner = (version: string, path = "/changelog/") =>
	container.renderToString(UpdateBanner, {
		request: new Request(`https://regula.jotis.me${path}`),
		props: { version },
	});

describe.each(Object.entries(NAMED_UPDATES))("%s", (version, name) => {
	it("is published, or newer than the last one published", () => {
		const newest = published[0] as string;
		expect(published.includes(version) || newestFirst(version, newest) < 0).toBe(true);
	});

	it("has its picture, its line in each language and its image for sharing", async () => {
		expect(existsSync(at(`../src/assets/og-${version}.png`))).toBe(true);
		for (const lang of LANGS) {
			const html = await banner(version, lang === "en" ? "/en/changelog/" : "/changelog/");
			const line = textsOf(lang).changelog.updates[version];
			expect(line).toBeTruthy();
			expect(html).toContain(line);
			expect(html).toMatch(new RegExp(`<p lang="en"[^>]*>${name}</p>`));
		}
	});
});

it("a version without a name has no picture", async () => {
	expect(await banner("0.31.0")).not.toContain("data-update");
});
