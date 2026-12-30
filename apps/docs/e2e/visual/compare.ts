// Compares a screenshot with the approved one of the component, pixel by pixel with a tolerance.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

/**
 * Screenshot width: the same for the approved screenshots and for the comparison pages (it is defined with the
 * heights).
 */
export { VIEWPORT_WIDTH } from "../../src/features/visual/cards";
/** Approved screenshots, one per component and theme (design D4: the 74 original ones came from the guide). */
export const APPROVED_DIR = join(import.meta.dirname, "approved");
export const approvedPath = (name: string, theme: "light" | "dark", dir = APPROVED_DIR) =>
	join(dir, `${name}-${theme}.png`);

/**
 * Different pixels that a comparison lets through. Two captures of the same build are identical, so it only covers another
 * machine. A share of the image would let a whole block go by in a tall example.
 */
export const MAX_PIXELS = 100;

export interface Comparison {
	pixels: number;
	sameSize: boolean;
	diffPath?: string;
}

/**
 * Pixels that differ between two PNGs. `threshold` is the color tolerance per pixel of pixelmatch (0-1); the
 * antialiasing does not count. If the size changes, the whole comparison fails.
 */
export function compare(actual: Buffer, expected: Buffer, outDir?: string, label = "diff"): Comparison {
	const a = PNG.sync.read(actual);
	const b = PNG.sync.read(expected);
	if (a.width !== b.width || a.height !== b.height)
		return { pixels: Number.POSITIVE_INFINITY, sameSize: false };
	const diff = new PNG({ width: a.width, height: a.height });
	const bad = pixelmatch(a.data, b.data, diff.data, a.width, a.height, {
		threshold: 0.1,
		includeAA: false,
	});
	let diffPath: string | undefined;
	if (outDir && bad > 0) {
		mkdirSync(outDir, { recursive: true });
		diffPath = join(outDir, `${label}.png`);
		writeFileSync(diffPath, PNG.sync.write(diff));
	}
	return { pixels: bad, sameSize: true, diffPath };
}

export const hasApproved = (name: string, theme: "light" | "dark") => existsSync(approvedPath(name, theme));

/** Components that have no approved screenshot in some theme, as «Nombre (claro|oscuro)». */
export function missingApproved(names: readonly string[], has = hasApproved): string[] {
	const label = { light: "claro", dark: "oscuro" } as const;
	return names.flatMap((name) =>
		(["light", "dark"] as const).filter((t) => !has(name, t)).map((t) => `${name} (${label[t]})`),
	);
}
export const readApproved = (name: string, theme: "light" | "dark") =>
	readFileSync(approvedPath(name, theme));
