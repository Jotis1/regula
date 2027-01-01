// CardBody in the interactive example (one file per component: design D4), inside its card.
import { Card, CardBody, type CardBodyProps, CardHeader } from "@jotis-me/react";

export function Component(props: CardBodyProps) {
	return (
		<Card className="mx-auto max-w-96">
			<CardHeader title="Suscripciones" />
			<CardBody {...props} />
		</Card>
	);
}
