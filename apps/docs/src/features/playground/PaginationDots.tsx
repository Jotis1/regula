// PaginationDots in the interactive example: one file per component, so that each page only loads its own (design D4).
// `onChange` is a function and does not cross from Astro: here it is chosen as a prepared value and this wrapper keeps
// the page.
import { PaginationDots, type PaginationDotsProps } from "@jotis-me/react";
import { useState } from "react";
import type { Tweak } from "../../lib/playground";

function PaginationDotsPlayground({
	onChange,
	current,
	...rest
}: Omit<PaginationDotsProps, "onChange"> & { onChange?: unknown }) {
	const [picked, setPicked] = useState<{ from: number; to: number }>();
	// Moving the `current` control overrides what was pressed
	const shown = picked?.from === current ? picked.to : current;
	const go = (to: number) => setPicked({ from: current, to });
	const navigable = onChange != null;
	return (
		<PaginationDots
			{...rest}
			current={navigable ? shown : current}
			onChange={navigable ? go : undefined}
			onFilled={() => shown < rest.total && go(shown + 1)}
		/>
	);
}

export const tweaks: Record<string, Tweak> = {
	onChange: {
		kind: "content",
		options: [{ label: "Navegable", value: true, code: "(page) => console.log(page)" }],
	},
};

export { PaginationDotsPlayground as Component };
