// RegulaMessages in the interactive example (one file per component: design D4). It paints nothing by itself: inside
// goes a Pagination, which shows the change in its buttons.
import { Pagination, RegulaMessages } from "@jotis-me/react";
import type { ComponentProps } from "react";

function RegulaMessagesDemo({ messages }: Pick<ComponentProps<typeof RegulaMessages>, "messages">) {
	return (
		<div className="w-full max-w-2xl">
			<RegulaMessages messages={messages}>
				<Pagination variant="page-default" total={3} />
			</RegulaMessages>
		</div>
	);
}

export { RegulaMessagesDemo as Component };
