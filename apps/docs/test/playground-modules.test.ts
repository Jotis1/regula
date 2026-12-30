// One file per component in src/features/playground/ (design D4 of docs-site-with-own-components): the island loads the
// one of its page and no other. There must be one for each component with a starting point, and only those.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STARTS } from "../src/lib/playground-of";

const dir = join(import.meta.dirname, "../src/features/playground");
const files = readdirSync(dir)
	.filter((f) => f.endsWith(".tsx"))
	.map((f) => f.replace(/\.tsx$/, ""));

describe("src/features/playground", () => {
	it("tiene exactamente los componentes con punto de partida", () => {
		expect(files.sort()).toEqual(Object.keys(STARTS).sort());
	});

	it("cada fichero exporta su componente por defecto, importado de @jotis-me/react", () => {
		for (const name of files) {
			const src = readFileSync(join(dir, `${name}.tsx`), "utf8");
			expect(src, name).toMatch(/@jotis-me\/react/);
			expect(src, name).toMatch(/as Component|export function Component/);
			// Neither the whole package nor another component: what is imported is its own
			expect(src, name).not.toMatch(/import \* as/);
		}
	});

	it("cada módulo se carga y su export `Component` es un componente", async () => {
		for (const name of files) {
			const mod = (await import(`../src/features/playground/${name}.tsx`)) as { Component: unknown };
			expect(["function", "object"], name).toContain(typeof mod.Component);
		}
	});
});
