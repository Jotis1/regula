import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";

/** A name and its value. */
export interface DataListItem {
	/** Name of the piece of data: "Plan". */
	label: ReactNode;
	/** Its value: "Pro". Empty (`null`, `undefined` or `""`), the list says there is none. */
	value: ReactNode;
}

export interface DataListProps {
	/** The pairs, in reading order. */
	items: DataListItem[];
	/**
	 * `row` puts the value next to its name, and under it when the space is narrow - `stacked`, always under it.
	 * @default "row"
	 */
	layout?: "row" | "stacked";
	/**
	 * Only with `row`: `end` takes the value to the other side, for amounts, and drops the lines between pairs.
	 * @default "start"
	 */
	align?: "start" | "end";
	/** Texts the component brings, to replace them. */
	labels?: { empty?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Pairs of name and value: the details of a plan, an order or a person. */
export function DataList({ items, layout = "row", align = "start", labels, className }: DataListProps) {
	const row = layout === "row" && align === "start";
	const ends = layout === "row" && align === "end";
	return (
		<div className={cx("@container w-full min-w-0 font-body text-sm", className)}>
			<dl
				className={cx(
					"m-0 flex flex-col",
					row ? "divide-y divide-secondary" : ends ? "gap-3" : "gap-4",
				)}
			>
				{items.map(({ label, value }, i) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: a pair has no other identity than its place
						key={i}
						className={cx(
							"flex min-w-0 gap-1",
							// Side by side while both fit
							ends ? "flex-wrap justify-between gap-x-4" : "flex-col",
							row && "py-3 first:pt-0 last:pb-0 @sm:flex-row @sm:gap-4",
						)}
					>
						<dt className={cx("text-tertiary", row && "@sm:w-2/5 @sm:flex-none")}>{label}</dt>
						<dd
							className={cx(
								"m-0 min-w-0 font-medium text-primary wrap-anywhere",
								ends ? "ml-auto text-right tabular-nums" : "flex-1",
							)}
						>
							{value === null || value === undefined || value === "" ? (
								<span className="font-normal text-tertiary">
									{said(labels?.empty ?? say("noData"))}
								</span>
							) : (
								value
							)}
						</dd>
					</div>
				))}
			</dl>
		</div>
	);
}
