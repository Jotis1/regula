// MessageInput en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { Tag } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { MessageInput as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	attachments: {
		kind: "content",
		options: [
			{ label: "Un archivo", value: <Tag>presupuesto.pdf</Tag>, code: "<Tag>presupuesto.pdf</Tag>" },
		],
	},
};
