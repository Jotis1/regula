// Tag in the interactive example (one file per component: design D4): the flag, the avatar and the close button are
// chosen from prepared options.
import { Avatar } from "@jotis-me/react";
import { FlagEs } from "@untitledui/country-flags";
import type { Tweak } from "../../lib/playground";

export { Tag as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	flag: {
		kind: "content",
		options: [
			{
				label: "Bandera",
				value: <FlagEs />,
				code: "<FlagEs />",
				imports: { "@untitledui/country-flags": ["FlagEs"] },
			},
		],
	},
	avatar: {
		kind: "content",
		options: [
			{
				label: "Avatar",
				value: <Avatar size="xs" initials="AD" alt="Arthur Dent" />,
				code: '<Avatar size="xs" initials="AD" alt="Arthur Dent" />',
				imports: ["Avatar"],
			},
		],
	},
	onRemove: {
		kind: "content",
		options: [{ label: "Con cierre", value: () => {}, code: "() => {}" }],
	},
};
