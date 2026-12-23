// The home hero on a narrow screen: there is no room around the headline and no mouse, so the cards go below the
// search, in focus, and change by themselves without a pointer. Its own island, so a phone downloads only these.
import { useRef } from "react";
import { COLUMN_STEPS } from "./demo";
import { BARE, CARD, TILES } from "./tiles";
import { useDemo } from "./use-demo";

export function HomeColumn() {
	const root = useRef<HTMLDivElement>(null);
	const { state } = useDemo(COLUMN_STEPS, root);
	return (
		<div
			ref={root}
			aria-hidden="true"
			inert
			className="relative max-h-120 overflow-hidden"
			data-home-column
		>
			<div className="flex flex-col gap-3">
				{COLUMN_STEPS.map((id) => (
					<div
						key={id}
						className={`${BARE.includes(id) ? "" : CARD} min-w-0 overflow-hidden`}
						data-tile={id}
					>
						{TILES[id]?.(state)}
					</div>
				))}
			</div>
			<div className="absolute inset-x-0 bottom-0 h-30 bg-linear-to-b from-transparent to-(--bg-primary)" />
		</div>
	);
}
