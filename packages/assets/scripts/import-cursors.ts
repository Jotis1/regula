// Imports the cursors of the Figma («Cursor», 9342:257073) to assets/cursors/<name>.svg. It is run once for each
// update of the Figma, not in the build. The set is exported whole as SVG (download_assets of the Figma MCP) and
// this script crops each variant by its layer name («Type=Hand grab»), with its 20×20 box as the viewBox.
//
// The boxes are in four rows (y = 16, 68, 120 and 176): the first two every 52 px from x=16 (the classic cursors)
// and the last two every 40 px from x=16 (the macOS 26 ones). The box comes from that grid and is checked against
// its strokes. The SVG does not carry the active point (hotspot) of the cursor: whoever uses it sets it in their CSS
// rule.
// Usage: bun run scripts/import-cursors.ts <cursors.svg> [--check]
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cut, type El, parseSvg } from "./import-logos.ts";
import { bboxOf } from "./svg-bbox.ts";

const attr = (el: El, name: string) => el.attrs.find(([k]) => k === name)?.[1];
const ROWS = [
	{ y: 16, dx: 52 },
	{ y: 68, dx: 52 },
	{ y: 120, dx: 40 },
	{ y: 176, dx: 40 },
] as const;
const SIZE = 20;

/** «Hand grab» → `hand-grab`; «Resize (north-south) (macOS 26)» → `macos-resize-north-south`. */
export function cursorSlug(name: string): string {
	const macos = /\s*\(macOS 26\)$/.test(name);
	const base = name
		.replace(/\s*\(macOS 26\)$/, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
	return macos ? `macos-${base}` : base;
}

export interface CursorItem {
	file: string;
	svg: string;
	warnings: string[];
}

export function parseCursors(text: string): CursorItem[] {
	const root = parseSvg(text);
	const top = root.children.find((c) => c.tag === "g") as El;
	const out: CursorItem[] = [];
	for (const g of top.children.filter((c) => c.tag === "g")) {
		const id = attr(g, "id") ?? "";
		const m = id.match(/^Type=(.+)$/);
		if (!m) throw new Error(`capa inesperada «${id}»`);
		const slug = cursorSlug(m[1] as string);
		const warnings: string[] = [];
		const bb = bboxOf(g);
		let box: [number, number, number, number] = [0, 0, SIZE, SIZE];
		if (!bb) warnings.push("no se pudo medir");
		else {
			// The cell is the closest one to the centre of the drawing: some cursors start outside their box on the
			// left
			const cx = (bb[0] + bb[2]) / 2;
			const cy = (bb[1] + bb[3]) / 2;
			const row = [...ROWS].sort(
				(a, b) => Math.abs(cy - (a.y + SIZE / 2)) - Math.abs(cy - (b.y + SIZE / 2)),
			)[0] as (typeof ROWS)[number];
			const x = 16 + row.dx * Math.round((cx - (16 + SIZE / 2)) / row.dx);
			// If the drawing sticks out of its box (the macOS 26 arrows go a few pixels further down), the viewBox
			// grows on that side so as not to crop it: a pixel and a half more, for the white border and the shadow
			const grow = (edge: number, art: number, sign: 1 | -1) =>
				sign * (art - edge) > 0.5
					? sign === 1
						? Math.ceil(art + 1.5)
						: Math.floor(art - 1.5)
					: edge;
			const x0 = grow(x, bb[0], -1);
			const y0 = grow(row.y, bb[1], -1);
			const x1 = grow(x + SIZE, bb[2], 1);
			const y1 = grow(row.y + SIZE, bb[3], 1);
			box = [x0, y0, x1 - x0, y1 - y0];
			if (bb[2] - bb[0] > SIZE * 1.6 || bb[3] - bb[1] > SIZE * 1.6)
				warnings.push(`tamaño raro (${bb.map((v) => v.toFixed(1)).join(",")} en ${box.join(",")})`);
		}
		const { svg } = cut(root, g, box, `c-${slug}`, false);
		out.push({ file: `${slug}.svg`, svg, warnings });
	}
	return out;
}

function main() {
	const file = process.argv[2];
	const check = process.argv.includes("--check");
	if (!file) throw new Error("Uso: bun run scripts/import-cursors.ts <cursors.svg> [--check]");
	const items = parseCursors(readFileSync(file, "utf8"));
	const names = new Set<string>();
	const problems: string[] = [];
	for (const it of items) {
		if (names.has(it.file)) problems.push(`repetido: ${it.file}`);
		names.add(it.file);
		for (const w of it.warnings) problems.push(`${it.file}: ${w}`);
	}
	console.log(`${items.length} cursores`);
	console.log(
		problems.length ? `AVISOS (${problems.length}):\n${problems.slice(0, 40).join("\n")}` : "sin avisos",
	);
	if (check || problems.length) return;
	const dir = join(import.meta.dirname, "../assets/cursors");
	rmSync(dir, { recursive: true, force: true });
	mkdirSync(dir, { recursive: true });
	for (const it of items) writeFileSync(join(dir, it.file), it.svg);
	console.log("escritos en assets/cursors/");
}

if (process.argv[1]?.endsWith("import-cursors.ts")) main();
