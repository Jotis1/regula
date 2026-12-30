// Table of props of a component, read from its types in the build (react-docgen-typescript).
import { join } from "node:path";
import { type ComponentDoc, type PropItem, withCustomConfig } from "react-docgen-typescript";
import ts from "typescript";

export interface PropRow {
	name: string;
	type: string;
	required: boolean;
	defaultValue?: string;
	description: string;
}

// Path from the folder of the build (apps/docs): import.meta.url points to dist/ once bundled. Without `propFilter`:
// `propsOf` keeps the component's own props and `nativeOf` the ones inherited from HTML/React.
const tsconfig = join(process.cwd(), "tsconfig.json");
const parser = withCustomConfig(tsconfig, {
	shouldExtractLiteralValuesFromEnum: true,
	shouldRemoveUndefinedFromOptional: true,
	savePropValueAsString: true,
});

const { options } = ts.parseJsonConfigFileContent(
	ts.readConfigFile(tsconfig, ts.sys.readFile).config,
	ts.sys,
	process.cwd(),
);
// Every program shares the parsed files (React, the DOM types...), which is most of the cost. The program itself is not
// shared: with one for the whole package, the values of a union come out in another order ("sm", "md", "xs").
const host = ts.createCompilerHost(options);
const readSource = host.getSourceFile;
const sources = new Map<string, ts.SourceFile | undefined>();
host.getSourceFile = (name, ...rest) => {
	if (!sources.has(name)) sources.set(name, readSource(name, ...rest));
	return sources.get(name);
};

/** A program with these files, on the parsed files that all of them share. */
export const programOf = (files: string[]) => ts.createProgram(files, options, host);

// The card and the JSON ask for props and attributes of the same component
const parsed = new Map<string, ComponentDoc[]>();
function docsOf(file: string): ComponentDoc[] {
	let docs = parsed.get(file);
	if (!docs) {
		docs = parser.parseWithProgramProvider(file, () => programOf([file]));
		parsed.set(file, docs);
	}
	return docs;
}

const inheritedFrom = (p: PropItem) => !!p.parent && /node_modules/.test(p.parent.fileName);

export interface NativeTarget {
	/** HTML element that the attributes are forwarded to; `null` if the type only inherits the global ones. */
	element: string | null;
	/** Attributes specific to that element that the type accepts, in alphabetical order. */
	attributes: string[];
}

// React interfaces with the attributes specific to an element, in the order in which they are shown
const ELEMENT_OF: Record<string, string> = {
	ButtonHTMLAttributes: "button",
	AnchorHTMLAttributes: "a",
	InputHTMLAttributes: "input",
	TextareaHTMLAttributes: "textarea",
	SelectHTMLAttributes: "select",
	FormHTMLAttributes: "form",
	ImgHTMLAttributes: "img",
};
const ELEMENTS = Object.values(ELEMENT_OF);
// Global ones (named as a block) and ref/key (they are not attributes)
const GLOBAL = new Set(["HTMLAttributes", "AriaAttributes", "DOMAttributes"]);
const IGNORED = new Set(["RefAttributes", "Attributes"]);

/** Native attributes that the component `name` of `file` forwards, one per element; `[]` if it inherits nothing. */
export function nativeOf(file: string, name: string): NativeTarget[] {
	const doc = docsOf(file).find((d) => d.displayName === name);
	if (!doc) throw new Error(`No encuentro el componente ${name} en ${file}`);
	const byElement = new Map<string, Set<string>>();
	let inherits = false;
	for (const p of Object.values(doc.props)) {
		if (!inheritedFrom(p)) continue;
		const parent = (p.parent as { name: string }).name;
		if (IGNORED.has(parent)) continue;
		inherits = true;
		if (GLOBAL.has(parent)) continue;
		const element = ELEMENT_OF[parent];
		if (!element) {
			throw new Error(
				`${name} hereda de ${parent}: añádela a ELEMENT_OF en apps/docs/src/lib/props.ts`,
			);
		}
		byElement.set(element, (byElement.get(element) ?? new Set()).add(p.name));
	}
	if (!inherits) return [];
	if (byElement.size === 0) return [{ element: null, attributes: [] }];
	return ELEMENTS.filter((el) => byElement.has(el)).map((element) => ({
		element,
		attributes: [...(byElement.get(element) as Set<string>)].sort(),
	}));
}

/** Props of the exported component `name` in `file`, in the order in which they are declared. */
export function propsOf(file: string, name: string): PropRow[] {
	const doc = docsOf(file).find((d) => d.displayName === name);
	if (!doc) throw new Error(`No encuentro el componente ${name} en ${file}`);
	// Only the component's own props: the ones inherited from HTML/React are reported by `nativeOf`
	return Object.values(doc.props)
		.filter((p) => !inheritedFrom(p))
		.map((p) => {
			const values =
				p.type.name === "enum" ? (p.type.value as { value: string }[] | undefined) : undefined;
			return {
				name: p.name,
				type: values ? values.map((v) => v.value).join(" - ") : p.type.name,
				required: p.required,
				defaultValue: p.defaultValue?.value === undefined ? undefined : String(p.defaultValue.value),
				description: p.description,
			};
		});
}
