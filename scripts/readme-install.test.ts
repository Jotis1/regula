import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** What the README of a package tells people to install that is not its version: a prerelease goes with its tag. */
function wrongInstalls(readme: string, version: string): string[] {
	const tag = /-([a-z]+)/.exec(version)?.[1];
	return [...readme.matchAll(/^bun add .*$/gm)]
		.flatMap(([line]) => line.match(/@jotis-me\/\S+/g) ?? [])
		.filter((name) => name.slice(1).split("@")[1] !== tag);
}

describe("the install command of the READMEs", () => {
	it("asks for the tag in a prerelease, and for none in a final version", () => {
		const beta = "bun add --exact @jotis-me/react@beta";
		const stable = "bun add @jotis-me/react tailwindcss";
		expect(wrongInstalls(beta, "1.0.0-beta.1")).toEqual([]);
		expect(wrongInstalls(stable, "1.0.0")).toEqual([]);
		expect(wrongInstalls(stable, "1.0.0-beta.1")).toEqual(["@jotis-me/react"]);
		expect(wrongInstalls(beta, "1.0.0")).toEqual(["@jotis-me/react@beta"]);
	});

	for (const name of ["react", "tokens", "assets"])
		it(`${name}: its README installs its version`, () => {
			const dir = join(import.meta.dirname, "../packages", name);
			const { version } = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
			expect(wrongInstalls(readFileSync(join(dir, "README.md"), "utf8"), version)).toEqual([]);
		});
});
