// Prepared value of `labelAside` for the interactive example of the fields and of Toggle: a node, which does not cross
// from Astro.
import { Badge, Button } from "@jotis-me/react";
import type { Tweak } from "../../../lib/playground";

export const labelAsideTweaks: Record<string, Tweak> = {
	labelAside: {
		kind: "content",
		options: [
			{
				label: "Cambiado + Restablecer",
				value: (
					<>
						<Badge color="brand" size="sm">
							Cambiado
						</Badge>
						<Button hierarchy="link-gray" size="xs">
							Restablecer
						</Button>
					</>
				),
				code: [
					"<>",
					'\t<Badge color="brand" size="sm">Cambiado</Badge>',
					'\t<Button hierarchy="link-gray" size="xs">Restablecer</Button>',
					"</>",
				].join("\n"),
				imports: ["Badge", "Button"],
			},
		],
	},
};
