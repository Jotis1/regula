import type { TerminalItem, TerminalPart } from "../components/Terminal.js";

export type LineKind = "command" | "ask" | "ok" | "error" | "warning" | "output" | "task" | "diff";

export interface Line {
	kind: LineKind;
	/** The sign of the line, that goes in a column of its own. */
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

const KIND: Record<string, LineKind> = { ">": "ask", "✓": "ok", "✗": "error", "!": "warning" };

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
		else if ("output" in item)
			for (const text of split(item.output))
				all.push({ kind: "output", text, part, highlight: item.highlight });
		else if ("task" in item) all.push({ kind: "task", text: item.task, part, item });
		else all.push({ kind: "diff", text: item.file ?? "", part, item });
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
