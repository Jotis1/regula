// HoverCard en el ejemplo interactivo (un fichero por componente: design D4): el contenido es un nodo, que se elige entre
// opciones preparadas. It is painted open: closed, nothing of its card is seen.
import { AvatarLabel, Button, HoverCard, type HoverCardProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { Anchored } from "./lib/anchored";

export function Component(props: HoverCardProps) {
	return (
		<Anchored placement={props.placement} height={220}>
			<HoverCard open {...props} />
		</Anchored>
	);
}

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Enlace",
				value: (
					<a href="#arthur" className="rounded-xs font-semibold text-brand-secondary">
						Arthur Dent
					</a>
				),
				code: '<a href="#arthur" className="rounded-xs font-semibold text-brand-secondary">Arthur Dent</a>',
			},
			{
				label: "Botón",
				value: <Button hierarchy="secondary">Arthur Dent</Button>,
				code: '<Button hierarchy="secondary">Arthur Dent</Button>',
				imports: ["Button"],
			},
		],
	},
	content: {
		kind: "content",
		options: [
			{
				label: "Ficha de una persona",
				value: (
					<>
						<AvatarLabel initials="AD" name="Arthur Dent" supporting="Diseño de producto" />
						<p className="mt-3">Lleva los informes y la app del móvil.</p>
					</>
				),
				code: [
					"<>",
					'\t<AvatarLabel initials="AD" name="Arthur Dent" supporting="Diseño de producto" />',
					'\t<p className="mt-3">Lleva los informes y la app del móvil.</p>',
					"</>",
				].join("\n"),
				imports: ["AvatarLabel"],
			},
			{
				label: "Resumen de un proyecto",
				value: (
					<>
						<p className="m-0 font-semibold text-primary">Reforma de la cocina</p>
						<p className="mt-1 mb-0">Has gastado 3.200 € de 5.000 €.</p>
					</>
				),
				code: [
					"<>",
					'\t<p className="m-0 font-semibold text-primary">Reforma de la cocina</p>',
					'\t<p className="mt-1 mb-0">Has gastado 3.200 € de 5.000 €.</p>',
					"</>",
				].join("\n"),
			},
		],
	},
};
