// Tooltip en el ejemplo interactivo (un fichero por componente: design D4): lo que envuelve es un nodo, que se elige
// entre opciones preparadas. It is painted open: closed, nothing of its bubble is seen.
import { Button, Tooltip, type TooltipProps } from "@jotis-me/react";
import { InfoCircle } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";

export function Component(props: TooltipProps) {
	return <Tooltip open {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Botón",
				value: <Button hierarchy="secondary">Exportar</Button>,
				code: '<Button hierarchy="secondary">Exportar</Button>',
				imports: ["Button"],
			},
			{
				label: "Botón de icono",
				value: <Button hierarchy="tertiary" iconOnly={InfoCircle} label="Más información" />,
				code: '<Button hierarchy="tertiary" iconOnly={InfoCircle} label="Más información" />',
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["InfoCircle"] },
			},
		],
	},
};
