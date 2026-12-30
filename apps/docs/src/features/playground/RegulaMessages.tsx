// RegulaMessages en el ejemplo interactivo (un fichero por componente: design D4). No pinta nada por sí mismo: dentro va
// una Pagination, que enseña el cambio en sus botones.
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
