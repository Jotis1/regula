// CardImage in the interactive example (one file per component: design D4), inside its card.
import { Card, CardImage, type CardImageProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { DESK, HILLS } from "./lib/landscapes";
import { photo } from "./lib/photos";

export function Component(props: CardImageProps) {
	return (
		<Card className="mx-auto max-w-96">
			<CardImage {...props} />
		</Card>
	);
}

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			photo("La sierra", HILLS, "/fotos/sierra.jpg"),
			photo("Un cuaderno", DESK, "/fotos/cuaderno.jpg"),
		],
	},
};
