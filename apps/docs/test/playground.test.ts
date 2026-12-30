import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { starts as startsEn } from "../src/lib/i18n/en/starts";
import { playground as texts } from "../src/lib/i18n/es/playground";
import {
	type ContentOption,
	childrenOf,
	codeOf,
	controlsOf,
	disabledProps,
	importsOf,
	initialState,
	jsxOf,
	type Playground,
	propsFor,
	type State,
} from "../src/lib/playground";
import { resolveIcons } from "../src/lib/playground-icons";
import { playgroundOf, STARTS, startOf } from "../src/lib/playground-of";
import type { PropRow } from "../src/lib/props";
import { propsOf } from "../src/lib/props";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const dir = join(root, "apps/docs/src/content/components");
const pages = readdirSync(dir).map((f) => {
	const md = readFileSync(join(dir, f), "utf8");
	const field = (k: string) => md.match(new RegExp(`^${k}: "?([^"\\n]+)"?$`, "m"))?.[1];
	return {
		name: field("name") as string,
		interactive: field("interactive") === "true",
		source: field("source"),
	};
});
const rowsOf = (name: string, source?: string) =>
	propsOf(join(root, source ?? `packages/react/src/components/${name}.tsx`), name);

/** Syntax errors of a TSX snippet (what someone who pastes it into a .tsx would see). */
function syntaxErrors(code: string): string[] {
	const out = ts.transpileModule(code, {
		fileName: "Ejemplo.tsx",
		reportDiagnostics: true,
		compilerOptions: {
			jsx: ts.JsxEmit.Preserve,
			module: ts.ModuleKind.ESNext,
			target: ts.ScriptTarget.ESNext,
		},
	});
	return (out.diagnostics ?? []).map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
}

const button = () => playgroundOf("Button", rowsOf("Button"), { interactive: false, dark: false });

