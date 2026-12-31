import type { ChangelogTexts } from "../es/changelog";

export const changelog: ChangelogTexts = {
	description:
		"What has changed in each version of @jotis-me/react, @jotis-me/tokens and @jotis-me/assets.",
	lead: "What has changed in each version. The three packages (`@jotis-me/react`, `tokens` and `assets`) share a version number. The changes up to version 0.29.0 are written in Spanish.",
	kinds: { major: "Breaking changes", minor: "New", patch: "Fixes" },
	version: "Version {v}",
	one: "{n} change",
	other: "{n} changes",
	npm: "On npm:",
	spanish: ["These changes are written in Spanish.", "See them in the Spanish changelog"],
	updates: { "1.0.0-beta.0": "1.0, almost built." },
	drawing: {
		chart: "Spending this week",
		days: ["M", "T", "W", "T", "F"],
		button: "Publish",
		toggle: "Alerts",
	},
	empty: {
		title: "No versions published yet",
		description: "When the first one is published, its changes will appear here.",
	},
};
