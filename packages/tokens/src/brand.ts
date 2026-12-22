// The brand tokens recalculated from another color: for an app made with Regula in a client's color.
import { colors, shadows, type ThemedToken } from "@jotis-me/tokens";

/** Lightness, chroma and hue (radians) in OKLCH, where equal lightness looks equally light. */
type Lch = [l: number, c: number, h: number];
type Rgb = [r: number, g: number, b: number];

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
/** Position of step 600, the one of the buttons, in the scale. */
const SOLID = STEPS.indexOf(600);
/** Below this, the light steps of an almost black color would not show on a dark background. */
const MIN_LIGHTNESS = 0.45;

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

function linearOf(hex: string): Rgb {
	const channel = (i: number) => toLinear(Number.parseInt(hex.slice(i, i + 2), 16) / 255);
	return [channel(1), channel(3), channel(5)];
}

// OKLab matrices: https://bottosson.github.io/posts/oklab/
function lchOf(hex: string): Lch {
	const [r, g, b] = linearOf(hex);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
	const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
	return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
}

function linearFrom([L, C, H]: Lch): Rgb {
	const A = C * Math.cos(H);
	const B = C * Math.sin(H);
	const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
	const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
	const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
}

/** The color in hex, with less chroma if sRGB cannot show it. */
function hexOf([L, chroma, H]: Lch): string {
	let C = chroma;
	while (C > 0 && linearFrom([L, C, H]).some((v) => v < -1e-4 || v > 1.0001)) C -= 0.002;
	const channel = (v: number) => Math.round(255 * toGamma(Math.min(1, Math.max(0, v))));
	return `#${linearFrom([L, Math.max(C, 0), H])
		.map((v) => channel(v).toString(16).padStart(2, "0"))
		.join("")}`;
}

/** Contrast of a color with white text on it (WCAG). */
function contrastWithWhite(hex: string): number {
	const [r, g, b] = linearOf(hex);
	return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

/** Regula's own scale, from the lightest to the darkest, which only the dark theme uses. */
const SCALE = [
	...STEPS.map((step) => colors[`utility-brand-${step}`].light),
	colors["utility-brand-50"].dark,
];

/** Each step of Regula's scale with the one that takes its place. */
function scaleFrom(color: string): Map<string, string> {
	const [l, chroma, hue] = lchOf(color);
	let solid = color;
	let lightness = l;
	while (contrastWithWhite(solid) < 4.5) {
		lightness -= 0.005;
		solid = hexOf([lightness, chroma, hue]);
	}
	const [refL, refC] = lchOf(SCALE[SOLID] as string);
	return new Map(
		SCALE.map((hex, i) => {
			if (i === SOLID) return [hex, solid];
			const [L, C] = lchOf(hex);
			const next =
				i > SOLID
					? (L * lightness) / refL
					: 1 - ((1 - L) * (1 - Math.max(lightness, MIN_LIGHTNESS))) / (1 - refL);
			return [hex, hexOf([next, (C * chroma) / refC, hue])];
		}),
	);
}

/**
 * CSS that swaps the brand tokens, in light and dark, for a scale made from another color: `brandCss("#0057b8")`.
 * Load it next to `tokens.css`, in any order. The buttons take the color as it is, or a darker one if white text cannot
 * be read on it. Throws if the color is not `#rgb` or `#rrggbb`, so it is safe with a color from a database.
 */
export function brandCss(color: string): string {
	if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(color))
		throw new Error(`brandCss: the color has to be #rgb or #rrggbb, not ${JSON.stringify(color)}`);
	const hex = (color.length === 4 ? color.replace(/[^#]/g, "$&$&") : color).toLowerCase();
	const scale = scaleFrom(hex);
	const swap = (value: string) => value.replace(/#[\da-f]{6}/g, (tone) => scale.get(tone) ?? tone);
	const changed = Object.entries<ThemedToken>({ ...colors, ...shadows }).filter(
		([name, { light, dark }]) =>
			!name.startsWith("utility-indigo") && (swap(light) !== light || swap(dark) !== dark),
	);
	const block = (selector: string, theme: "light" | "dark") =>
		`${selector} {\n${changed.map(([name, value]) => `\t--${name}: ${swap(value[theme])};`).join("\n")}\n}\n`;
	// The doubled selector wins over tokens.css whichever loads first
	return [
		block(":root:root", "light"),
		block(".dark-mode.dark-mode", "dark"),
		block(".light-mode.light-mode", "light"),
	].join("\n");
}
