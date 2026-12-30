// Geometry of the app icon of the suite: a tile with a corner, two letters as curves and a tilde.
// Ported from the guide (AppIcon in bundle.js); the letters already come out in absolute coordinates.
import { appicon as data } from "./data.js";

export type AppIconHue =
	| "indigo"
	| "violet"
	| "purple"
	| "fuchsia"
	| "pink"
	| "rose"
	| "orange"
	| "amber"
	| "lime"
	| "green"
	| "emerald"
	| "teal"
	| "cyan"
	| "sky"
	| "blue";
export type AppIconVariant = "default" | "solid" | "light" | "mono";
export type AppIconShape = "rounded" | "square";

export interface AppInfo {
	/** The app's name. */
	name: string;
	/** The letters drawn on its icon. */
	letters: string;
	/** The hue palette of its icon. */
	hue: AppIconHue;
}

/** Apps of the suite. To add one, pass the validation of `validateApps`. */
export const apps = data.apps as Record<
	"ornatus" | "vinculum" | "pecunia" | "emptor" | "regula" | "scaena" | "iter",
	AppInfo
>;
export type AppName = keyof typeof apps;

/** The hue palettes an app icon can use, by name, each with its seven shades (50 to 950). */
export const hues = data.hues as Record<
	AppIconHue,
	Record<"50" | "200" | "300" | "500" | "600" | "800" | "950", string>
>;

/** Order of the Tailwind palette (circular): it defines which hues are neighbours. */
const WHEEL = [
	"red",
	"orange",
	"amber",
	"yellow",
	"lime",
	"green",
	"emerald",
	"teal",
	"cyan",
	"sky",
	"blue",
	"indigo",
	"violet",
	"purple",
	"fuchsia",
	"pink",
	"rose",
];
const GRAYS = ["slate", "gray", "zinc", "neutral", "stone"];

/**
 * Checks a registry of apps with the rules of the guide: two letters, a hue of the palette, never red (error), yellow
 * (white does not reach 3:1) or greys, and neither repeated nor a neighbour of another.
 * Returns the list of problems; empty if the registry is valid.
 */
export function validateApps(
	registry: Record<string, { name: string; letters: string; hue: string }>,
): string[] {
	const problems: string[] = [];
	const entries = Object.entries(registry);
	for (const [id, app] of entries) {
		if (!/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]$/.test(app.letters))
			problems.push(`${id}: las letras deben ser mayúscula + minúscula ("${app.letters}")`);
		if (app.hue === "red") problems.push(`${id}: red está reservado para errores`);
		else if (app.hue === "yellow")
			problems.push(`${id}: yellow no vale, el blanco sobre yellow-600 no llega a 3:1`);
		else if (GRAYS.includes(app.hue))
			problems.push(`${id}: ${app.hue} es gris; la variante mono ya es la gris`);
		else if (!(app.hue in hues)) problems.push(`${id}: ${app.hue} no es un tono de la paleta`);
	}
	for (let i = 0; i < entries.length; i++) {
		for (let j = i + 1; j < entries.length; j++) {
			const [a, x] = entries[i] as [string, AppInfo];
			const [b, y] = entries[j] as [string, AppInfo];
			if (x.letters === y.letters) problems.push(`${a} y ${b} tienen las mismas letras (${x.letters})`);
			if (x.hue === y.hue) problems.push(`${a} y ${b} usan el mismo tono (${x.hue})`);
			const d = Math.abs(WHEEL.indexOf(x.hue) - WHEEL.indexOf(y.hue));
			if (WHEEL.includes(x.hue) && WHEEL.includes(y.hue) && Math.min(d, WHEEL.length - d) === 1)
				problems.push(`${a} (${x.hue}) y ${b} (${y.hue}) tienen tonos vecinos`);
		}
	}
	return problems;
}

export interface AppIconOptions {
	/** A suite app: it supplies the letters and the hue. */
	app?: AppName;
	/** The letters to draw. Overrides the app's. */
	letters?: string;
	/** The hue palette. Overrides the app's. */
	hue?: AppIconHue;
	/** Which variant to draw. By default it depends on `size`. */
	variant?: AppIconVariant;
	/** Size in px: it decides the default variant and whether the tilde is drawn. */
	size?: number;
	/** The silhouette of the icon. By default it depends on `size`. */
	shape?: AppIconShape;
	/** Whether the tilde mark is drawn. By default it depends on `size`. */
	tilde?: boolean;
	/** Accessible name of the icon. */
	label?: string;
}

export interface AppIconPart {
	/** The SVG path data. */
	d: string;
	/** The fill color. */
	fill: string;
	/** The stroke color. Without it, the path has no stroke. */
	stroke?: string;
	/** The stroke width. */
	strokeWidth?: number;
	/** The shape at the ends of the stroke. */
	strokeLinecap?: "round";
	/** Keeps the stroke width constant when the icon is scaled. */
	vectorEffect?: "non-scaling-stroke";
}

export interface AppIconGeometry {
	/** Accessible name of the drawing. */
	label: string;
	/** The paths that make up the drawing, in paint order. */
	parts: AppIconPart[];
}

const VB = 128;
const geo = data.geo;
const glyphs = data.glyphs as unknown as Record<string, [number, string]>;
const kern = data.kern as Record<string, number>;

/** Rounds like the guide: two decimals, with no trailing zeros. */
const n = (v: number) => String(Number(v.toFixed(2)));

