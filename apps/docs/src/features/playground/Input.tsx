// Input en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { PaymentAmexMd, PaymentMastercardMd, PaymentVisaMd } from "@jotis-me/assets/payments";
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
	cardLogos: {
		kind: "content",
		options: [
			{
				label: "Visa, Mastercard y Amex",
				value: {
					visa: <PaymentVisaMd />,
					mastercard: <PaymentMastercardMd />,
					amex: <PaymentAmexMd />,
				},
				code: "{\n\tvisa: <PaymentVisaMd />,\n\tmastercard: <PaymentMastercardMd />,\n\tamex: <PaymentAmexMd />,\n}",
				imports: {
					"@jotis-me/assets/payments": ["PaymentAmexMd", "PaymentMastercardMd", "PaymentVisaMd"],
				},
			},
		],
	},
};
