// The types of the package that the props of a component use, read from the source like the props themselves
// (`explain-prop-types`): `TerminalItem`, `TableColumn`... The component page explains them under its props and the card
// of the MCP server carries them, so nobody has to guess the fields of an object.
import { join, resolve } from "node:path";
import ts from "typescript";
import { type PropRow, programOf } from "./props";
import { namesIn, OBJECT } from "./type-names";

export interface TypeRow {
	name: string;
	description: string;
	/** What it can be, one entry per alternative: `string`, `TerminalTask`. `{ ... }` is an object with `fields`. */
	accepts: string[];
	/** The fields of the object, if it is one. */
	fields: PropRow[];
	/** It is the props of this component: they are in its own card. */
	component?: string;
}

/** The whole catalogue of texts: its keys are read in the package, not in a card. */
const TOO_LONG = new Set(["Messages"]);
/** Explained in one line: what is inside only matters to who writes an icon component. */
const LEAVES = new Set(["IconProp"]);

interface Package {
	checker: ts.TypeChecker;
	/** Every type that the package exports, and every component, by name. */
	exported: Map<string, ts.Symbol>;
	/** Types written in the package that cannot be imported. */
	internal: Set<string>;
}
let read: Package | undefined;

function readPackage(): Package {
	if (read) return read;
	const root = resolve(process.cwd(), "../../packages/react/src");
	const index = join(root, "index.ts").replaceAll("\\", "/");
	const program = programOf([index]);
	const checker = program.getTypeChecker();
	const module = checker.getSymbolAtLocation(program.getSourceFile(index) as ts.SourceFile) as ts.Symbol;
	const exported = new Map(
		checker
			.getExportsOfModule(module)
			.map((s) => [s.name, s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s]),
	);
	const internal = new Set<string>();
	for (const file of program.getSourceFiles())
		if (/packages\/react\/src\//.test(file.fileName))
			for (const node of file.statements)
				if (
					(ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
					!exported.has(node.name.text)
				)
					internal.add(node.name.text);
	read = { checker, exported, internal };
	return read;
}

type TypeNode = ts.InterfaceDeclaration | ts.TypeAliasDeclaration;
const declarationOf = (symbol: ts.Symbol | undefined) =>
	symbol?.declarations?.find(
		(d): d is TypeNode => ts.isInterfaceDeclaration(d) || ts.isTypeAliasDeclaration(d),
	);

const oneLine = (text: string) =>
	text
		.replace(/\/\*[\s\S]*?\*\//g, "")
		.replace(/\s+/g, " ")
		.replace(/^\| /, "")
		.trim();

/** The alternatives of a union, without its parentheses. */
function alternatives(node: ts.TypeNode): ts.TypeNode[] {
	if (ts.isParenthesizedTypeNode(node) && ts.isUnionTypeNode(node.type)) return alternatives(node.type);
	return ts.isUnionTypeNode(node) ? node.types.flatMap(alternatives) : [node];
}

/** The type of a field as it is written, with the values of a short list (`"sm" - "md"`) in place of its name. */
function writtenType(node: ts.TypeNode, { checker }: Package): string {
	const parts = alternatives(node).flatMap((n) => {
		const symbol = ts.isTypeReferenceNode(n) ? checker.getSymbolAtLocation(n.typeName) : undefined;
		const alias = declarationOf(
			symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol,
		);
		if (!alias || !ts.isTypeAliasDeclaration(alias)) return [oneLine(n.getText())];
		const values = alternatives(alias.type);
		return values.every(ts.isLiteralTypeNode) ? values.map((v) => v.getText()) : [oneLine(n.getText())];
	});
	return [...new Set(parts)].filter((p) => p !== "undefined").join(" - ");
}

function fieldsOf(types: ts.Type[], pkg: Package): PropRow[] {
	const { checker } = pkg;
	const rows = new Map<string, PropRow & { seen: number }>();
	for (const type of types)
		for (const field of checker.getPropertiesOfType(type)) {
			const written = field.declarations?.find(
				(d): d is ts.PropertySignature | ts.MethodSignature =>
					ts.isPropertySignature(d) ||
					ts.isMethodSignature(d) ||
					ts.isPropertyAssignment(d) ||
					ts.isMethodDeclaration(d),
			);
			// What it inherits from HTML or React is not of the package
			if (!written || /node_modules/.test(written.getSourceFile().fileName)) continue;
			const text =
				ts.isPropertySignature(written) && written.type
					? writtenType(written.type, pkg)
					: checker.typeToString(
							checker.getTypeOfSymbol(field),
							undefined,
							ts.TypeFormatFlags.NoTruncation,
						);
			// `icon?: undefined`: this alternative does not have it
			if (!text) continue;
			const tag = field.getJsDocTags(checker).find((t) => t.name === "default");
			const row = {
				name: field.name,
				type: text,
				required: !(field.flags & ts.SymbolFlags.Optional),
				defaultValue: tag ? ts.displayPartsToString(tag.text) : undefined,
				description: ts.displayPartsToString(field.getDocumentationComment(checker)),
				seen: 1,
			};
			const before = rows.get(field.name);
			if (!before) rows.set(field.name, row);
			else {
				before.type = [...new Set([...before.type.split(" - "), ...text.split(" - ")])].join(" - ");
				before.required &&= row.required;
				before.description ||= row.description;
				before.seen++;
			}
		}
	return [...rows.values()].map(({ seen, ...row }) => ({
		...row,
		required: row.required && seen === types.length,
	}));
}

const isObject = (type: ts.Type) => !!(type.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection));

function rowOf(name: string, node: TypeNode, pkg: Package): TypeRow {
	const { checker, exported } = pkg;
	const symbol = exported.get(name) as ts.Symbol;
	const row = { name, description: ts.displayPartsToString(symbol.getDocumentationComment(checker)) };
	const component = name.replace(/Props$/, "");
	if (component !== name && exported.has(component)) return { ...row, accepts: [], fields: [], component };
	const type = checker.getDeclaredTypeOfSymbol(symbol);
	if (ts.isInterfaceDeclaration(node)) return { ...row, accepts: [OBJECT], fields: fieldsOf([type], pkg) };

	const objects: ts.Type[] = [];
	const onlyObjects = alternatives(node.type).every(ts.isTypeLiteralNode);
	const accepts = alternatives(node.type).map((n) => {
		const text = oneLine(n.getText());
		const written = ts.isTypeLiteralNode(n) && (n.members.length > 1 || onlyObjects);
		// `Messages["terminal"]`, `Base & (A | B)`, `Pick<Messages, ...>`: only the fields say what it is
		const derived =
			ts.isIndexedAccessTypeNode(n) || ts.isIntersectionTypeNode(n) || /^Pick<Messages/.test(text);
		if (!written && !derived) return ts.isMappedTypeNode(n) ? "" : text;
		const own = checker.getTypeFromTypeNode(n);
		objects.push(...(own.isUnion() ? own.types : [own]).filter(isObject));
		return OBJECT;
	});
	return {
		...row,
		accepts: [...new Set(accepts)].filter(Boolean),
		fields: objects.length ? fieldsOf(objects, pkg) : [],
	};
}

/** The types of the package that these props use, and the ones inside them: each one once, as they are found. */
export function typesOf(rows: readonly PropRow[]): TypeRow[] {
	const out = new Map<string, TypeRow>();
	const visit = (text: string) => {
		const pkg = readPackage();
		for (const name of namesIn(text)) {
			if (out.has(name) || TOO_LONG.has(name)) continue;
			const node = declarationOf(pkg.exported.get(name));
			if (!node) {
				if (pkg.internal.has(name))
					throw new Error(`${name} is used in a prop: export it from @jotis-me/react`);
				continue;
			}
			const row = rowOf(name, node, pkg);
			out.set(name, row);
			if (LEAVES.has(name)) continue;
			for (const part of row.accepts) visit(part);
			for (const field of row.fields) visit(field.type);
		}
	};
	for (const row of rows) visit(row.type);
	return [...out.values()];
}

/**
 * How a constant with the value of each prop is typed, to take it out of the component: `TabItem[]`. Only the props with
 * a type of the package; `(row: Row) => ...` and the like stay where they are.
 */
export function constantTypes(rows: readonly PropRow[]): Record<string, string> {
	const out: Record<string, string> = {};
	for (const row of rows) {
		const known = new Set(typesOf([row]).map((t) => t.name));
		const written = namesIn(row.type).filter((name) => known.has(name));
		if (!written.length || row.type.includes("=>")) continue;
		// `string | (A | B)[]`: what an object or a list can be, without what they cannot
		const type = row.type
			.replace(/^(string|boolean|ReactNode) \| /, "")
			.replace(/<(R|T|Record<string, unknown>)>/g, "");
		out[row.name] = CONSTANTS[type] ?? type;
	}
	return out;
}
/** A shorter type for the examples, when they only have one of the things that a list admits. */
const CONSTANTS: Record<string, string> = { "(TerminalItem | TerminalPart)[]": "TerminalItem[]" };
