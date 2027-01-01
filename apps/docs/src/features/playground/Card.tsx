// Card in the interactive example (one file per component: design D4): its parts are nodes, chosen from prepared options.
import { Button, CardBody, CardFooter, CardHeader, CardImage } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { HILLS } from "./lib/landscapes";

export { Card as Component } from "@jotis-me/react";

const IMAGE = [
	"<CardImage>",
	'\t<img src="/fotos/sierra.jpg" alt="La sierra por la tarde" />',
	"</CardImage>",
];
const REST = [
	'<CardHeader title="Refugio de la sierra" description="Hasta 12 personas" />',
	"<CardBody>Libre del viernes al domingo.</CardBody>",
	'<CardFooter actions={<Button size="sm">Reservar</Button>} />',
];
const rest = (
	<>
		<CardHeader title="Refugio de la sierra" description="Hasta 12 personas" />
		<CardBody>Libre del viernes al domingo.</CardBody>
		<CardFooter actions={<Button size="sm">Reservar</Button>} />
	</>
);

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Con todas sus partes",
				value: (
					<>
						<CardImage>
							<img src={HILLS} alt="La sierra por la tarde" />
						</CardImage>
						{rest}
					</>
				),
				code: ["<>", ...[...IMAGE, ...REST].map((l) => `\t${l}`), "</>"].join("\n"),
				imports: ["Button", "CardBody", "CardFooter", "CardHeader", "CardImage"],
			},
			{
				label: "Sin imagen",
				value: rest,
				code: ["<>", ...REST.map((l) => `\t${l}`), "</>"].join("\n"),
				imports: ["Button", "CardBody", "CardFooter", "CardHeader"],
			},
			{
				label: "Sin partes",
				value: <p className="m-0">Libre del viernes al domingo.</p>,
				code: '<p className="m-0">Libre del viernes al domingo.</p>',
			},
		],
	},
};
