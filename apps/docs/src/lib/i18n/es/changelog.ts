// `/changelog/`: what goes around the changes, whose text comes from the CHANGELOG.md files.
export const changelog = {
	description: "Qué ha cambiado en cada versión de @jotis-me/react, @jotis-me/tokens y @jotis-me/assets.",
	lead: "Qué ha cambiado en cada versión. Los tres paquetes (`@jotis-me/react`, `tokens` e `assets`) comparten número de versión.",
	kinds: { major: "Cambios que rompen", minor: "Novedades", patch: "Arreglos" },
	/** The picker of the major version. */
	version: "Versión {v}",
	one: "{n} cambio",
	other: "{n} cambios",
	npm: "En npm:",
	/** In a version whose changes have no English. */
	spanish: ["", ""],
	empty: {
		title: "Aún no hay versiones publicadas",
		description: "Cuando se publique la primera, sus cambios aparecerán aquí.",
	},
};
export type ChangelogTexts = typeof changelog;
