// «Build sin capturas» (spec docs-site, change live-component-previews): the site is built without reading the approved
// screenshots of the visual parity (e2e/visual/approved/). No module of src/ can name that folder: that way a new
// component is built even if it does not have its PNGs yet (the catalogue test and the visual one still require them).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const src = join(import.meta.dirname, "../src");
/** A path to the screenshots folder (`e2e/visual/approved`, `"approved"` in a `join`) or its constant. */
const READS_APPROVED =
	/e2e[\\/]+visual[\\/]+approved|["'`]approved["'`]|APPROVED_DIR|approvedPath|readApproved/;

function* files(dir: string): Generator<string> {
	for (const entry of readdirSync(dir)) {
		const path = join(dir, entry);
		if (statSync(path).isDirectory()) yield* files(path);
		else if (/\.(?:[cm]?[jt]sx?|astro|mdx?)$/.test(entry)) yield path;
	}
}

describe("build sin capturas aprobadas", () => {
	it("ningún módulo de src/ lee e2e/visual/approved/", () => {
		const offenders: string[] = [];
		for (const file of files(src)) {
			readFileSync(file, "utf8")
				.split("\n")
				.forEach((line, i) => {
					if (READS_APPROVED.test(line)) offenders.push(`${relative(src, file)}:${i + 1}`);
				});
		}
		expect(offenders).toEqual([]);
	});

	it("el patrón detecta las formas de leerlas", () => {
		expect(READS_APPROVED.test(`join(process.cwd(), "e2e/visual/approved")`)).toBe(true);
		expect(READS_APPROVED.test(`join(dir, "approved", name)`)).toBe(true);
		expect(READS_APPROVED.test(`import { APPROVED_DIR } from "../e2e/visual/compare"`)).toBe(true);
		expect(READS_APPROVED.test("// la captura aprobada de la paridad visual")).toBe(false);
	});
});