describe("playground", () => {
	it("Button: selectores de hierarchy y size, interruptores de destructive y loading, y selectores de icono", () => {
		const pg = button();
		// The text between the tags is a text field, and `disabled`, a native attribute with a toggle
		expect(pg?.controls.map((c) => `${c.kind}:${c.prop}`)).toEqual([
			"text:children",
			"icon:iconLeading",
			"icon:iconTrailing",
			"icon:iconOnly",
			"choice:hierarchy",
			"choice:size",
			"toggle:destructive",
			"toggle:loading",
			"toggle:disabled",
		]);
		expect(pg?.controls.find((c) => c.prop === "hierarchy")).toMatchObject({
			values: ["primary", "secondary", "tertiary", "link-color", "link-gray"],
			default: "primary",
		});
	});

	it("en inglés, el código y los atajos salen en inglés y las props son las mismas", () => {
		const pg = playgroundOf("Button", rowsOf("Button"), { interactive: false, dark: false, lang: "en" });
		if (!pg) throw new Error("Button debería tener playground");
		expect(pg.controls).toEqual(button()?.controls);
		expect(codeOf(pg, initialState(pg)).next).toContain("<Button>New expense</Button>");
		expect(pg.start.shortcuts?.map((s) => s.label)).toEqual(["Confirm a deletion", "Saving", "Go back"]);
		expect(startOf("Button")).toBe(STARTS.Button);
	});

	it("cada texto de un punto de partida tiene su inglés, y no sobra ninguno", () => {
		const TEXT = /^(label|reason|name|children)$/;
		for (const [name, texts] of Object.entries(startsEn)) {
			const all = new Set<string>();
			const written: string[] = [];
			const look = (value: unknown, key = "") => {
				if (typeof value === "string") {
					all.add(value);
					if (TEXT.test(key)) written.push(value);
				} else if (value && typeof value === "object")
					for (const [k, v] of Object.entries(value)) look(v, Array.isArray(value) ? key : k);
			};
			look(STARTS[name]);
			expect(
				Object.keys(texts).filter((text) => !all.has(text)),
				`${name}: sobran`,
			).toEqual([]);
			expect(
				written.filter((text) => !(text in texts) && !/^[a-z]+[A-Z]?\w*$/.test(text)),
				name,
			).toEqual([]);
		}
	});

	it("excluye las props controladas y de estado", () => {
		const props = controlsOf(rowsOf("Modal"), texts).map((c) => c.prop);
		expect(props).not.toContain("open");
		expect(props).not.toContain("contained");
		expect(props).toContain("layout");
	});

	it("el código solo lleva lo que cambia respecto al valor por defecto, y es JSX válido de @jotis-me/react", () => {
		const pg = button();
		if (!pg) throw new Error("Button debería tener playground");
		const state = initialState(pg);
		expect(jsxOf(pg, state)).toBe("<Button>Nuevo gasto</Button>");
		const { next, astro } = codeOf(pg, { ...state, hierarchy: "secondary", loading: true });
		expect(next).toBe(
			'import { Button } from "@jotis-me/react";\n\n<Button hierarchy="secondary" loading>Nuevo gasto</Button>',
		);
		expect(astro).toContain('<Button hierarchy="secondary" loading>');
		expect(syntaxErrors(next)).toEqual([]);
	});

	it.each([
		["BarChart", "legend"],
		["Tooltip", "arrow"],
	])("%s: elegir false en %s se escribe en el código", (name, prop) => {
		const pg = playgroundOf(name, rowsOf(name), { interactive: true, dark: false });
		if (!pg) throw new Error(`${name} debería tener playground`);
		expect(jsxOf(pg, { ...initialState(pg), [prop]: "false" })).toContain(`${prop}={false}`);
	});

	it("un interactivo lleva client:load en Astro y los datos van como expresiones", () => {
		const pg = playgroundOf("Tabs", rowsOf("Tabs"), { interactive: true, dark: false });
		if (!pg) throw new Error("Tabs debería tener playground");
		const { astro } = codeOf(pg, initialState(pg));
		expect(astro).toMatch(/<Tabs\n\tclient:load\n/);
		// With or without indentation, depending on whether it comes from a preset value or from the start: what
		// counts is that it is an expression
		expect(astro).toMatch(/items=\{\[\s*\{\s*"?id"?:\s*"resumen"/);
	});

	it("en los que tienen playground, el código de cada estado extremo es JSX válido que importa de @jotis-me/react", () => {
		let count = 0;
		for (const { name, interactive, source } of pages) {
			const pg = playgroundOf(name, rowsOf(name, source), { interactive, dark: false });
			if (!pg) continue;
			count++;
			// The panel does not offer to remove a required prop, so it has to start with a value
			const start = initialState(pg);
			for (const c of pg.controls)
				if ((c.kind === "icon" || c.kind === "content") && c.required)
					expect(start[c.prop], `${name}.${c.prop}`).toBeDefined();
			// Being open has no control: passing it would leave the example stuck, open or closed
			expect(
				pg.controls.filter((c) => /^(is|default)?open$/i.test(c.prop)),
				name,
			).toEqual([]);
			// The extreme states of the choices and toggles; the other controls, as they start
			const extreme = (pick: "first" | "last"): State => {
				const out: State = {};
				for (const c of pg.controls) {
					if (c.kind === "toggle") out[c.prop] = pick === "last";
					else if (c.kind === "choice")
						out[c.prop] = pick === "first" ? c.values[0] : c.values.at(-1);
				}
				return out;
			};
			const first = { ...initialState(pg), ...extreme("first") };
			const last = { ...initialState(pg), ...extreme("last") };
			for (const state of [initialState(pg), first, last]) {
				const { next, astro } = codeOf(pg, state);
				// The component goes first; after it, what its content uses (a `Button` inside `ToastProvider`)
				const imports = next.replace(/^"use client";\n\n/, "");
				expect(
					imports.startsWith(`import { ${name}`) &&
						/^import \{[^}]*\} from "@jotis-me\/react";/.test(imports),
					name,
				).toBe(true);
				expect(syntaxErrors(next), `${name}\n${next}`).toEqual([]);
				expect(syntaxErrors(astro.replace(/^---[\s\S]*?---\n/, "")), name).toEqual([]);
			}
		}
		expect(count).toBeGreaterThan(40);
	}, 120_000); // reads the types of every component with react-docgen-typescript

	it("un number da un campo numérico con su rango y su valor por defecto; la prop que no es de icono no da selector", () => {
		const rows: PropRow[] = [
			{ name: "value", type: "number", required: false, description: "" },
			{ name: "max", type: "number", required: false, defaultValue: "100", description: "" },
			{ name: "iconTrailing", type: "ReactNode", required: false, description: "" },
			{ name: "onClick", type: "() => void", required: false, description: "" },
		];
		expect(controlsOf(rows, texts, { max: { kind: "number", min: 1, step: 5 } })).toEqual([
			{ kind: "number", prop: "value" },
			{ kind: "number", prop: "max", min: 1, step: 5, default: 100 },
			{ kind: "icon", prop: "iconTrailing" },
		]);
	});

	it("a text of several lines and a component with a hook go over the JSX, each one ready to copy", () => {
		// biome-ignore lint/suspicious/noTemplateCurlyInString: it is the text that has to be escaped
		const TEXT = "a\n`${b}\\`";
		const state = { code: "Dos líneas", children: "Avisar" };
		const pg = {
			name: "Demo",
			start: { props: { code: "Dos líneas" } },
			interactive: true,
			controls: [
				{
					kind: "content",
					prop: "code",
					options: [{ label: "Dos líneas", value: TEXT, code: JSON.stringify(TEXT) }],
				},
				{
					kind: "content",
					prop: "children",
					options: [
						{
							label: "Avisar",
							value: {},
							code: "<Avisar />",
							setup: "function Avisar() {\n\tuseToast();\n\treturn null;\n}",
							imports: ["useToast"],
						},
					],
				},
			],
		} as unknown as Playground;
		const { next, lines } = codeOf(pg, state);
		expect(next.startsWith('"use client";\n\nimport { Demo, useToast }')).toBe(true);
		// biome-ignore lint/suspicious/noTemplateCurlyInString: it is the text already escaped
		expect(next).toContain("const code = `a\n\\`\\${b}\\\\\\``;");
		expect(next).toContain("code={code}");
		expect(next).toContain("function Avisar() {");
		expect(syntaxErrors(next)).toEqual([]);
		// The marked lines are the ones of the prop, in its constant and in the JSX
		const text = next.split("\n");
		expect(
			lines.next.code?.map((n) => text[n - 1]?.trim()).some((l) => l?.startsWith("const code")),
		).toBe(true);
		expect(lines.next.children?.map((n) => text[n - 1]).join("\n")).toContain("<Avisar />");
	});

	it("a choice without default starts empty, unless the component needs it", () => {
		const row = { name: "fill", type: '"red" - "amber"', description: "" };
		const start = (required: boolean) => {
			const controls = controlsOf([{ ...row, required }], texts);
			return initialState({ start: {}, controls }).fill;
		};
		expect(start(false)).toBeUndefined();
		expect(start(true)).toBe("red");
	});

	it("a start value with decimals sets the step, so the field does not round it", () => {
		const rows: PropRow[] = [{ name: "value", type: "number", required: true, description: "" }];
		expect(controlsOf(rows, texts, {}, { value: 4.5 })).toEqual([
			{ kind: "number", prop: "value", step: 0.1 },
		]);
		expect(controlsOf(rows, texts, {}, { value: 4 })).toEqual([{ kind: "number", prop: "value" }]);
	});

	it("un ajuste hidden quita el control y uno de content lo crea aunque el tipo no dé selector", () => {
		const rows: PropRow[] = [
			{ name: "size", type: '"sm" - "md"', required: false, description: "" },
			{ name: "avatar", type: "ReactNode", required: false, description: "" },
		];
		const options: ContentOption[] = [{ label: "Iniciales", value: "AD", code: '"AD"' }];
		expect(
			controlsOf(rows, texts, { size: { kind: "hidden" }, avatar: { kind: "content", options } }).map(
				(c) => c.kind,
			),
		).toEqual(["content"]);
	});

	it("números, iconos y contenido: la prop se pasa con su valor y el código la escribe, con sus imports", () => {
		const options: ContentOption[] = [
			{ label: "Avatar", value: "AVATAR", code: '<Avatar initials="AD" />', imports: ["Avatar"] },
		];
		const pg: Playground = {
			name: "Badge",
			interactive: false,
			dark: false,
			start: { children: "Pagado" },
			controls: [
				{ kind: "number", prop: "count", default: 1 },
				{ kind: "icon", prop: "icon" },
				{ kind: "content", prop: "avatar", options },
			],
		};
		const state: State = { count: 75, icon: "Plus", avatar: "Avatar" };
		expect(propsFor(pg, state)).toEqual({ count: 75, icon: "Plus", avatar: "AVATAR" });
		const { next } = codeOf(pg, state);
		expect(next).toBe(
			'import { Badge, Avatar } from "@jotis-me/react";\nimport { Plus } from "@untitledui/icons";\n\nexport default function Page() {\n\treturn (\n\t\t<Badge count={75} icon={Plus} avatar={<Avatar initials="AD" />}>Pagado</Badge>\n\t);\n}',
		);
		expect(syntaxErrors(next)).toEqual([]);
		// Without an icon or an avatar, they are neither passed nor written
		const cleared: State = { count: 1, icon: undefined, avatar: undefined };
		expect(propsFor(pg, cleared)).toEqual({ count: 1 });
		expect(codeOf(pg, cleared).next).not.toContain("Avatar");
	});

	it("Skeleton: width es un campo numérico y se escribe como expresión", () => {
		const pg = playgroundOf("Skeleton", rowsOf("Skeleton"), { interactive: false, dark: false });
		if (!pg) throw new Error("Skeleton debería tener playground");
		expect(pg.controls.some((c) => c.kind === "number" && c.prop === "width")).toBe(true);
		const { next } = codeOf(pg, { ...initialState(pg), width: 75 });
		expect(next).toContain("width={75}");
		expect(propsFor(pg, { width: 75 }).width).toBe(75);
	});

	it("value de un componente controlado (con onChange) no tiene control", () => {
		const rows: PropRow[] = [
			{ name: "value", type: "number", required: false, description: "" },
			{ name: "onChange", type: "(v: number) => void", required: false, description: "" },
		];
		expect(controlsOf(rows, texts)).toEqual([]);
	});

	it("Button: solo icono desactiva los iconos de los lados y el texto, pide el label y vuelve con su valor al quitarlo", () => {
		const pg = button();
		if (!pg) throw new Error("Button debería tener playground");
		const state: State = { ...initialState(pg), iconLeading: "Plus", iconOnly: "Plus" };
		expect(Object.keys(disabledProps(pg, state))).toEqual(["iconLeading", "iconTrailing", "children"]);
		expect(disabledProps(pg, state).iconLeading).toMatch(/solo icono/i);
		expect(propsFor(pg, state)).toMatchObject({ iconOnly: "Plus", label: "Nuevo gasto" });
		expect(propsFor(pg, state)).not.toHaveProperty("iconLeading");
		expect(childrenOf(pg, state)).toBeUndefined();
		const { next } = codeOf(pg, state);
		expect(next).toContain('<Button iconOnly={Plus} label="Nuevo gasto" />');
		expect(next).toContain('import { Plus } from "@untitledui/icons";');
		expect(next).not.toContain("iconLeading");
		// Without iconOnly, the left icon that was there comes back
		const back: State = { ...state, iconOnly: undefined };
		expect(disabledProps(pg, back)).toEqual({});
		expect(propsFor(pg, back).iconLeading).toBe("Plus");
		expect(childrenOf(pg, back)).toBe("Nuevo gasto");
	});

	it("a native attribute gets its control, a computed default is no value and a callback starts without one", () => {
		const rows = [
			{
				name: "hierarchy",
				type: '"a" - "b"',
				required: false,
				defaultValue: 'x ? "a" : "b"',
				description: "",
			},
			{ name: "size", type: "number", required: false, defaultValue: "4", description: "" },
			{
				name: "onAdd",
				type: "(() => void)",
				required: false,
				defaultValue: undefined,
				description: "",
			},
		];
		const pg: Playground = {
			name: "Button",
			start: {},
			controls: controlsOf(rows, texts, {
				disabled: { kind: "toggle" },
				onAdd: {
					kind: "content",
					options: [{ label: "Con botón", value: () => {}, code: "() => {}" }],
				},
			}),
			interactive: false,
			dark: false,
		};
		const state = initialState(pg);
		expect(state).toEqual({ hierarchy: undefined, size: 4, onAdd: undefined, disabled: false });
		// A number in its default is not written either
		expect(jsxOf(pg, state)).toBe("<Button />");
		expect(jsxOf(pg, { ...state, size: 5, disabled: true })).toBe("<Button size={5} disabled />");
	});

	it("un interruptor que por defecto va encendido se escribe al apagarlo", () => {
		const pg: Playground = {
			name: "Input",
			start: {},
			controls: [{ kind: "toggle", prop: "revealable", default: true }],
			interactive: false,
			dark: false,
		};
		expect(jsxOf(pg, { revealable: true })).toBe("<Input />");
		expect(jsxOf(pg, { revealable: false })).toBe("<Input revealable={false} />");
	});

	it("una regla mira la opción elegida por su nombre, y lo que quita no se importa", () => {
		const pg = {
			name: "Message",
			start: {
				rules: [{ when: { link: ["Sin archivo"] }, disable: ["file"], reason: "No lleva." }],
			},
			controls: [
				{ kind: "content", prop: "link", options: [{ label: "Sin archivo", value: { href: "#" } }] },
				{
					kind: "content",
					prop: "file",
					options: [{ label: "Uno", value: "a", code: "<Avatar />", imports: ["Avatar"] }],
				},
			],
		} as unknown as Playground;
		expect(importsOf(pg, { file: "Uno" })["@jotis-me/react"]).toEqual(["Message", "Avatar"]);
		expect(propsFor(pg, { file: "Uno", link: "Sin archivo" })).toEqual({ link: { href: "#" } });
		expect(importsOf(pg, { file: "Uno", link: "Sin archivo" })["@jotis-me/react"]).toEqual(["Message"]);
	});

	it("los iconos dentro de objetos y listas se escriben como identificador y se importan", () => {
		const pg: Playground = {
			name: "ButtonGroup",
			interactive: false,
			dark: false,
			start: { props: { items: [{ value: "a", label: "A", icon: "Clock" }] } },
			controls: [],
		};
		const { next } = codeOf(pg, {});
		expect(next).toContain('import { Clock } from "@untitledui/icons";');
		expect(next).toContain("icon: Clock");
		expect(syntaxErrors(next)).toEqual([]);
	});

	it("las props con nombres de icono pasan a componentes, también dentro de objetos y listas, sin tocar fechas", () => {
		const date = new Date(2026, 10, 12);
		const out = resolveIcons({
			iconLeading: "Plus",
			items: [{ icon: "Clock", label: "Clock" }],
			day: date,
		});
		expect(typeof out.iconLeading).toBe("function");
		expect(typeof out.items[0]?.icon).toBe("function");
		expect(out.items[0]?.label).toBe("Clock");
		expect(out.day).toBe(date);
	});

	it("un selector con false o números convierte el texto al valor y no escribe el valor por defecto", () => {
		const rows: PropRow[] = [
			{ name: "digits", type: "4 - 6", required: false, defaultValue: "6", description: "" },
			{
				name: "legend",
				type: 'false | "bottom" | "right"',
				required: false,
				defaultValue: "false",
				description: "",
			},
		];
		const controls = controlsOf(rows, texts);
		expect(controls).toMatchObject([
			{ kind: "choice", prop: "digits", values: ["4", "6"], coerce: true, default: "6" },
			{
				kind: "choice",
				prop: "legend",
				values: ["false", "bottom", "right"],
				coerce: true,
				default: "false",
			},
		]);
		const pg: Playground = { name: "X", interactive: false, dark: false, start: {}, controls };
		expect(propsFor(pg, { digits: "4", legend: "false" })).toEqual({ digits: 4, legend: false });
		expect(codeOf(pg, { digits: "4", legend: "right" }).next).toContain(
			'<X digits={4} legend="right" />',
		);
	});

	it("an optional function starts without a value, not with its first option", () => {
		const options = [{ label: "Con flechas", value: () => {}, code: "() => {}" }];
		const controls = [{ kind: "content" as const, prop: "onNext", options }];
		expect(initialState({ start: {}, controls })).toEqual({ onNext: undefined });
	});

	it("cada punto de partida es de un componente que existe", () => {
		const names = new Set(pages.map((p) => p.name));
		expect(Object.keys(STARTS).filter((n) => !names.has(n))).toEqual([]);
	});
});
