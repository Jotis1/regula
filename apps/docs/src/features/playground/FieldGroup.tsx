// FieldGroup in the interactive example (one file per component: design D4): the content is a node, chosen from
// prepared options.
import { Checkbox, Input } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { FieldGroup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Casillas",
				value: (
					<>
						<Checkbox label="Correo" defaultChecked />
						<Checkbox label="Móvil" />
						<Checkbox label="Resumen semanal" />
					</>
				),
				code: [
					'<Checkbox label="Correo" defaultChecked />',
					'<Checkbox label="Móvil" />',
					'<Checkbox label="Resumen semanal" />',
				].join("\n"),
				imports: ["Checkbox"],
			},
			{
				label: "Dirección",
				value: (
					<>
						<Input label="Calle y número" />
						<Input label="Código postal" />
						<Input label="Ciudad" />
					</>
				),
				code: [
					'<Input label="Calle y número" />',
					'<Input label="Código postal" />',
					'<Input label="Ciudad" />',
				].join("\n"),
				imports: ["Input"],
			},
		],
	},
};
