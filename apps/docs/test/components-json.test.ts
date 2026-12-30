// `/components.json` (spec mcp-server): every component of the collection, with its props and both snippets.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
// biome-ignore lint/performance/noNamespaceImport: looks a tag up among every export of the module
import * as logos from "@jotis-me/assets/logos";
// biome-ignore lint/performance/noNamespaceImport: looks a tag up among every export of the module
import * as react from "@jotis-me/react";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { type ComponentEntry, componentsJson } from "../src/lib/components-json";
import { descriptionParts } from "../src/lib/inline";
import { nativeOf, propsOf } from "../src/lib/props";
import { snippetsOf } from "../src/lib/snippets";
import { typesOf } from "../src/lib/types";

const dir = join(import.meta.dirname, "../src/content/components");
const root = join(import.meta.dirname, "../../..");

const entries: ComponentEntry[] = readdirSync(dir)
	.filter((f) => f.endsWith(".md"))
	.map((f) => {
		const raw = readFileSync(join(dir, f), "utf8");
		const [, front = "", body = ""] = raw.split(/^---\s*$/m);
		return { id: f.replace(/\.md$/, ""), data: parse(front), body };
	});

const deps = {
	propsOf: (e: ComponentEntry) =>
		propsOf(join(root, e.data.source ?? `packages/react/src/components/${e.data.name}.tsx`), e.data.name),
	typesOf,
	nativeOf: (e: ComponentEntry) =>
		nativeOf(
			join(root, e.data.source ?? `packages/react/src/components/${e.data.name}.tsx`),
			e.data.name,
		),
	snippetsOf,
};
const json = componentsJson(entries, deps, "1.2.3", "https://regula.jotis.me/");

describe("componentsJson", () => {
	it("cada fragmento importa todo lo que pinta de @jotis-me/react y de @jotis-me/assets/logos", () => {
		for (const c of json.components) {
			const [imports = "", code = ""] = c.snippets.next.split(/\n(?=export default)/);
			const tags = new Set(
				[...c.snippets.next.replace(/"[^"\n]*"|'[^'\n]*'/g, '""').matchAll(/<([A-Z]\w*)/g)].map(
					(m) => m[1] as string,
				),
			);
			expect(code).not.toBe("");
			for (const tag of tags) {
				if (tag in react)
					expect(imports, `${c.name}: ${tag}`).toMatch(
						new RegExp(`\\b${tag}\\b.* from "@jotis-me/react"`),
					);
				if (tag in logos)
					expect(imports, `${c.name}: ${tag}`).toMatch(
						new RegExp(`\\b${tag}\\b.* from "@jotis-me/assets/logos"`),
					);
			}
			for (const name of /{ (.*) } from "@jotis-me\/assets\/logos"/.exec(imports)?.[1]?.split(", ") ??
				[])
				expect(logos, c.name).toHaveProperty(name);
		}
		expect(json.components.find((c) => c.name === "Modal")?.snippets.next).toMatch(
			/import { Modal, .*\bButton\b/,
		);
	});

	it("trae todos los componentes de la colección, con la versión", () => {
		expect(json.version).toBe("1.2.3");
		expect(json.components).toHaveLength(entries.length);
		expect(json.components.length).toBeGreaterThanOrEqual(130);
	});

	it("defaultValue de TextEditor avisa de que es HTML de confianza", () => {
		const editor = json.components.find((c) => c.name === "TextEditor");
		const prop = editor?.props.find((p) => p.name === "defaultValue");
		expect(prop?.description).toContain("se pinta tal cual");
		expect(prop?.description).toContain("solo HTML de confianza");
		expect(prop?.description).toContain("límpialo");
	});

	it("Button trae hierarchy con sus cinco valores y los dos fragmentos", () => {
		const button = json.components.find((c) => c.name === "Button");
		expect(button?.group?.label).toBe("Acciones");
		expect(button?.url).toBe("https://regula.jotis.me/components/button/");
		const hierarchy = button?.props.find((p) => p.name === "hierarchy");
		expect(hierarchy?.type).toBe('"primary" - "secondary" - "tertiary" - "link-color" - "link-gray"');
		expect(button?.snippets.next).toContain('import { Button } from "@jotis-me/react"');
		expect(button?.snippets.astro).toContain("---");
		expect(button?.guide).toContain("**Cuándo.**");
	});

	it("Button trae native con button y a, y Avatar trae []", () => {
		const button = json.components.find((c) => c.name === "Button");
		expect(button?.native.map((t) => t.element)).toEqual(["button", "a"]);
		expect(button?.native[0]?.attributes).toContain("disabled");
		expect(json.components.find((c) => c.name === "Avatar")?.native).toEqual([]);
	});

	it("cada valor de variant, type y ...Variant tiene su línea en la descripción", () => {
		// `Input` takes the types of HTML, and the badges of the chat are called what they are
		const exempt = new Set(["Input", "ChatBadge"]);
		const missing: string[] = [];
		let checked = 0;
		for (const c of json.components.filter((c) => !exempt.has(c.name))) {
			// `type: TableCellType` is `keyof TableCellData`: its values are the fields of that type
			const valuesOf = (type: string) => {
				const keyOf = c.types.find((t) => t.name === type)?.accepts[0]?.match(/^keyof (\w+)$/)?.[1];
				const fields = c.types.find((t) => t.name === keyOf)?.fields;
				return (
					fields?.map((f) => f.name.replaceAll('"', "")) ??
					[...type.matchAll(/"([^"]+)"/g)].map((m) => m[1] as string)
				);
			};
			const rows = [
				...c.props.map((p) => ({ of: c.name, p })),
				...c.types.flatMap((t) => t.fields.map((p) => ({ of: `${c.name} (${t.name})`, p }))),
			];
			for (const { of, p } of rows) {
				if (!/^(variant|type)$|Variant$/.test(p.name)) continue;
				const { items } = descriptionParts(p.description);
				for (const value of valuesOf(p.type)) {
					checked++;
					if (!items.some((item) => item.startsWith(`\`${value}\`: `)))
						missing.push(`${of}: ${p.name}="${value}"`);
				}
			}
		}
		expect(missing).toEqual([]);
		expect(checked).toBeGreaterThan(200);
	});

	it("trae los tipos que usan las props, y una lista vacía si no hay ninguno", () => {
		const types = json.components.find((c) => c.name === "Terminal")?.types;
		expect(types?.find((t) => t.name === "TerminalTask")?.fields.map((f) => f.name)).toEqual([
			"task",
			"state",
			"time",
		]);
		expect(json.components.find((c) => c.name === "Kbd")?.types).toEqual([]);
	});

	it("los grupos van en el orden de la web y nombran componentes que existen", () => {
		expect(json.groups[0]).toMatchObject({ id: "acciones", label: "Acciones" });
		const names = new Set(json.components.map((c) => c.name));
		for (const g of json.groups) for (const n of g.components) expect(names.has(n), n).toBe(true);
	});

	it("cada componente está en un grupo y lleva fragmentos", () => {
		for (const c of json.components) {
			expect(c.group, `${c.name} sin grupo`).not.toBeNull();
			expect(c.snippets.next.length).toBeGreaterThan(0);
		}
	});
});
