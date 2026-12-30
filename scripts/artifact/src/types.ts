// Types of the artifact (design D6): a single `index.d.ts` made with dts-bundle-generator from packages/react/dist.
import Module, { createRequire } from "node:module";
import { join } from "node:path";
import { REACT } from "./paths";

const local = createRequire(join(import.meta.dirname, "../package.json"));

/**
 * dts-bundle-generator asks for `typescript >=5` as its own dependency and Bun links it to the root's TypeScript 7,
 * which has no JavaScript API. While it runs, `require("typescript")` resolves to the 6 of this package (Bun does not
 * support nested overrides). Only that request changes and it is restored at the end.
 */
function withTypeScript6<T>(run: () => T): T {
	const ts6 = local.resolve("typescript");
	const mod = Module as unknown as { _resolveFilename: (request: string, ...rest: unknown[]) => string };
	const original = mod._resolveFilename;
	mod._resolveFilename = function (this: unknown, request, ...rest) {
		return request === "typescript" ? ts6 : original.call(this, request, ...rest);
	};
	try {
		return run();
	} finally {
		mod._resolveFilename = original;
	}
}

export function buildTypes(): string {
	return withTypeScript6(() => {
		const { generateDtsBundle } = local("dts-bundle-generator") as typeof import("dts-bundle-generator");
		const [dts] = generateDtsBundle(
			[{ filePath: join(REACT, "dist/index.d.ts"), output: { noBanner: true } }],
			{
				preferredConfigPath: join(import.meta.dirname, "../tsconfig.dts.json"),
			},
		);
		if (!dts) throw new Error("dts-bundle-generator no devolvió tipos");
		return `// Jotis.me - window.Jotis: los tipos de @jotis-me/react (generado desde el repo; documentación).\n${dts}`;
	});
}
