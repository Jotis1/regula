// HoverCard en el ejemplo interactivo (un fichero por componente: design D4): el contenido es un nodo, que se elige entre
// opciones preparadas.
import { AvatarLabel } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { HoverCard as Component } from "@jotis-me/react";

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
		],
	},
};
