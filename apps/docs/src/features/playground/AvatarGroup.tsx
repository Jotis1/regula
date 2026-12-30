// AvatarGroup in the interactive example (one file per component: design D4): the add button appears with a function,
// which is chosen from prepared options.
import type { Tweak } from "../../lib/playground";

export { AvatarGroup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	onAdd: {
		kind: "content",
		options: [{ label: "Con botón de añadir", value: () => {}, code: "() => {}" }],
	},
};
