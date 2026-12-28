/** A piece of code: with `cls` it has a colour, without it, that of the text. */
export type Piece = { cls?: string; text: string };

/** How a language is read. It is not a parser: comments and strings first, and then word by word. */
interface Rules {
	comment: string;
	string: string;
	/** A word or, if the language has them, one with its hyphens or its sign. */
	word: string;
	/** Tried where a word starts: the ones of the language itself. */
	key: RegExp;
	/** Tried where a word or a string starts: functions, types, properties... */
	name: RegExp;
}

const words = (list: string, flags = "y") => new RegExp(`(?:${list.replaceAll(" ", "|")})(?![\\w$-])`, flags);

// What does not close goes to the end of its line or of the text: otherwise, each opening would read the rest again and
// a long text would block the page
const BLOCK = String.raw`\/\*[\s\S]*?(?:\*\/|$)`;
const SLASHES = String.raw`(?<!:)\/\/[^\n]*`;
const HASH = String.raw`(?<![^\s])#[^\n]*`;
const line = (q: string) => String.raw`${q}(?:\\[\s\S]?|[^${q}\\\n])*${q}?`;
const text = (q: string) => String.raw`${q}(?:\\[\s\S]?|[^${q}\\])*(?:${q}|$)`;
const WORD = String.raw`[A-Za-z_$][\w$]*`;
const HYPHENS = String.raw`[@$A-Za-z_-][\w-]*`;
/** With a capital letter, after a dot or before a parenthesis. */
const CALLS = /[A-Z]|(?<=\.)|[\w$]+(?=\s*\()/y;

const JS_KEYS =
	"import from export default const let var function return new if else for while class extends async await try catch throw true false null undefined in of as type interface";

const script: Rules = {
	comment: `${SLASHES}|${BLOCK}`,
	string: [line("'"), line('"'), text("`")].join("|"),
	word: WORD,
	key: words(
		`${JS_KEYS} switch case break continue do finally typeof instanceof void delete yield this super implements enum namespace declare readonly private public protected static satisfies keyof`,
	),
	// After `>` comes the text of a tag, and before `="` or `={`, an attribute
	name: /(?<!>)[A-Z]|(?<=\.)|(?<=<\/?)|[\w$]+(?=\??\s*[:(])|[\w$]+(?==["{])/y,
};
const bash: Rules = {
	comment: HASH,
	string: [text('"'), `'[^']*(?:'|$)`].join("|"),
	word: String.raw`\$\{?\w+\}?|[A-Za-z_.\/-][\w.\/@:-]*`,
	key: words("if then else elif fi for in do done while until case esac function return export local"),
	// The command, the variables and what is given to them
	name: /\$|(?<=(?:^|[;&|(])[ \t]*)|\w+(?==)/my,
};
const json: Rules = {
	comment: `${SLASHES}|${BLOCK}`,
	string: line('"'),
	word: WORD,
	key: words("true false null"),
	name: /"(?:\\.|[^"\\\n])*"(?=\s*:)/y,
};
const css: Rules = {
	comment: BLOCK,
	string: [line("'"), line('"')].join("|"),
	word: HYPHENS,
	key: /@|(?<=!)important/y,
	name: /(?<=[.#])(?![\da-fA-F]{3,8}\b)|[\w-]+(?=\s*[:(])/y,
};
const html: Rules = {
	comment: String.raw`<!--[\s\S]*?(?:-->|$)`,
	// Only the value of an attribute: in the text, a quote is a quote
	string: `(?<==)(?:"[^"]*(?:"|$)|'[^']*(?:'|$))`,
	word: HYPHENS,
	key: /(?<=<[/!]?)/y,
	name: /[@\w-]+(?==)/y,
};
const python: Rules = {
	comment: String.raw`#[^\n]*`,
	string: [String.raw`"""[\s\S]*?(?:"""|$)`, String.raw`'''[\s\S]*?(?:'''|$)`, line("'"), line('"')].join(
		"|",
	),
	word: `@?${WORD}`,
	key: words(
		"def class return if elif else for while in is not and or import from as with try except finally raise pass break continue lambda yield async await global nonlocal assert del match case None True False",
	),
	name: /@|[A-Z]|(?<=\.)|\w+(?=\s*\()/y,
};
const rust: Rules = {
	comment: `${SLASHES}|${BLOCK}`,
	// `'a'` is a character, and `'a` alone, a lifetime
	string: [text('"'), String.raw`'(?:\\[^\n]|[^'\\\n])'`].join("|"),
	word: `'?${WORD}`,
	key: words(
		"fn let mut const static struct enum impl trait type use mod pub crate self Self super match if else for while loop in return break continue move ref where as dyn async await unsafe extern true false",
	),
	name: /[A-Z]|'\w+(?!')|(?<=\.)|\w+(?=[!<]|\s*\(|::)/y,
};
const go: Rules = {
	comment: `${SLASHES}|${BLOCK}`,
	string: [line('"'), line("'"), String.raw`\`[^\`]*(?:\`|$)`].join("|"),
	word: WORD,
	key: words(
		"package import func var const type struct interface map chan return if else for range switch case default break continue fallthrough go defer select goto nil true false iota",
	),
	name: CALLS,
};
const sql: Rules = {
	comment: String.raw`--[^\n]*|${BLOCK}`,
	string: [`'[^']*(?:'|$)`, line('"')].join("|"),
	word: WORD,
	key: words(
		"select from where and or not in is null as join left right inner outer full cross on group by order having limit offset insert into values update set delete create alter drop table view index unique primary key foreign references default check constraint distinct union all exists between like ilike case when then else end asc desc returning with begin commit rollback true false if cascade",
		"iy",
	),
	name: /\w+(?=\s*\()/y,
};
const yaml: Rules = {
	comment: HASH,
	string: [line('"'), String.raw`(?<=[\s[{,])'[^'\n]*'?`].join("|"),
	word: String.raw`[A-Za-z_$][\w.\/-]*`,
	key: /(?:true|false|null)(?=\s*(?:$|[,\]}#]))/my,
	name: /[\w./-]+(?=:(?:\s|$))|"[^"\n]*"(?=:\s)/my,
};
/** Without a language: JavaScript, Bash and a little of Python at once. */
const mixed: Rules = {
	comment: String.raw`${SLASHES}|#[^\n]*|${BLOCK}`,
	string: [text("'"), text('"'), text("`")].join("|"),
	word: WORD,
	key: words(`${JS_KEYS} def`),
	name: /[A-Z]|(?<=\.)|[\w$]+(?=\s*[:(])/y,
};

const LANGUAGES: Record<string, Rules> = {
	ts: script,
	tsx: script,
	typescript: script,
	js: script,
	jsx: script,
	javascript: script,
	astro: script,
	bash,
	sh: bash,
	shell: bash,
	json,
	jsonc: json,
	css,
	html,
	xml: html,
	svg: html,
	python,
	py: python,
	rust,
	rs: rust,
	go,
	sql,
	yaml,
	yml: yaml,
};

const at = (rule: RegExp, src: string, index: number) => {
	rule.lastIndex = index;
	return rule.test(src);
};

/** The code in pieces, each with its colour. One of a language that is not here comes whole. */
export function colorCode(src: string, language?: string): Piece[] {
	const id = language?.toLowerCase();
	const rules = id === undefined ? mixed : Object.hasOwn(LANGUAGES, id) ? LANGUAGES[id] : undefined;
	if (!rules) return [{ text: src }];
	const out: Piece[] = [];
	const tokens = new RegExp(`(${rules.comment})|(${rules.string})|(${rules.word})|[\\s\\S]`, "g");
	for (const m of src.matchAll(tokens)) {
		const [piece, comment, string, word] = m;
		const cls = comment
			? "text-utility-green-700"
			: word && at(rules.key, src, m.index)
				? "text-utility-pink-600"
				: (word || string) && at(rules.name, src, m.index)
					? "text-utility-blue-600"
					: string
						? "text-primary"
						: undefined;
		const last = out.at(-1);
		if (!cls && last && !last.cls) last.text += piece;
		else out.push(cls ? { cls, text: piece } : { text: piece });
	}
	return out;
}
