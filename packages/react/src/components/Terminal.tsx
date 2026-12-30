"use client";

import { Check, Copy01, Loading02, XClose } from "@untitledui/icons";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import { reportCopyFailure } from "../internal/copy.js";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { type Line, type LineKind, readDiff, readLines } from "../internal/terminal-lines.js";
import { TrafficLights } from "../internal/traffic-lights.js";
import { useTyping } from "../internal/use-typing.js";
import type { Messages } from "../messages/es.js";
import { useMessages } from "./RegulaMessages.js";
import { Spotlight } from "./Spotlight.js";

export type TerminalTaskState = "running" | "done" | "failed";

/** Output that is painted as it comes, even if it starts like a command. */
export interface TerminalOutput {
	/** The text, with its line breaks. */
	output: string;
	/** In the brand colour: the name or the call that matters. */
	highlight?: boolean;
}

/** A line that says in words what it is, with one of these. A text with line breaks takes several lines. */
export type TerminalLine =
	| {
			/** What somebody types in the console, without the `$`. */
			command: string;
	  }
	| {
			/** Something went well. */
			success: string;
	  }
	| {
			/** Something went wrong. */
			error: string;
	  }
	| {
			/** Something needs a look. */
			warning: string;
	  }
	| {
			/** Something worth knowing. */
			info: string;
	  }
	| {
			/** What somebody asks an agent for. */
			ask: string;
	  }
	| {
			/** What the agent says. */
			agent: string;
	  }
	| {
			/** What the agent runs: a tool and what it asks it. */
			tool: string;
	  }
	| {
			/** What the tool answers. */
			result: string;
	  };

/** Something that a program asks before it goes on. */
export interface TerminalQuestion {
	/** What it asks: "¿Seguir? (s/n)". */
	question: string;
	/** What somebody types. Without it, it is still waiting. */
	answer?: string;
}

/** Something of yours in the place of a line, for what the console does not know how to paint. */
export interface TerminalContent {
	/** What is painted: text, a component or several. */
	content: ReactNode;
}

/** Something that takes a while. */
export interface TerminalTask {
	/** What is being done. */
	task: string;
	/** How it is going: its icon, and its text for a screen reader. */
	state: TerminalTaskState;
	/** How long it has taken, as it is read: "4.2 s". */
	time?: string;
}

/** A change in a file. */
export interface TerminalDiff {
	/** The rows, each with its `+` or `-` in front; without one, it has not changed. */
	diff: string;
	/** The file that changes, over the rows. */
	file?: string;
}

/**
 * What goes in the console. The objects say in words what they are. A text is for a session copied from a console: `$ `
 * starts a command, `> ` what somebody asks an agent for, `● ` what it says, `└ ` what a tool answers, and `✓ `, `✗ ` and
 * `! ` something that went well, wrong or needs a look. The rest is output.
 */
export type TerminalItem =
	string | TerminalLine | TerminalOutput | TerminalQuestion | TerminalTask | TerminalDiff | TerminalContent;

/** Lines that are told together, one part at a time (`step`). */
export interface TerminalPart {
	/** The lines of this part. */
	lines: TerminalItem[];
	/** What is said about them while it is their turn. */
	note?: ReactNode;
}

/** The texts that the component brings, to replace or translate them. */
export type TerminalLabels = Messages["terminal"];

