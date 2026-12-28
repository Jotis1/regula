// Long lists and objects out of the component, in a constant with their type (`explain-prop-types`). It is shared by the
// snippets of each page and by the code of the interactive example, so it does not load the TypeScript compiler.
import { namesIn } from "./type-names";

export interface Constant {
	name: string;
	/** `const items: TabItem[] = [...]`. */
	code: string;
	/** The names that its type imports. */
	types: string[];
}

/** The constant for the value of `prop`, or `undefined` if it is short or has no type of the package. */
export function constantOf(
	prop: string,
	value: string,
	types: Record<string, string>,
	name = prop,
): Constant | undefined {
	const type = types[prop];
	if (!type || !/^[[{]/.test(value) || !value.includes("\n")) return undefined;
	return { name, code: `const ${name}: ${type} = ${value};`, types: namesIn(type) };
}

const PROP = /^\t(\w+)=\{(\[\n[\s\S]*?\n\t\]|\{\n[\s\S]*?\n\t\})\}$/gm;

/** A tag with a prop on each line, which may fit in one now. */
const SHORT = /^<(\w+)\n((?:\t\S.*\n)+)\/>$/gm;
const inOneLine = (all: string, tag: string, props: string) => {
	const line = `<${tag} ${props.trim().replace(/\n\t/g, " ")} />`;
	return line.length <= 80 ? line : all;
};

/** Takes the long props of a JSX out: `items={[...]}` ends as `items={items}`. */
export function takeOut(jsx: string, types: Record<string, string>): { jsx: string; constants: Constant[] } {
	const constants: Constant[] = [];
	const left = jsx.replace(PROP, (all, prop: string, value: string) => {
		const text = value.replace(/^\t/gm, "");
		const before = constants.filter((c) => c.name.replace(/\d+$/, "") === prop);
		const made = constantOf(prop, text, types, before.length ? `${prop}${before.length + 1}` : prop);
		if (!made) return all;
		const same = before.find((c) => c.code.split(" = ").slice(1).join(" = ") === `${text};`);
		if (!same) constants.push(made);
		return `\t${prop}={${(same ?? made).name}}`;
	});
	return { jsx: constants.length ? left.replace(SHORT, inOneLine) : left, constants };
}
