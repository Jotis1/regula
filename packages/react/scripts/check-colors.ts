// Forbids hex colours and utilities of the raw Tailwind palette in the components:
// every colour comes from a semantic token. Usage: bun run scripts/check-colors.ts src
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** Files with a palette of their own documented in the guide. Each exception carries its reason. */
export const ALLOWED: Record<string, string> = {
	"components/AppIcon.tsx": "El tono de cada app vive solo en su icono (guía, «Iconos de app»).",
	"app-icon/data.ts": "La paleta y las letras de cada app (guía, «Iconos de app»).",
	"app-icon/index.ts": "Los blancos y neutros fijos del icono de app (guía, «Iconos de app»).",
	"components/CreditCard.tsx":
		"La tarjeta es un objeto: sus colores no cambian con el tema (ficha de CreditCard).",
	"internal/device-frames.ts":
		"Los marcos del iPhone y del MacBook son el dispositivo: sus colores no cambian con el tema (fichas de PhoneMockup y LaptopMockup).",
	"internal/traffic-lights.tsx": "Los colores del semáforo son fijos (fichas de BrowserFrame y Terminal).",
	"components/VideoPlayer.tsx": "Controles en blanco y negro fijos sobre el vídeo (ficha de VideoPlayer).",
	"components/TextEditor.tsx":
		"Las 16 muestras del selector de color del texto son datos que se escriben en el contenido, no estilo (ficha de TextEditor).",
};

const PALETTE =
	"slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const PREFIX =
	"bg|text|border|border-[trblxy]|ring|ring-offset|outline|fill|stroke|from|via|to|divide|placeholder|shadow|decoration|accent|caret";
// `bg-indigo-600`, `hover:text-gray-500/50`; not `bg-utility-neutral-300`, which is a token
const RAW_UTILITY = new RegExp(
	String.raw`(?<![\w-])(?:[\w-]+:)*(?:${PREFIX})-(?:(?:${PALETTE})-\d{2,3}|white|black)(?:\/\d+)?(?![\w-])`,
	"g",
);
const HEX = /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi;
// Colours written as a function: they count too, so that they do not slip in as `rgb(…)`
const FUNCTION = /\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[\d.]/gi;
// `text-white` and `fg-white` are tokens of the guide, not the raw palette
const TOKENS = new Set(["text-white", "text-fg-white"]);
/** One-line exception with its reason: `// color-fijo: <motivo de la guía>` on the line before. */
const EXCEPTION = /\/\/\s*color-fijo:\s*\S/;

export interface Finding {
	line: number;
	match: string;
	kind: "hex" | "paleta" | "función";
}

export function findRawColors(code: string): Finding[] {
	const out: Finding[] = [];
	const lines = code.split("\n");
	lines.forEach((text, i) => {
		if (i > 0 && EXCEPTION.test(lines[i - 1] as string)) return;
		for (const m of text.matchAll(HEX)) out.push({ line: i + 1, match: m[0], kind: "hex" });
		for (const m of text.matchAll(FUNCTION)) out.push({ line: i + 1, match: m[0], kind: "función" });
		for (const m of text.matchAll(RAW_UTILITY))
			if (!TOKENS.has(m[0].split(":").at(-1) as string))
				out.push({ line: i + 1, match: m[0], kind: "paleta" });
	});
	return out;
}

function files(dir: string): string[] {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(f) ? [p] : [];
	});
}

export function checkDir(dir: string): string[] {
	const problems: string[] = [];
	for (const file of files(dir)) {
		const rel = relative(dir, file).split(sep).join("/");
		if (rel in ALLOWED) continue;
		for (const f of findRawColors(readFileSync(file, "utf8")))
			problems.push(
				`${rel}:${f.line} ${f.kind === "hex" ? "color hex" : f.kind === "función" ? "color en función" : "paleta cruda"} «${f.match}»: usa un token semántico`,
			);
	}
	return problems;
}

if (import.meta.main) {
	const dir = process.argv[2] ?? "src";
	const problems = checkDir(dir);
	for (const p of problems) console.error(p);
	if (problems.length) {
		console.error(`\n${problems.length} colores fuera de los tokens.`);
		process.exit(1);
	}
	console.log("Sin colores fuera de los tokens.");
}
