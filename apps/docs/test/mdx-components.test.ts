// What Markdown gives to the components of `mdx.ts`: the HTML of the build, that they turn into `Table` and `CodeSnippet`.

import { loadRenderers } from "astro:container";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import MdxPre from "../src/components/MdxPre.astro";
import MdxTable from "../src/components/MdxTable.astro";

describe("Markdown con componentes del paquete", () => {
	let container: AstroContainer;
	beforeAll(async () => {
		container = await AstroContainer.create({ renderers: await loadRenderers([getContainerRenderer()]) });
	});

	it("la tabla conserva cada cabecera y cada celda, sin confundir <thead> con <th>", async () => {
		const html = await container.renderToString(MdxTable, {
			slots: {
				default:
					'<thead><tr><th>App</th><th align="right">Tono</th></tr></thead><tbody><tr><td>Regula</td><td><code>fuchsia</code></td></tr></tbody>',
			},
		});
		const cells = (tag: string) =>
			[...html.matchAll(new RegExp(`<${tag}\\s[^>]*>(.*?)</${tag}>`, "gs"))].map((m) =>
				// Without the box that the table puts around a header
				m[1]?.replace(/^<span class="[^"]*">(.*)<\/span>$/s, "$1"),
			);
		expect(cells("th")).toEqual(["<span>App</span>", "<span>Tono</span>"]);
		expect(cells("td")).toEqual(["<span>Regula</span>", "<span><code>fuchsia</code></span>"]);
	});

	it("el bloque de código llega entero a CodeSnippet, sin etiquetas ni entidades", async () => {
		const html = await container.renderToString(MdxPre, {
			slots: {
				default:
					'<code><span class="line">a &lt; b &#x26;&amp; "c"</span>\n<span>&amp;lt;</span></code>',
			},
		});
		const props = /<astro-island[^>]*\sprops="([^"]*)"/.exec(html)?.[1] ?? "";
		const decoded = props.replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&amp;", "&");
		expect(JSON.parse(decoded).code[1]).toBe('a < b && "c"\n&lt;');
	});
});
