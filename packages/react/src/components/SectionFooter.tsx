import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";

export interface SectionFooterProps {
	/** On the left: a link, a `ButtonGroup`… */
	start?: ReactNode;
	/** Buttons on the right: the main action goes last. */
	actions?: ReactNode;
	/**
	 * Adds the padding of a card (24px at the sides, 16px at the bottom).
	 * @deprecated Use `CardFooter`, inside `Card`. It goes away in 2.0.
	 */
	card?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Footer of a section with a top line: a link or group on the left and the actions on the right. */
export function SectionFooter({ start, actions, card, className }: SectionFooterProps) {
	return (
		<div className={cx("flex flex-col gap-4 font-body", className)}>
			<Line />
			<div className={cx("flex flex-wrap items-center gap-4", card && "px-6 pb-4")}>
				{start ?? null}
				<div className="ml-auto flex flex-wrap items-center gap-3">{actions ?? null}</div>
			</div>
		</div>
	);
}
