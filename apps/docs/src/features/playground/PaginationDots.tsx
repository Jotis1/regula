// PaginationDots en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// `onChange` es una función y no cruza de Astro: aquí se elige como valor preparado y este envoltorio guarda la página.
import { PaginationDots, type PaginationDotsProps } from "@jotis-me/react";
import { useState } from "react";
import type { Tweak } from "../../lib/playground";

function PaginationDotsPlayground({
	onChange,
	current,
	...rest
}: Omit<PaginationDotsProps, "onChange"> & { onChange?: unknown }) {
	const [picked, setPicked] = useState<{ from: number; to: number }>();
	// Mover el control `current` manda sobre lo pulsado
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
