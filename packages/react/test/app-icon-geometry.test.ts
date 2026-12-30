import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { describe, expect, it } from "vitest";
import { type AppName, appIcon, appIconSvg, apps, validateApps } from "../src/app-icon/index.js";

// SVG of the app icons of the guide `9fe2`, copied here as fixtures (tag `reference-original`)
const ref = join(import.meta.dirname, "fixtures/app-icons");

/**
 * Numbers of a path in absolute coordinates of the 128 canvas. The Regula SVGs of the guide
 * (1793653059-466a) have the letters in font units with `transform="translate(tx ty) scale(k -k)"`;
 * the rest, already in absolute ones. With transform, H only moves x, V only y, and the other commands go in x y pairs.
 */
function absolute(d: string, transform?: string): number[] {
	const t = transform?.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)\s*scale\(([-\d.]+)[ ,]+([-\d.]+)\)/);
	const [tx, ty, sx, sy] = (t ? t.slice(1) : [0, 0, 1, 1]).map(Number) as [number, number, number, number];
	return [...d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)].flatMap(([, cmd, body]) =>
		((body as string).match(/-?\d*\.?\d+/g) ?? []).map(Number).map((v, i) => {
			if (!t) return v;
			if (cmd === "H") return tx + v * sx;
			if (cmd === "V") return ty + v * sy;
			return i % 2 === 0 ? tx + v * sx : ty + v * sy;
		}),
	);
}

/** Pieces of an SVG: fill colour, stroke and numbers of its path. */
function parse(svg: string) {
	return [...svg.matchAll(/<path ([^>]*)>/g)].map((m) => {
		const a = m[1] as string;
		const get = (k: string) => a.match(new RegExp(`(?:^| )${k}="([^"]*)"`))?.[1];
		return {
			fill: get("fill"),
			stroke: get("stroke"),
			cmds: (get("d") ?? "").replace(/[^A-Z]/g, ""),
			nums: absolute(get("d") ?? "", get("transform")),
		};
	});
}

/** Iter came after the guide, which has no drawing of it. */
const FROM_GUIDE = (Object.keys(apps) as AppName[]).filter((app) => app !== "iter");

const variants = [
	["default", {}],
	["solid", { variant: "solid" as const }],
	["light", { variant: "light" as const }],
	["mono", { variant: "mono" as const }],
	["maskable", { shape: "square" as const }],
] as const;

