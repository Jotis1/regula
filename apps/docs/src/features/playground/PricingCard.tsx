// PricingCard en el ejemplo interactivo (un fichero por componente: design D4): las acciones son nodos, que se eligen
// entre opciones preparadas.
import { Button, PricingCard, type PricingCardProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { data, node } from "./lib/options";

export function Component(props: PricingCardProps) {
	return <PricingCard className="mx-auto" {...props} />;
}

const one = (label: string) =>
	node(label, <Button size="lg">{label}</Button>, `<Button size="lg">${label}</Button>`, ["Button"]);

const BASIC = ["Hasta 10 usuarios", "20 GB por persona", "Informes y gráficas", "Ayuda por correo"];

export const tweaks: Record<string, Tweak> = {
	features: {
		kind: "content",
		options: [
			data("Dos cosas", ["Un usuario", "1 GB para tus archivos"]),
			data("Cuatro cosas", BASIC),
			data("Ocho cosas", [
				...BASIC,
				"Exportar a Excel",
				"Reglas automáticas",
				"Copias de seguridad",
				"Ayuda por teléfono",
			]),
		],
	},
	actions: {
		kind: "content",
		options: [
			node(
				"Empezar y comparar",
				<>
					<Button size="lg">Empezar</Button>
					<Button hierarchy="secondary" size="lg">
						Comparar planes
					</Button>
				</>,
				`<>
	<Button size="lg">Empezar</Button>
	<Button hierarchy="secondary" size="lg">Comparar planes</Button>
</>`,
				["Button"],
			),
			one("Empezar"),
			one("Hablar con ventas"),
		],
	},
};
