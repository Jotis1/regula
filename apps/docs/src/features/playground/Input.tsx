// Input en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { Copy01 } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";
import { labelAsideTweaks } from "./lib/label-aside";

export { Input as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	...labelAsideTweaks,
	trailingButton: {
		kind: "content",
		options: [
			{
				label: "Copiar",
				value: { label: "Copiar", icon: Copy01 },
				code: '{ label: "Copiar", icon: Copy01 }',
				imports: { "@untitledui/icons": ["Copy01"] },
			},
		],
	},
};
