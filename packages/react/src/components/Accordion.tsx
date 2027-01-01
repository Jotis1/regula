"use client";

import { MinusCircle } from "@untitledui/icons";
import { type KeyboardEvent, type ReactNode, useId, useRef } from "react";
import { cx } from "../internal/cx.js";
import { FOLD, FOLD_INNER, FOLD_INNER_OPEN, FOLD_OPEN, folded } from "../internal/motion.js";
import { useControllable } from "../internal/use-controllable.js";

/** A section of the accordion: its title and what it hides. */
export interface AccordionItem {
	/** Stable identifier; by default, the position. */
	id?: string;
	/** The question. */
	title: ReactNode;
	/** The answer. */
	content: ReactNode;
}

export interface AccordionProps {
	/** The panels, in order. */
	items: AccordionItem[];
	/** The open ones (controlled): their `id` (or positions as text). */
	open?: string[];
	/**
	 * The ones open at the start (uncontrolled).
	 * @default []
	 */
	defaultOpen?: string[];
	/** Called with the ids of the open panels whenever one opens or closes. */
	onOpenChange?: (open: string[]) => void;
	/** Only one open at a time: opening one closes the rest. */
	single?: boolean;
	/** The open and close icon, on the left or on the right. @default "right" */
	iconPosition?: "left" | "right";
	/** A line between the questions. */
	divider?: boolean;
	/** Heading level of each question. @default 3 */
	headingLevel?: 2 | 3 | 4;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Frequently asked questions (Figma `_FAQ item`, `1358:191490`): each question is a button with `aria-expanded` that
 * opens its answer in a named region. The icon (plus and minus in a circle) goes on the left or on the right, with or
 * without a line between questions, and with `single` only one stays open. The up and down arrows, Home and End move
 * the focus between questions.
 */
export function Accordion({
	items,
	open: openProp,
	defaultOpen = [],
	onOpenChange,
	single,
	iconPosition = "right",
	divider,
	headingLevel = 3,
	className,
}: AccordionProps) {
	const base = useId();
	const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
	const buttons = useRef<(HTMLButtonElement | null)[]>([]);
	const Heading = `h${headingLevel}` as "h3";
	const keyOf = (item: AccordionItem, i: number) => item.id ?? String(i);
	const toggle = (key: string) => {
		const isOpen = open.includes(key);
		setOpen(isOpen ? open.filter((k) => k !== key) : single ? [key] : [...open, key]);
	};
	const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
		const last = items.length - 1;
		const to =
			e.key === "ArrowDown"
				? i === last
					? 0
					: i + 1
				: e.key === "ArrowUp"
					? i === 0
						? last
						: i - 1
					: e.key === "Home"
						? 0
						: e.key === "End"
							? last
							: -1;
		if (to < 0) return;
		e.preventDefault();
		buttons.current[to]?.focus();
	};
	const Plus = iconPosition === "left" ? "mt-0.5" : "";
	return (
		<div className={cx("flex w-full flex-col font-body", divider ? "" : "gap-8", className)}>
			{items.map((item, i) => {
				const key = keyOf(item, i);
				const isOpen = open.includes(key);
				const id = `${base}-${i}`;
				const icon = (
					<span
						aria-hidden="true"
						className={cx("relative flex shrink-0 text-fg-quaternary", Plus)}
					>
						<MinusCircle size={24} />
						{/* The bar of the plus, which shrinks when it opens */}
						<span
							className={cx(
								"absolute top-[7px] left-[11px] h-2.5 w-0.5 rounded-full bg-current motion-safe:transition-[scale] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
								isOpen && "scale-y-0",
							)}
						/>
					</span>
				);
				return (
					<div
						key={key}
						className={cx(
							divider && "border-t border-secondary py-6 first:border-t-0 first:pt-0",
						)}
					>
						<Heading className="m-0">
							<button
								ref={(el) => {
									buttons.current[i] = el;
								}}
								type="button"
								id={`${id}-button`}
								aria-expanded={isOpen}
								aria-controls={`${id}-panel`}
								onClick={() => toggle(key)}
								onKeyDown={(e) => onKeyDown(e, i)}
								className="flex w-full cursor-pointer items-start gap-6 rounded-md border-0 bg-transparent p-0 text-left text-lg font-semibold text-primary outline-none focus-visible:shadow-focus-ring @container"
							>
								{iconPosition === "left" ? icon : null}
								<span className="min-w-0 flex-1">{item.title}</span>
								{iconPosition === "right" ? icon : null}
							</button>
						</Heading>
						<section
							id={`${id}-panel`}
							aria-labelledby={`${id}-button`}
							{...folded(isOpen)}
							className={cx(FOLD, isOpen && FOLD_OPEN)}
						>
							<div className={cx(FOLD_INNER, isOpen && FOLD_INNER_OPEN)}>
								{/* The margin, inside what folds: outside, a remainder would disappear all at once */}
								<div
									className={cx(
										"pt-2 text-md text-tertiary",
										iconPosition === "left" ? "pl-12" : "pr-12",
									)}
								>
									{item.content}
								</div>
							</div>
						</section>
					</div>
				);
			})}
		</div>
	);
}
