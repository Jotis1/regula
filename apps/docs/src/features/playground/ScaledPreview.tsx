// ScaledPreview en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import { InlineCTA, MetricCard } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { data, node } from "./lib/options";

export { ScaledPreview as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			node(
				"Un panel",
				<div inert className="grid grid-cols-2 gap-4 p-4">
					<MetricCard label="Gasto de octubre" value="1.284,50 €" change="8 %" trend="up" />
					<MetricCard label="Ahorro" value="412,00 €" change="3 %" trend="down" />
				</div>,
				`<div inert className="grid grid-cols-2 gap-4 p-4">
	<MetricCard label="Gasto de octubre" value="1.284,50 €" change="8 %" trend="up" />
	<MetricCard label="Ahorro" value="412,00 €" change="3 %" trend="down" />
</div>`,
				["MetricCard"],
			),
			node(
				"Un aviso",
				<InlineCTA
					title="Conecta tu banco"
					description="Importa los movimientos cada día sin subir extractos."
				/>,
				`<InlineCTA
	title="Conecta tu banco"
	description="Importa los movimientos cada día sin subir extractos."
/>`,
				["InlineCTA"],
			),
		],
	},
	// Without a box it fills its container
	box: { kind: "content", options: [data("300 × 100", [300, 100]), data("240 × 80", [240, 80])] },
};
