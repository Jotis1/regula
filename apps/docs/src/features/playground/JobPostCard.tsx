// JobPostCard in the interactive example (one file per component: design D4): the flag is a node, chosen from prepared
// options.

import { FlagEs } from "@untitledui/country-flags";
import type { Tweak } from "../../lib/playground";

export { JobPostCard as Component } from "@jotis-me/react";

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
};
