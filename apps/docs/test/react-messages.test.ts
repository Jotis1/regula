import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { es } from "@jotis-me/react";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const SRC = join(import.meta.dirname, "../../../packages/react/src");
const FILES = ["components", "internal"].flatMap((dir) =>
	readdirSync(join(SRC, dir))
		.filter((f) => f.endsWith(".tsx"))
		.map((f) => `${dir}/${f}`),
);
const read = (file: string) => readFileSync(join(SRC, file), "utf8");

// Names that no language translates: stores, platforms, fonts, the color format and the key
const NAMES = new Set([
	...["Google Play", "App Store", "Mac App Store", "Galaxy Store", "AppGallery"],
	...["Twitch", "YouTube"],
	...["Inter", "Inter, sans-serif", "Georgia", "Georgia, serif", "Mono"],
	...["Hex", "esc", "EyeDropper"],
]);
const KEYS = /^(Arrow(Up|Down|Left|Right)|Home|End|Enter|Escape|Backspace|Delete|ContextMenu)$/;
const MARKUP = /^(className|style|d|type|role|href|src)$/;

/** Types, imports, classes and developer messages: strings nobody using the app reads. */
function isCode(node: ts.Node): boolean {
	for (let n: ts.Node | undefined = node; n; n = n.parent) {
		if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n) || ts.isTypeNode(n)) return true;
		if (ts.isJsxAttribute(n) && MARKUP.test(n.name.getText())) return true;
		if (ts.isCallExpression(n) && /^(cx|console\.\w+|warn(Extra|Series))$/.test(n.expression.getText()))
			return true;
		if (ts.isNewExpression(n) && n.expression.getText() === "Error") return true;
	}
	return false;
}

/** Texts for the user written in the code: any JSX text, and literals that start like a sentence or carry an accent. */
function textsIn(name: string, code: string): string[] {
	const source = ts.createSourceFile(name, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
	const found: string[] = [];
	const visit = (node: ts.Node) => {
		let text = "";
		if (ts.isJsxText(node)) text = node.text.trim();
		else if (ts.isStringLiteralLike(node)) text = node.text;
		else if (ts.isTemplateExpression(node))
			text = [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join("…").trim();
		const reads = ts.isJsxText(node) ? /\p{L}{2}/u : /^\p{Lu}\p{Ll}|[áéíóúñ¿¡]/u;
		if (reads.test(text) && !NAMES.has(text) && !KEYS.test(text) && !isCode(node))
			found.push(`${name}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1} «${text}»`);
		ts.forEachChild(node, visit);
	};
	visit(source);
	return found;
}

describe("textos de @jotis-me/react (LOC-003 y LOC-004)", () => {
	it("ningún componente lleva textos escritos: salen del catálogo", () => {
		expect(FILES.flatMap((file) => textsIn(file, read(file)))).toEqual([]);
	});

	it("la ficha de RegulaMessages nombra los componentes que no lo ven", () => {
		const page = readFileSync(
			join(import.meta.dirname, "../src/content/components/regula-messages.md"),
			"utf8",
		);
		const listed = (page.match(/Los que no lo ven[\s\S]*/)?.[0].match(/: (`.*)\.$/m)?.[1] ?? "").match(
			/\w+(?=`)/g,
		);
		const server = FILES.filter((f) => f.startsWith("components/"))
			.filter((f) => /\bes\./.test(read(f)) && !read(f).includes('"use client"'))
			.map((f) => f.slice("components/".length, -".tsx".length));
		expect(listed).toEqual(server);
	});

	it("el detector encuentra un texto en el JSX, en un valor por defecto y en una frase a trozos", () => {
		const code =
			// biome-ignore lint/suspicious/noTemplateCurlyInString: it is the code the detector reads
			'function A({ label = "Cerrar" }) { return <a title={`Página ${n} de ${t}`} className="Mal">hola</a>; }';
		expect(textsIn("a.tsx", code).map((t) => t.split(" «")[1])).toEqual([
			"Cerrar»",
			"Página … de …»",
			"hola»",
		]);
	});

	// Read from the catalog (`m.close`, `es.close`) or named in a `Pick<Messages, …>`, as CalendarView does
	it("cada clave del catálogo la usa algún componente", () => {
		const code = FILES.map(read).join("\n");
		const unused = Object.keys(es).filter(
			(key) => !new RegExp(`\\b(m|es)\\.${key}\\b|\\| "${key}"`).test(code),
		);
		expect(unused).toEqual([]);
	});
});