export interface TerminalProps {
	/** The session: a text as it is copied from a console, or a list with texts, tasks, changes and parts. */
	lines: string | (TerminalItem | TerminalPart)[];
	/** Name of the window, in its bar. */
	title?: string;
	/** Folder where the commands run, before each one: `~/regula`. */
	cwd?: string;
	/** Branch, next to the folder. */
	branch?: string;
	/** With more lines of output in a row than these, the rest is folded behind a button. */
	maxLines?: number;
	/** It writes itself, once, when it is seen. Give the user a way to stop it (`paused`) if it lasts over 5 s. */
	typing?: boolean;
	/** Holds the writing where it is. */
	paused?: boolean;
	/** The part it is at, from 0. The next ones keep their place, unseen, and the current one is framed with its note. */
	step?: number;
	/** Who the agent is, in place of the dot of its lines: the logo of Claude, for example. */
	agentIcon?: IconProp;
	/** Under the bar: some tabs, for example. */
	toolbar?: ReactNode;
	/** Under the session: some buttons, for example. */
	footer?: ReactNode;
	/** Texts to replace the ones it brings. */
	labels?: Partial<TerminalLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const COLOR: Record<LineKind, string> = {
	command: "font-medium text-primary",
	ask: "font-medium text-primary",
	// The `text-*-primary` of success and warning do not reach 4.5:1 at this size
	ok: "text-utility-green-700",
	error: "text-utility-red-700",
	warning: "text-utility-yellow-700",
	info: "text-utility-blue-700",
	output: "text-tertiary",
	question: "text-primary",
	// What an agent says reads as text, not as the noise of a program
	agent: "text-primary",
	tool: "font-medium text-brand-secondary",
	task: "text-secondary",
	diff: "text-secondary",
	content: "text-secondary",
};
/** What a screen reader hears before a line, where the others see a color or a sign. */
const SAID: Partial<Record<LineKind, "ok" | "error" | "warning" | "info" | "asked" | "agent">> = {
	ok: "ok",
	error: "error",
	warning: "warning",
	info: "info",
	ask: "asked",
	agent: "agent",
};
const TASK = {
	running: { icon: Loading02, color: "text-fg-brand-primary motion-safe:animate-spin" },
	done: { icon: Check, color: "text-fg-success-primary" },
	failed: { icon: XClose, color: "text-fg-error-primary" },
};

const Said = ({ children }: { children: string }) => <span className="sr-only">{`${children}: `}</span>;

/** A typed text: the letters still to come keep their place, so the line does not wrap in another way at the end. */
function Typed({ text, letter }: { text: string; letter: number | undefined }) {
	if (letter === undefined) return text;
	return (
		<>
			{text.slice(0, letter)}
			<span aria-hidden="true" className="relative">
				<span className="absolute top-0 left-0 h-[1.2em] w-[1ch] bg-fg-brand-primary" />
			</span>
			<span className="opacity-0">{text.slice(letter)}</span>
		</>
	);
}

function Diff({ diff, file, l }: { diff: string; file?: string; l: TerminalLabels }) {
	const rows = readDiff(diff);
	const count = (sign: string) => rows.filter((r) => r.sign === sign).length;
	const [added, removed] = [count("+"), count("-")];
	return (
		<div className="my-1 w-full max-w-160 overflow-hidden rounded-lg border border-secondary">
			<div className="flex gap-3 border-b border-secondary bg-secondary px-3 py-1.5 text-tertiary">
				<span className="min-w-0 flex-1">{file}</span>
				{added ? <span className="text-utility-green-700">+{added}</span> : null}
				{removed ? <span className="text-utility-red-700">-{removed}</span> : null}
			</div>
			{rows.map((row, i) => (
				<div
					// biome-ignore lint/suspicious/noArrayIndexKey: the rows of a change have no name
					key={i}
					className={cx(
						"flex px-3 py-px text-secondary",
						row.sign === "+" && "bg-success-primary",
						row.sign === "-" && "bg-error-primary",
					)}
				>
					{row.sign ? <Said>{row.sign === "+" ? l.added : l.removed}</Said> : null}
					<span
						aria-hidden="true"
						className={cx(
							"w-[2ch] flex-none",
							row.sign === "+" ? "text-utility-green-700" : "text-utility-red-700",
						)}
					>
						{row.sign}
					</span>
					<span className="min-w-0 flex-1">{row.text}</span>
				</div>
			))}
		</div>
	);
}

type SessionProps = Pick<TerminalProps, "cwd" | "branch" | "maxLines" | "step" | "agentIcon"> &
	ReturnType<typeof readLines> & { l: TerminalLabels; typing: boolean; paused: boolean };

/** The lines of the console, and how far they have been written. */
function Session({ all, notes, l, cwd, branch, maxLines, typing, paused, step, agentIcon }: SessionProps) {
	const screen = useRef<HTMLDivElement>(null);
	/** Where each long output starts, for the ones that are open. */
	const [open, setOpen] = useState<number[]>([]);

	// For each line, the output in a row it belongs to: where it starts and how long it is
	const runs: { start: number; size: number }[] = [];
	for (const [i, line] of all.entries()) {
		const before = runs[i - 1];
		const same =
			line.kind === "output" && all[i - 1]?.kind === "output" && all[i - 1]?.part === line.part;
		const run = same && before ? before : { start: i, size: 0 };
		run.size++;
		runs.push(run);
	}
	const most = maxLines === undefined ? Number.POSITIVE_INFINITY : Math.max(1, maxLines);
	const folded = (i: number) => {
		const run = runs[i];
		return !!run && run.size > most && i - run.start >= most && !open.includes(run.start);
	};

	const { letter, hidden, writing } = useTyping({ box: screen, all, skip: folded, typing, paused, step });

	const content = (line: Line, i: number) => {
		const { item, kind, mark } = line;
		if (item && "diff" in item) return <Diff diff={item.diff} file={item.file} l={l} />;
		if (item && "content" in item) return item.content;
		if (item && "task" in item) {
			const { icon: Icon, color } = TASK[item.state];
			return (
				<div className="flex gap-[1ch]">
					<Said>{l[item.state]}</Said>
					<span aria-hidden="true" className="flex h-lh flex-none items-center">
						<Icon size={16} className={color} />
					</span>
					<span className="min-w-0">
						{line.text}
						{item.time ? <span className="text-tertiary"> {item.time}</span> : null}
					</span>
				</div>
			);
		}
		const said = mark === " " ? undefined : SAID[kind];
		// The spaces it starts with are kept as a margin, so that a long line does not go back to the edge
		const indent = line.text.length - line.text.trimStart().length;
		// Two spaces are how a console lines up with the text after a sign: with an icon, that text is one further
		const margin = agentIcon && !mark && indent > 1 ? indent + 1 : indent;
		const text = <Typed text={line.text.slice(indent)} letter={letter(i)} />;
		if (kind === "command")
			return (
				<div>
					<span className="font-normal text-tertiary">
						{cwd ? `${cwd} ` : null}
						{branch ? <span className="text-brand-secondary">{branch} </span> : null}
						<span aria-hidden="true">$ </span>
					</span>
					{text}
				</div>
			);
		return (
			<div
				style={margin ? { paddingInlineStart: `${margin}ch` } : undefined}
				className={cx(mark && "flex", line.highlight && "font-medium text-brand-secondary")}
			>
				{said ? <Said>{l[said]}</Said> : null}
				{mark ? (
					<span
						aria-hidden="true"
						className={cx(
							"flex-none",
							// An icon is wider than a sign: all the texts move with it, and stay in one column
							agentIcon ? "w-[3ch]" : "w-[2ch]",
							(kind === "ask" || kind === "question") && "text-brand-secondary",
						)}
					>
						{mark === "●" && agentIcon ? (
							<span className="flex h-lh items-center [&>*]:size-3.5">
								{iconSlot(agentIcon, 14)}
							</span>
						) : (
							mark
						)}
					</span>
				) : null}
				{/* An empty line is as tall as the others */}
				<span className="min-w-0">
					{line.text === "" ? " " : text}
					{item && "answer" in item ? <span className="font-medium"> {item.answer}</span> : null}
				</span>
			</div>
		);
	};

	const asks = (i: number, part: number) => all[i]?.kind === "ask" && all[i]?.part === part;
	const parts = notes.map((note, part) => {
		const body = all.map((line, i) => {
			if (line.part !== part || folded(i)) return null;
			const run = runs[i];
			const last =
				run && run.size > most && i === run.start + (open.includes(run.start) ? run.size : most) - 1;
			const unseen = hidden(i);
			return (
				// biome-ignore lint/suspicious/noArrayIndexKey: a session only grows at its end
				<Fragment key={i}>
					<div
						data-kind={line.kind}
						className={cx(
							COLOR[line.kind],
							line.kind === "ask" && "-mx-2 bg-tertiary px-2",
							// Several lines in a row are one band
							line.kind === "ask" && !asks(i - 1, part) && "rounded-t-lg pt-2",
							line.kind === "ask" && !asks(i + 1, part) && "rounded-b-lg pb-2",
							unseen && "opacity-0",
						)}
					>
						{content(line, i)}
					</div>
					{run && last ? (
						<button
							type="button"
							aria-expanded={open.includes(run.start)}
							onClick={() =>
								setOpen((o) =>
									o.includes(run.start)
										? o.filter((s) => s !== run.start)
										: [...o, run.start],
								)
							}
							className={cx(
								"cursor-pointer rounded-sm border-0 bg-transparent p-0 py-1 font-body text-sm font-semibold text-brand-secondary hover:text-brand-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
								unseen && "invisible",
							)}
						>
							{open.includes(run.start) ? l.showLess : l.showMore(run.size - most)}
						</button>
					) : null}
				</Fragment>
			);
		});
		if (step === undefined)
			// biome-ignore lint/suspicious/noArrayIndexKey: the parts go in order
			return <div key={part}>{body}</div>;
		return (
			<Spotlight
				// biome-ignore lint/suspicious/noArrayIndexKey: the parts go in order
				key={part}
				active={part === step && !writing}
				note={note}
				notePlacement={part > 0 && part === notes.length - 1 ? "top" : "bottom"}
			>
				{body}
			</Spotlight>
		);
	});

	return (
		<div
			ref={screen}
			className={cx(
				"flex flex-1 flex-col gap-6 px-5 py-6 font-mono text-sm/6 wrap-anywhere whitespace-pre-wrap sm:px-8 sm:py-7",
				// The band of what is asked for goes from side to side, also inside a frame
				"[&>:has([data-kind=ask])]:w-full",
				// The text starts at the left, and so does its note: centered on a short line, the console would cut it off.
				// shortcut: the width follows the screen, measure the console if one is ever narrower than its notes
				"**:data-spotlight-note:-left-2 **:data-spotlight-note:max-w-[min(20rem,calc(100vw-5rem))] **:data-spotlight-note:translate-x-0",
			)}
		>
			{parts}
		</div>
	);
}

/**
 * A console window that shows a session: commands, their output, tasks and changes in files. It is to be read, not typed
 * in: everything it gets is painted as plain text.
 */
export function Terminal({
	lines,
	title,
	cwd,
	branch,
	maxLines,
	typing = false,
	paused = false,
	step,
	agentIcon,
	toolbar,
	footer,
	labels,
	className,
}: TerminalProps) {
	const m = useMessages();
	const l: TerminalLabels = { ...m.terminal, ...labels };
	const { all, notes } = readLines(lines);
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);