describe("icono de app frente a los SVG de la guía", () => {
	for (const app of FROM_GUIDE) {
		for (const [file, opts] of variants) {
			it(`${app}-${file}`, () => {
				const expected = parse(readFileSync(join(ref, `${app}-${file}.svg`), "utf8"));
				const { parts } = appIcon({ app, size: 128, ...opts });
				expect(parts.map((p) => p.fill)).toEqual(expected.map((p) => p.fill));
				expect(parts.map((p) => p.stroke)).toEqual(expected.map((p) => p.stroke));
				parts.forEach((p, i) => {
					const e = expected[i] as (typeof expected)[number];
					expect(p.d.replace(/[^A-Z]/g, "")).toBe(e.cmds);
					const nums = (p.d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
					expect(nums.length).toBe(e.nums.length);
					// The SVGs of the guide come from the font with fractional units; the letter table of bundle.js
					// rounds them to integers. The largest difference is 0.04 units over 128: invisible at any size.
					// The Regula ones already use the integer table (with transform) and only differ in the rounding: 0.005.
					// The Scaena ones (guide 1793805785-9fe2) write `scale(0.06 -0.06)` rounded, when the real factor
					// is 0.06016: the letters come out 0.27 % smaller and deviate up to 0.11 over 128 (measured).
					// It is still invisible; the limit goes up only for Scaena and the raster below watches the look.
					const limit = app === "scaena" ? 0.12 : 0.05;
					for (const [j, v] of nums.entries())
						expect(Math.abs(v - (e.nums[j] as number))).toBeLessThanOrEqual(limit);
				});
			});
		}
	}
});

describe("reglas de tamaño", () => {
	it("por debajo de 20px sale solid y sin virgulilla", () => {
		const { parts } = appIcon({ app: "ornatus", size: 16 });
		expect(parts[0]?.fill).toBe("#4f39f6");
		expect(parts.some((p) => p.stroke)).toBe(false);
	});
	it("la virgulilla solo aparece desde 32px", () => {
		expect(appIcon({ app: "pecunia", size: 24 }).parts.some((p) => p.strokeWidth)).toBe(false);
		expect(appIcon({ app: "pecunia", size: 32 }).parts.some((p) => p.strokeWidth)).toBe(true);
	});
	it("la virgulilla mide lo mismo en todas las apps", () => {
		const tilde = (app: AppName) => appIcon({ app, size: 128 }).parts.find((p) => p.strokeWidth)?.d;
		expect(tilde("ornatus")).toBe(tilde("emptor"));
	});
});

describe("registro de apps", () => {
	it("el registro de la suite es válido", () => {
		expect(validateApps(apps)).toEqual([]);
	});
	it("Regula está en el registro: Re, en fuchsia", () => {
		expect(apps.regula).toEqual({ name: "Regula", letters: "Re", hue: "fuchsia" });
	});
	it("Scaena está en el registro: Sc, en lime", () => {
		expect(apps.scaena).toEqual({ name: "Scaena", letters: "Sc", hue: "lime" });
	});
	it("Iter is in the registry: It, in rose, and the whole registry is valid", () => {
		expect(apps.iter).toEqual({ name: "Iter", letters: "It", hue: "rose" });
		expect(validateApps(apps)).toEqual([]);
		expect(appIcon({ app: "iter", size: 128 }).parts.every((p) => p.d && !p.d.includes("NaN"))).toBe(
			true,
		);
	});
	it("green es vecino de lime (Scaena) y de emerald (Pecunia): el problema nombra a las dos", () => {
		const problems = validateApps({ ...apps, nueva: { name: "Nueva", letters: "Nu", hue: "green" } });
		expect(problems.some((p) => p.includes("scaena (lime)") && p.includes("tonos vecinos"))).toBe(true);
		expect(problems.some((p) => p.includes("pecunia (emerald)") && p.includes("tonos vecinos"))).toBe(
			true,
		);
	});
	it.each([
		["red", "reservado para errores"],
		["yellow", "3:1"],
		["neutral", "gris"],
		["indigo", "mismo tono"],
		["fuchsia", "mismo tono"],
		["lime", "mismo tono"],
		["emerald", "mismo tono"],
		["orange", "mismo tono"],
		["sky", "mismo tono"],
		["blue", "vecinos"],
		["teal", "vecinos"],
		// purple and pink are the neighbours of fuchsia, the hue of Regula
		["purple", "vecinos"],
		["pink", "vecinos"],
		// chartreuse is no longer a hue of the suite (guide 1793653059-466a)
		["chartreuse", "no es un tono de la paleta"],
	])("rechaza el tono %s", (hue, msg) => {
		const problems = validateApps({ ...apps, nueva: { name: "Nueva", letters: "Nu", hue } });
		expect(problems.join("\n")).toContain(msg);
	});
	it("rechaza letras repetidas", () => {
		expect(
			validateApps({ ...apps, otra: { name: "Ornitus", letters: "Or", hue: "rose" } }).join("\n"),
		).toContain("mismas letras");
	});
});

describe("icono maskable", () => {
	// Safe zone of the maskable icons: a centred circle with a radius of 40 % of the side
	const inSafeZone = (d: string) => {
		const nums = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
		for (let i = 0; i + 1 < nums.length; i += 2) {
			const dx = (nums[i] as number) - 64;
			const dy = (nums[i + 1] as number) - 64;
			if (Math.hypot(dx, dy) > 0.4 * 128) return false;
		}
		return true;
	};
	for (const app of FROM_GUIDE) {
		it(`${app}: letras y virgulilla dentro de la zona segura y a sangre`, () => {
			const [tileShape, ...rest] = appIcon({ app, size: 128, shape: "square" }).parts;
			expect(tileShape?.d).toBe("M0 0H128V128H0Z");
			expect(rest.some((p) => p.strokeWidth)).toBe(true);
			for (const p of rest) expect(inSafeZone(p.d.replace(/[HV][^A-Z]*/g, ""))).toBe(true);
		});
	}
});

// The first raster loads resvg: with turbo running all the tasks at once, it goes over the default 5 s
describe("icono de app rasterizado frente a la guía", () => {
	const raster = (svg: string) => new Resvg(svg, { fitTo: { mode: "width", value: 128 } }).render().pixels;
	for (const app of FROM_GUIDE) {
		for (const [file, opts] of variants) {
			it(`${app}-${file}: menos del 0,5 % de píxeles distintos`, () => {
				const a = raster(readFileSync(join(ref, `${app}-${file}.svg`), "utf8"));
				const b = raster(appIconSvg({ app, size: 128, ...opts }));
				let diff = 0;
				for (let i = 0; i < a.length; i += 4) {
					const d = Math.max(
						...[0, 1, 2, 3].map((c) => Math.abs((a[i + c] as number) - (b[i + c] as number))),
					);
					if (d > 32) diff++;
				}
				expect(diff / (a.length / 4)).toBeLessThan(0.005);
			});
		}
	}
}, 30_000);
