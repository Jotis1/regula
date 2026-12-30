"use client";

import { Check, Copy01, Maximize01 } from "@untitledui/icons";
import { Fragment, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { colorCode, type Piece } from "../internal/code-colors.js";
import { reportCopyFailure } from "../internal/copy.js";
import { cx } from "../internal/cx.js";
import { DynIcon } from "../internal/icon.js";
import { readDiff } from "../internal/terminal-lines.js";
import { useMessages } from "./RegulaMessages.js";

/** A version of the code, in its own tab. */
export interface CodeSnippetTab {
	/** The text of the tab. */
	label: string;
	/** The code shown while the tab is selected. */
	code: string;
	/** What the code of this tab is written in. It wins over the `language` of the block. */
	language?: string;
	/** Lines of this tab that are highlighted (from 1). They win over the `highlight` of the block. */
	highlight?: number[];
	/** The lines of this tab carry their `+` or `-` in front. It wins over the `diff` of the block. */
	diff?: boolean;
}

/** The texts that the component brings, to replace or translate them. */
export interface CodeSnippetLabels {
	/** Accessible name of the copy button. */
	copy: string;
	/** Said when the code was copied. */
	copied: string;
	/** Accessible name of the tabs. */
	code: string;
	/** Accessible name of the expand button. */
	expand: string;
	/** Text of the button that shows the rest of the code. */
	showMore: string;
	/** Text of the button that hides it again. */
	showLess: string;
	/** Read before a highlighted block of lines. */
	highlightedLine: string;
	/** Read before some added lines, with `diff`. */
	addedLine: string;
	/** Read before some removed lines, with `diff`. */
	removedLine: string;
}

export interface CodeSnippetProps {
	/** Code of a single tab. */
	code?: string;
	/**
	 * What the code is written in, which decides its colours: `tsx`, `ts`, `jsx`, `js`, `astro`, `bash`, `json`, `css`,
	 * `html`, `python`, `rust`, `go`, `sql` or `yaml`. Another one has no colours.
	 */
	language?: string;
	/** Over the code: the name of the file, for example. With several `tabs` it does not show, as each has its name. */
	title?: ReactNode;
	/** Several versions of the same code, each in its own tab. */
	tabs?: CodeSnippetTab[];
	/**
	 * Column of line numbers.
	 * @default true
	 */
	lineNumbers?: boolean;
	/**
	 * Line numbers that are highlighted, from 1: they get the `bg-brand-primary_alt` background and a line of 2px in
	 * `fg-brand-primary` on the left. Screen readers announce them once for each block of consecutive lines. With
	 * `tabs`, each tab can have its own.
	 */
	highlight?: number[];
	/**
	 * The code is a change, as git writes it: the lines with a `+` in front are added and the ones with a `-`, removed.
	 * The numbers and the copy button go by the final code: no signs and no removed lines. `highlight` does not apply.
	 * @default false
	 */
	diff?: boolean;
	/**
	 * Paints the code without colouring the syntax, in the colour of the text: for what is not code, such as recovery
	 * keys.
	 */
	plain?: boolean;
	/**
	 * How the card frames the code.
	 * - `horizontal`: the line numbers in a column on the left, and the title or the tabs in a bar above.
	 * - `vertical`: a grey card around the code, with the tabs in its header. No line numbers unless you ask for them.
	 * @default "horizontal"
	 */
	variant?: "horizontal" | "vertical";
	/**
	 * Maximum height in pixels. If the code is longer, it is cut with a gradient and a "Ver más" button expands it
	 * (`Show more` in the Figma).
	 */
	maxHeight?: number;
	/**
	 * With it, the expand button appears next to the copy button, and it is called when that button is pressed. What it
	 * expands is up to whoever uses it.
	 */
	onExpand?: () => void;
	/** Texts the component brings, to replace them. */
	labels?: Partial<CodeSnippetLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const pieceNode = (p: Piece, key: number): ReactNode =>
	p.cls ? (
		<span key={key} className={p.cls}>
			{p.text}
		</span>
	) : (
		p.text
	);

/** Splits the code into comments, strings, keywords and names with the colours of the guide. */
export function highlight(src: string, language?: string): ReactNode[] {
	return colorCode(src, language).map(pieceNode);
}

/** The same as `highlight`, divided by lines: a comment or a string of several lines is split with them. */
function highlightLines(src: string, language?: string): ReactNode[][] {
	const lines: ReactNode[][] = [[]];
	let k = 0;
	for (const piece of colorCode(src, language)) {
		const parts = piece.text.split("\n");
		parts.forEach((text, i) => {
			if (i > 0) lines.push([]);
			if (text) (lines[lines.length - 1] as ReactNode[]).push(pieceNode({ cls: piece.cls, text }, k++));
		});
	}
	return lines;
}

type Mark = "highlighted" | "added" | "removed";
const SIGN: Record<string, Mark | undefined> = { "+": "added", "-": "removed" };
const MARK: Record<Mark, string> = {
	highlighted: "bg-brand-primary_alt shadow-[inset_2px_0_0_var(--fg-brand-primary)]",
	added: "bg-success-primary",
	removed: "bg-error-primary",
};

/** The column of the signs. It is not part of the code: it is not read, nor selected with the mouse. */
const Sign = ({ sign }: { sign?: string }) => (
	<span
		aria-hidden="true"
		className={cx(
			"inline-block w-[2ch] select-none",
			sign === "+" ? "text-utility-green-700" : "text-utility-red-700",
		)}
	>
		{sign}
	</span>
);

/** Code block with line numbers, simple highlighting, tabs and a copy button. */
export function CodeSnippet({
	code,
	language: languageProp,
	title,
	tabs,
	lineNumbers: lineNumbersProp,
	highlight: highlightProp,
	diff = false,
	plain = false,
	variant = "horizontal",
	maxHeight,
	onExpand,
	labels,
	className,
}: CodeSnippetProps) {
	const m = useMessages();
	const l: CodeSnippetLabels = {
		copy: m.copyCode,
		copied: m.copied,
		code: m.code,
		expand: m.expandCode,
		showMore: m.showMoreCode,
		showLess: m.showLessCode,
		highlightedLine: m.highlightedLine,
		addedLine: m.addedLine,
		removedLine: m.removedLine,
		...labels,
	};
	const vertical = variant === "vertical";
	const lineNumbers = lineNumbersProp ?? !vertical;
	const list = tabs?.length ? tabs : [{ label: l.code, code: code ?? "" }];
	const [chosen, setIndex] = useState(0);
	// The app can take tabs away
	const index = Math.min(chosen, list.length - 1);
	const [copied, setCopied] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const id = useId();
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const current = list[index] as CodeSnippetTab;
	const language = current.language ?? languageProp;
	const rows = (current.diff ?? diff) ? readDiff(current.code) : undefined;
	const lines = rows ? rows.map((r) => r.text) : current.code.replace(/\n$/, "").split("\n");
	const highlighted = rows ? [] : (current.highlight ?? highlightProp ?? []);
	/** What each line is, if it is not like the others. */
	const marks = lines.map((_, i): Mark | undefined =>
		rows ? SIGN[rows[i]?.sign ?? ""] : highlighted.includes(i + 1) ? "highlighted" : undefined,
	);
	const final = rows ? rows.filter((r) => r.sign !== "-").map((r) => r.text) : lines;
	const byLine = rows !== undefined || marks.some(Boolean);
	const said: Record<Mark, string> = {
		highlighted: l.highlightedLine,
		added: l.addedLine,
		removed: l.removedLine,
	};
	let number = 0;

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async (anchor: Element) => {
		try {
			await navigator.clipboard.writeText(rows ? final.join("\n") : current.code);
		} catch {
			// Without clipboard permission: it is not confirmed, and the page's `CopyTooltip` (if there is one) says so
			reportCopyFailure(anchor);
			return;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), 1500);
	};

	const onTabKey = (e: KeyboardEvent, i: number) => {
		const last = list.length - 1;
		const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i ? i - 1 : last, Home: 0, End: last }[
			e.key
		];
		if (next === undefined) return;
		e.preventDefault();
		setIndex(next);
		tabRefs.current[next]?.focus();
	};

	const multi = list.length > 1;
	// Each line is 20 px high and the block has 20 of padding above and below: whether the cut is needed is known without
	// measuring
	const collapsible = maxHeight !== undefined && lines.length * 20 + 40 > maxHeight;
	const collapsed = collapsible && !expanded;
	const headerCopy = vertical && (multi || title !== undefined);

	const buttonBase =
		"inline-flex cursor-pointer rounded-md border-0 bg-primary p-1.5 text-fg-quaternary shadow-[inset_0_0_0_1px_var(--border-secondary)] hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none";
	const copyButton = (position: string) => (
		<button
			type="button"
			onClick={(e) => void copy(e.currentTarget)}
			aria-label={copied ? l.copied : l.copy}
			className={cx(position, buttonBase)}
		>
			<DynIcon icon={copied ? Check : Copy01} size={16} />
		</button>
	);

	const header = multi ? (
		<div
			role="tablist"
			aria-label={l.code}
			className={
				vertical
					? "-m-1 flex min-w-0 flex-1 items-start overflow-x-auto p-1 [scrollbar-width:none]"
					: "flex gap-1 overflow-x-auto bg-secondary px-3 py-2 [scrollbar-width:none] shadow-[inset_0_-1px_0_var(--border-secondary)]"
			}
		>
			{list.map((t, i) => (
				<button
					// biome-ignore lint/suspicious/noArrayIndexKey: tabs can repeat their label
					key={i}
					ref={(el) => {
						tabRefs.current[i] = el;
					}}
					type="button"
					role="tab"
					id={`${id}-tab-${i}`}
					aria-selected={i === index}
					aria-controls={`${id}-panel`}
					tabIndex={i === index ? 0 : -1}
					onClick={() => setIndex(i)}
					onKeyDown={(e) => onTabKey(e, i)}
					className={
						vertical
							? "flex-none cursor-pointer rounded-sm border-0 bg-transparent px-2 py-1 font-body text-sm font-semibold text-quaternary hover:text-primary focus-visible:shadow-focus-ring focus-visible:outline-none aria-selected:text-primary"
							: "flex-none cursor-pointer rounded-md border-0 bg-transparent px-2 py-1 font-body text-sm font-semibold text-quaternary focus-visible:shadow-focus-ring focus-visible:outline-none aria-selected:bg-primary aria-selected:text-primary aria-selected:shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary)]"
					}
				>
					{t.label}
				</button>
			))}
		</div>
	) : title !== undefined ? (
		<div
			className={cx(
				"min-w-0 truncate font-mono text-code-sm text-tertiary",
				vertical
					? "flex-1 px-2 py-1"
					: "bg-secondary px-4 py-2.5 shadow-[inset_0_-1px_0_var(--border-secondary)]",
			)}
		>
			{title}
		</div>
	) : null;

	const showMore = collapsible ? (
		<div
			className={
				collapsed
					? "absolute inset-x-0 bottom-0 flex justify-center px-8 pb-8"
					: "flex justify-center px-8 pt-2 pb-5"
			}
		>
			<button
				type="button"
				aria-expanded={expanded}
				aria-controls={`${id}-code`}
				onClick={() => setExpanded(!expanded)}
				className="inline-flex cursor-pointer items-center rounded-lg border-0 bg-primary px-3 py-2 font-body text-sm font-semibold text-secondary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)] hover:bg-primary_hover hover:text-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none"
			>
				{expanded ? l.showLess : l.showMore}
			</button>
		</div>
	) : null;

	const body = (
		<div
			className="relative flex"
			{...(multi
				? { role: "tabpanel", id: `${id}-panel`, "aria-labelledby": `${id}-tab-${index}` }
				: {})}
		>
			{lineNumbers ? (
				<div
					aria-hidden="true"
					className="flex-none bg-secondary px-4 py-5 text-right font-mono text-code-sm text-quaternary shadow-[inset_-1px_0_0_var(--border-secondary)] select-none"
				>
					{lines.map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: one number per line
						<div key={i}>{marks[i] === "removed" ? "\u00a0" : ++number}</div>
					))}
				</div>
			) : null}
			<pre
				id={collapsible ? `${id}-code` : undefined}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: if a line does not fit, the block scrolls and that must be possible with the keyboard
				tabIndex={0}
				className={`peer m-0 flex-1 overflow-auto p-5 ${onExpand ? "pr-20" : "pr-14"} font-mono text-code-sm text-primary [tab-size:2] focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none`}
			>
				{/* With highlighted lines, the code is as wide as its longest line (and at least as the block), so that the
				    highlight reaches the end even if the block scrolls horizontally. */}
				<code className={byLine ? "block w-max min-w-full" : undefined}>
					{!byLine
						? plain
							? lines.join("\n")
							: highlight(lines.join("\n"), language)
						: (plain
								? lines.map((line) => [line])
								: highlightLines(lines.join("\n"), language)
							).map((nodes, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: one entry per line
								<Fragment key={i}>
									{marks[i] ? (
										<span
											className={cx(
												// It covers the padding of the block on both sides: 20px on the left and that of the buttons on the right
												"-ml-5 inline-block min-h-5 pl-5 align-top",
												MARK[marks[i]],
												onExpand
													? "-mr-20 min-w-[calc(100%+6.25rem)] pr-20"
													: "-mr-14 min-w-[calc(100%+4.75rem)] pr-14",
											)}
										>
											{marks[i - 1] === marks[i] ? null : (
												<span className="sr-only">{said[marks[i]]}</span>
											)}
											{rows ? <Sign sign={rows[i]?.sign} /> : null}
											{nodes}
										</span>
									) : (
										<>
											{rows ? <Sign /> : null}
											{nodes}
										</>
									)}
									{i < lines.length - 1 ? "\n" : null}
								</Fragment>
							))}
				</code>
			</pre>
			{/* The code fades out before the buttons instead of passing under them. It is as wide as the padding of the block,
			    so at the end of the scroll it covers nothing. It reaches the edge, and lets the focus ring of the block be seen. A marked first line keeps its background. */}
			{(headerCopy && !onExpand) || marks[0] ? null : (
				<span
					aria-hidden="true"
					className={cx(
						"pointer-events-none absolute top-0.5 right-0 h-10 peer-focus-visible:right-0.5",
						onExpand ? "w-20" : "w-14",
						vertical
							? "[background:linear-gradient(to_left,var(--bg-primary_alt)_calc(100%-16px),transparent)]"
							: "[background:linear-gradient(to_left,var(--bg-primary)_calc(100%-16px),transparent)]",
					)}
				/>
			)}
			{headerCopy ? null : copyButton(vertical ? "absolute top-2 right-2" : "absolute top-3 right-3")}
			{onExpand ? (
				<button
					type="button"
					onClick={onExpand}
					aria-label={l.expand}
					className={cx(
						vertical ? "absolute top-2 right-10" : "absolute top-3 right-11",
						buttonBase,
					)}
				>
					<Maximize01 size={16} />
				</button>
			) : null}
			<span className="sr-only" aria-live="polite">
				{copied ? l.copied : ""}
			</span>
		</div>
	);

	// The container of the card does the cut, and the gradient covers only the code: the button stays on top
	const clipped = collapsible ? (
		<div
			className={cx(
				"relative",
				collapsed &&
					"overflow-hidden [mask-image:linear-gradient(to_bottom,#000_calc(100%-96px),transparent)]",
			)}
			style={collapsed ? { maxHeight } : undefined}
		>
			{body}
		</div>
	) : (
		body
	);

	if (vertical) {
		return (
			<div
				className={cx(
					"relative border border-secondary bg-secondary_alt font-body shadow-[var(--shadow-xs)]",
					header ? "rounded-t-xl rounded-b-3xl" : "rounded-3xl",
					className,
				)}
			>
				{header ? (
					<div className="flex items-start gap-3 pt-2 pr-2 pl-3">
						{header}
						{copyButton("")}
					</div>
				) : null}
				<div className="p-2">
					<div className="relative overflow-hidden rounded-xl border border-secondary_alt bg-primary_alt shadow-[var(--shadow-lg)]">
						{clipped}
						{collapsed ? showMore : null}
						{expanded ? showMore : null}
					</div>
				</div>
			</div>
		);
	}

	return (
		<div
			className={cx(
				"relative overflow-hidden rounded-xl border border-secondary bg-primary font-body",
				className,
			)}
		>
			{header}
			{clipped}
			{collapsed ? showMore : null}
			{expanded ? showMore : null}
		</div>
	);
}