function colors(hue: AppIconHue, variant: AppIconVariant) {
	const c = hues[hue] ?? hues.indigo;
	if (variant === "solid") return { bg: c["600"], l1: "#ffffff", l2: "#ffffff" };
	if (variant === "light")
		return { bg: c["50"], l1: c["800"], l2: c["600"], tilde: c["600"], border: c["200"] };
	if (variant === "mono") return { bg: data.mono, l1: "#ffffff", l2: data.gray400, tilde: data.gray400 };
	return { bg: c["950"], l1: c["300"], l2: c["500"], tilde: c["500"] };
}

/** Applies `translate(tx ty) scale(k -k)` to a path with absolute commands M, L, Q, H, V, Z. */
function place(d: string, tx: number, ty: number, k: number): string {
	// Each segment is a command letter followed by its numbers; repeated groups are implicit
	return [...d.matchAll(/([MLQHVZ])([^MLQHVZ]*)/g)]
		.map(([, cmd, body]) => {
			const nums = ((body as string).match(/-?\d*\.?\d+/g) ?? []).map(Number);
			const coords = nums.map((v, i) => {
				if (cmd === "H") return n(tx + v * k);
				if (cmd === "V") return n(ty - v * k);
				return i % 2 === 0 ? n(tx + v * k) : n(ty - v * k);
			});
			return `${cmd}${coords.join(" ")}`;
		})
		.join("");
}

function tile(shape: AppIconShape, inset: number): string {
	const S = VB;
	if (shape === "square") return `M0 0H${S}V${S}H0Z`;
	const r = geo.radius * VB - inset;
	const c = geo.corner * VB - inset;
	const o = inset;
	const v = (x: number) => n(x);
	return `M${v(o + r)} ${v(o)}H${v(S - o - r)}A${v(r)} ${v(r)} 0 0 1 ${v(S - o)} ${v(o + r)}V${v(S - o - r)}A${v(r)} ${v(r)} 0 0 1 ${v(S - o - r)} ${v(S - o)}H${v(o + c)}A${v(c)} ${v(c)} 0 0 1 ${v(o)} ${v(S - o - c)}V${v(o + r)}A${v(r)} ${v(r)} 0 0 1 ${v(o + r)} ${v(o)}Z`;
}

/** Computes the pieces of the icon on a 128×128 canvas. */
export function appIcon(options: AppIconOptions = {}): AppIconGeometry {
	const app = options.app ? apps[options.app] : undefined;
	const letters = String(options.letters ?? app?.letters ?? "Ap").slice(0, 2);
	const hue = options.hue ?? app?.hue ?? "indigo";
	const size = options.size ?? 48;
	const shape = options.shape ?? "rounded";
	const variant = options.variant ?? (size < 20 ? "solid" : "default");
	const col = colors(hue, variant);
	const showTilde = Boolean(col.tilde) && (options.tilde ?? size >= 32);
	const base = (showTilde ? geo.ulBaseline : geo.baseline) * VB;
	const k = (geo.size * VB) / 1000;
	const chars = letters.split("");

	const advances = chars.map(
		(ch, i) => (glyphs[ch]?.[0] ?? 500) + (kern[ch + (chars[i + 1] ?? "")] ?? 0) + geo.track,
	);
	let x = (VB - advances.reduce((a, b) => a + b, 0) * k) / 2;

	const parts: AppIconPart[] = [{ d: tile(shape, 0), fill: col.bg }];
	if (col.border && shape !== "square")
		parts.push({
			d: tile(shape, 0.5),
			fill: "none",
			stroke: col.border,
			vectorEffect: "non-scaling-stroke",
		});
	chars.forEach((ch, i) => {
		const g = glyphs[ch];
		if (g)
			parts.push({
				d: place(g[1], Number(x.toFixed(2)), Number(base.toFixed(2)), k),
				fill: i === 0 ? col.l1 : col.l2,
			});
		x += (advances[i] as number) * k;
	});
	if (showTilde && col.tilde) {
		const T = geo.tilde;
		const w = T.len;
		const x0 = VB / 2 - w / 2;
		const x1 = x0 + w;
		const cx = VB / 2;
		const y = base + T.drop;
		const b = T.amp;
		parts.push({
			d: `M${n(x0)} ${n(y)}C${n(x0 + 0.2 * w)} ${n(y - b)} ${n(x0 + 0.3 * w)} ${n(y - b)} ${n(cx)} ${n(y)}C${n(cx + 0.2 * w)} ${n(y + b)} ${n(x1 - 0.2 * w)} ${n(y + b)} ${n(x1)} ${n(y)}`,
			fill: "none",
			stroke: col.tilde,
			strokeWidth: T.w,
			strokeLinecap: "round",
		});
	}
	return { label: options.label ?? app?.name ?? letters, parts };
}

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** The icon as a standalone SVG, the same as those of the guide. */
export function appIconSvg(options: AppIconOptions = {}, px = 128): string {
	const { label, parts } = appIcon(options);
	const attrs = (p: AppIconPart) =>
		[
			`fill="${p.fill}"`,
			p.stroke ? `stroke="${p.stroke}"` : "",
			p.strokeWidth ? `stroke-width="${p.strokeWidth}"` : "",
			p.strokeLinecap ? `stroke-linecap="${p.strokeLinecap}"` : "",
			p.vectorEffect ? `vector-effect="${p.vectorEffect}"` : "",
			`d="${p.d}"`,
		]
			.filter(Boolean)
			.join(" ");
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 128 128" role="img"><title>${escapeXml(label)}</title>${parts.map((p) => `<path ${attrs(p)}></path>`).join("")}</svg>`;
}
