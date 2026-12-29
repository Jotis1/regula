// Carousel en el ejemplo interactivo (un fichero por componente: design D4): las diapositivas son nodos, que se eligen
// entre opciones preparadas.
import type { Tweak } from "../../lib/playground";
import { PHOTOS } from "./lib/landscapes";

export { Carousel as Component } from "@jotis-me/react";

const PLANS = ["Oporto", "Lisboa", "Sevilla", "Bilbao", "Valencia", "Granada"];

export const tweaks: Record<string, Tweak> = {
	slides: {
		kind: "content",
		options: [
			{
				label: "Tres fotos",
				value: PHOTOS.map((p) => (
					<img key={p.alt} src={p.src} alt={p.alt} className="block h-56 w-full object-cover" />
				)),
				code: [
					"[",
					'\t<img key="puerto" src="/fotos/puerto.jpg" alt="El puerto al amanecer" className="block h-56 w-full object-cover" />,',
					'\t<img key="sierra" src="/fotos/sierra.jpg" alt="La sierra por la tarde" className="block h-56 w-full object-cover" />,',
					'\t<img key="cuaderno" src="/fotos/cuaderno.jpg" alt="Un cuaderno y un café junto a la ventana" className="block h-56 w-full object-cover" />,',
					"]",
				].join("\n"),
			},
			{
				label: "Seis tarjetas",
				value: PLANS.map((city) => (
					<div
						key={city}
						className="flex h-40 items-center justify-center rounded-xl border border-secondary bg-secondary font-semibold text-secondary"
					>
						{city}
					</div>
				)),
				code: [
					`${JSON.stringify(PLANS).replaceAll(",", ", ")}.map((ciudad) => (`,
					"\t<div",
					"\t\tkey={ciudad}",
					'\t\tclassName="flex h-40 items-center justify-center rounded-xl border border-secondary bg-secondary font-semibold text-secondary"',
					"\t>",
					"\t\t{ciudad}",
					"\t</div>",
					"))",
				].join("\n"),
			},
		],
	},
};
