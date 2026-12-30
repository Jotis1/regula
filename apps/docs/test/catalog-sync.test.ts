import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
// biome-ignore lint/performance/noNamespaceImport: looks exports up by name, so it needs the whole module
import * as react from "@jotis-me/react";
import { describe, expect, it } from "vitest";
import { RECIPES } from "../e2e/visual/recipes";
import { COMPOSITIONS } from "../src/features/visual/compositions";
import { catalogComponents } from "../src/lib/catalog";

// A single catalogue (design D5): what @jotis-me/react exports, the groups of the navigation, the pages of the site and
// the approved screenshots are the same list. Adding a component without a page, a group or a screenshot breaks here.

/** A component is a PascalCase export that is a function or a React object (forwardRef, memo…). */
function componentsOf(mod: Record<string, unknown>): string[] {
	return Object.entries(mod)
		.filter(
			([name, value]) =>
				/^[A-Z]/.test(name) &&
				(typeof value === "function" ||
					(typeof value === "object" && value !== null && "$$typeof" in value)),
		)
		.map(([name]) => name)
		.sort();
}

const pagesDir = fileURLToPath(new URL("../src/content/components/", import.meta.url));
const pages = readdirSync(pagesDir)
	.filter((f) => f.endsWith(".md"))
	.map((f) => readFileSync(`${pagesDir}${f}`, "utf8").match(/^name:\s*"?([^"\n]+)"?\s*$/m)?.[1] ?? f)
	.sort();

const approvedDir = fileURLToPath(new URL("../e2e/visual/approved/", import.meta.url));
const approved = (theme: "light" | "dark") =>
	readdirSync(approvedDir)
		.filter((f) => f.endsWith(`-${theme}.png`))
		.map((f) => f.slice(0, -`-${theme}.png`.length))
		.sort();

describe("catálogo único", () => {
	const exported = componentsOf(react);

	it("lo que exporta @jotis-me/react son los componentes de los grupos de la navegación", () => {
		expect(exported).toEqual([...catalogComponents()].sort());
	});

	it("cada componente exportado tiene su página, y no hay páginas de más", () => {
		expect(pages).toEqual(exported);
	});

	it("cada componente exportado y cada composición tienen captura aprobada en claro y en oscuro, y no sobra ninguna", () => {
		// The compositions (design D7) have a screenshot without being components of the package
		const expected = [...exported, ...COMPOSITIONS.map((c) => c.name), ...RECIPES].sort();
		expect(approved("light")).toEqual(expected);
		expect(approved("dark")).toEqual(expected);
	});

	it("una constante o un contexto en PascalCase no cuenta como componente", () => {
		const fake = {
			Boton,
			Ref: { $$typeof: Symbol.for("react.forward_ref") },
			Tema: {},
			format: () => "",
		};
		expect(componentsOf(fake)).toEqual(["Boton", "Ref"]);
	});
});

/** Test component for the fake module above. */
function Boton() {
	return null;
}
