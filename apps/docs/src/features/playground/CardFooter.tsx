// CardFooter in the interactive example (one file per component: design D4), inside its card.
import { Button, Card, CardBody, CardFooter, type CardFooterProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export function Component(props: CardFooterProps) {
	return (
		<Card className="mx-auto max-w-96">
			<CardBody>Hay una factura sin pagar desde el lunes.</CardBody>
			<CardFooter {...props} />
		</Card>
	);
}

export const tweaks: Record<string, Tweak> = {
	children: { kind: "hidden" },
	actions: {
		kind: "content",
		options: [
			{
				label: "Un botón",
				value: <Button size="sm">Pagar</Button>,
				code: '<Button size="sm">Pagar</Button>',
				imports: ["Button"],
			},
		],
	},
	start: {
		kind: "content",
		options: [
			{
				label: "Un enlace",
				value: <Button hierarchy="link-gray">Ver la factura</Button>,
				code: '<Button hierarchy="link-gray">Ver la factura</Button>',
				imports: ["Button"],
			},
		],
	},
};
