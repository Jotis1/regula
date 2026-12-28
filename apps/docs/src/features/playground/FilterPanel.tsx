// FilterPanel en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { FilterPanel, type FilterPanelProps } from "@jotis-me/react";

/** Its bottom bar goes over the 24 px margin of the panel where it lives. */
export function Component(props: FilterPanelProps) {
	return (
		<div className="flex w-full rounded-xl bg-primary p-6">
			<FilterPanel {...props} />
		</div>
	);
}
