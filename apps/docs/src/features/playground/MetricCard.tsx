// MetricCard en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { Button } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

export { MetricCard as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	chart: {
		kind: "content",
		options: [
			prepared("Seis meses al alza", [820, 910, 880, 1100, 960, 1284]),
			prepared("Seis meses a la baja", [1284, 1190, 1240, 1020, 1060, 940]),
		],
	},
	menu: { kind: "content", options: [prepared("Con botón de opciones", true)] },
	footer: {
		kind: "content",
		options: [
			{
				label: "Ver informe",
				value: (
					<Button hierarchy="link-color" size="sm">
						Ver informe
					</Button>
				),
				code: '<Button hierarchy="link-color" size="sm">Ver informe</Button>',
				imports: ["Button"],
			},
		],
	},
};
