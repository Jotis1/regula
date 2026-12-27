import { Highlight } from "@jotis-me/react";

export function HighlightExample() {
	return (
		<div className="flex max-w-160 flex-col gap-8 py-4">
			<p className="m-0 font-display text-display-md font-bold text-primary">
				Un sistema para <Highlight>toda la suite</Highlight>
			</p>
			<p className="m-0 text-lg leading-8 text-secondary">
				Cada vista tiene una sola acción principal.{" "}
				<Highlight>
					Si dos botones piden lo mismo con la misma fuerza, ninguno destaca, y quien lee tiene que
					decidir por ti
				</Highlight>
				. El resto van en secundario.
			</p>
			<p className="m-0 text-sm text-tertiary">
				Puedes <Highlight>cancelar cuando quieras</Highlight> desde los ajustes.
			</p>
		</div>
	);
}