	const commands = all.filter((line) => line.kind === "command").map((line) => line.text);

	const copy = async (anchor: Element) => {
		try {
			await navigator.clipboard.writeText(commands.join("\n"));
		} catch {
			reportCopyFailure(anchor);
			return;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), 1500);
	};

	return (
		// biome-ignore lint/a11y/useSemanticElements: a fieldset is for the fields of a form
		<div
			role="group"
			aria-label={title ?? l.name}
			className={cx(
				"flex flex-col overflow-hidden rounded-xl border border-secondary bg-primary font-body shadow-lg",
				className,
			)}
		>
			<div className="flex h-11 flex-none items-center gap-4 border-b border-secondary bg-secondary px-4">
				<TrafficLights colored />
				<span className="min-w-0 flex-1 truncate text-center font-mono text-sm text-tertiary">
					{title}
				</span>
				{/* As wide as the dots, so the title is in the middle */}
				<span className="flex w-13 flex-none justify-end">
					{commands.length ? (
						<button
							type="button"
							aria-label={copied ? l.copied : l.copy}
							onClick={(e) => void copy(e.currentTarget)}
							className="inline-flex cursor-pointer rounded-md border-0 bg-transparent p-1.5 text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none"
						>
							{copied ? <Check size={16} /> : <Copy01 size={16} />}
						</button>
					) : null}
				</span>
				<span className="sr-only" aria-live="polite">
					{copied ? l.copied : ""}
				</span>
			</div>
			{toolbar}
			<Session
				// With another first line it is another session: it is written from the start
				key={all[0]?.text}
				{...{ all, notes, l, cwd, branch, maxLines, typing, paused, step, agentIcon }}
			/>
			{footer}
		</div>
	);
}
