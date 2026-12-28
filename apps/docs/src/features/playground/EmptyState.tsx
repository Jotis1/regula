// EmptyState en el ejemplo interactivo (un fichero por componente: design D4): las acciones son nodos, que se eligen entre
// opciones preparadas.
import {
	IntegrationClaudeLogo,
	IntegrationFigmaLogo,
	IntegrationGithubLogo,
	IntegrationReactLogo,
} from "@jotis-me/assets/logos";
import { Avatar, Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { EmptyState as Component } from "@jotis-me/react";

const PEOPLE = ["AD", "FP", "TA", "ZB", "MA"];

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			{
				label: "Cinco personas",
				value: PEOPLE.map((initials) => <Avatar key={initials} initials={initials} />),
				code: '["AD", "FP", "TA", "ZB", "MA"].map((iniciales) => <Avatar key={iniciales} initials={iniciales} />)',
				imports: ["Avatar"],
			},
			{
				label: "Cuatro logos",
				value: [
					<IntegrationFigmaLogo key="figma" />,
					<IntegrationGithubLogo key="github" />,
					<IntegrationReactLogo key="react" />,
					<IntegrationClaudeLogo key="claude" />,
				],
				code: [
					"[",
					'\t<IntegrationFigmaLogo key="figma" />,',
					'\t<IntegrationGithubLogo key="github" />,',
					'\t<IntegrationReactLogo key="react" />,',
					'\t<IntegrationClaudeLogo key="claude" />,',
					"]",
				].join("\n"),
				imports: {
					"@jotis-me/assets/logos": [
						"IntegrationFigmaLogo",
						"IntegrationGithubLogo",
						"IntegrationReactLogo",
						"IntegrationClaudeLogo",
					],
				},
			},
		],
	},
	actions: {
		kind: "content",
		options: ["Limpiar filtros", "Añadir gasto", "Invitar", "Volver al inicio"].map((label) => ({
			label,
			value: <Button size="sm">{label}</Button>,
			code: `<Button size="sm">${label}</Button>`,
			imports: ["Button"],
		})),
	},
};
