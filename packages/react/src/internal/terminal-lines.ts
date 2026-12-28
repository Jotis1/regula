import type { TerminalItem, TerminalPart } from "../components/Terminal.js";

export type LineKind =
	| "command"
	| "question"
	| "output"
	| "ok"
	| "error"
	| "warning"
	| "info"
	| "ask"
	| "agent"
	| "tool"
	| "task"
	| "diff"
	| "content";

export interface Line {
	kind: LineKind;
	/** The sign of the line, that goes in a column of its own. A space: the line goes on with the one before. */
	mark?: string;
	text: string;
	/** The part it belongs to. */
	part: number;
	highlight?: boolean;
	item?: Exclude<TerminalItem, string>;
}

export interface DiffRow {
	sign: "+" | "-" | "";
	text: string;
}

const KIND: Record<string, LineKind> = {
	">": "ask",
	"●": "agent",
	"✓": "ok",
	"✗": "error",
	"!": "warning",
};
/** The lines that say in words what they are, with the sign that they are painted with. */
const WORDS: Record<string, { kind: LineKind; mark?: string }> = {
	command: { kind: "command" },
	output: { kind: "output" },
	success: { kind: "ok", mark: "✓" },
	error: { kind: "error", mark: "✗" },
	warning: { kind: "warning", mark: "!" },
	info: { kind: "info", mark: "i" },
	ask: { kind: "ask", mark: ">" },
	agent: { kind: "agent", mark: "●" },
	tool: { kind: "tool", mark: " " },
	result: { kind: "output", mark: "└" },
};

const read = (text: string, part: number): Line => {
	if (text.startsWith("$ ")) return { kind: "command", text: text.slice(2), part };
	// `●` and `└` are how code agents draw what they say and what a tool answers
	const [, mark, rest] = /^([>✓✗!●└]) (.*)$/.exec(text) ?? [];
	if (mark) return { kind: KIND[mark] ?? "output", mark, text: rest ?? "", part };
	return { kind: "output", text, part };
};

const split = (text: string) => text.replace(/\r?\n$/, "").split(/\r?\n/);

/** What the console shows, line by line, and the notes of its parts. Loose lines side by side are one part. */
export function readLines(lines: string | (TerminalItem | TerminalPart)[]): {
	all: Line[];
	notes: TerminalPart["note"][];
} {
	const all: Line[] = [];
	const notes: TerminalPart["note"][] = [];
	const add = (item: TerminalItem) => {
		const part = notes.length - 1;
		if (typeof item === "string") all.push(...split(item).map((t) => read(t, part)));
		else if ("task" in item) all.push({ kind: "task", text: item.task, part, item });
		else if ("diff" in item) all.push({ kind: "diff", text: item.file ?? "", part, item });
		else if ("question" in item)
			all.push({ kind: "question", mark: "?", text: item.question, part, item });
		else if ("content" in item) all.push({ kind: "content", text: "", part, item });
		else
			for (const [word, value] of Object.entries(item)) {
				const said = WORDS[word];
				if (!said || typeof value !== "string") continue;
				for (const [i, text] of split(value).entries())
					all.push({
						kind: said.kind,
						// Only the first line has the sign; in a command, each line is another one
						mark: said.mark && (i ? " " : said.mark),
						text,
						part,
						highlight: "highlight" in item && item.highlight,
					});
			}
	};
	let loose = false;
	for (const item of typeof lines === "string" ? [lines] : lines) {
		const isPart = typeof item === "object" && "lines" in item;
		if (isPart || !loose) notes.push(isPart ? item.note : undefined);
		loose = !isPart;
		if (isPart) for (const inner of item.lines) add(inner);
		else add(item);
	}
	return { all, notes };
}

/** The rows of a change. The space after the signs goes when every row has it, as people write it by hand. */
export function readDiff(diff: string): DiffRow[] {
	const rows = split(diff);
	const spaced = rows.every((r) => r === "" || /^[-+ ]( |$)/.test(r));
	return rows.map((row) => {
		const sign = row[0] === "+" || row[0] === "-" ? row[0] : "";
		const text = sign || row[0] === " " ? row.slice(1) : row;
		return { sign, text: spaced ? text.replace(/^ /, "") : text };
	});
}
