// ChartMarker en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { ChartMarker, type ChartMarkerProps } from "@jotis-me/react";

/** Its bubble goes over its box: the space of the chart where it lives. */
export function Component(props: ChartMarkerProps) {
	return (
		<div className="mx-auto w-fit pt-16">
			<ChartMarker {...props} />
		</div>
	);
}
