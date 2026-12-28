// RadioGroup en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { PaymentApplePayMd, PaymentVisaMd } from "@jotis-me/assets/payments";
import type { Tweak } from "../../lib/playground";
import { TIPOS_DEL_FIGMA } from "../../lib/starts/tipos-del-figma";

export { RadioGroup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	options: {
		kind: "content",
		options: [
			...(TIPOS_DEL_FIGMA.RadioGroup?.options ?? []),
			{
				label: "Con precio",
				value: [
					{ value: "mensual", label: "Mensual", supporting: "10 €/mes" },
					{ value: "anual", label: "Anual", supporting: "100 €/año", hint: "Dos meses gratis" },
				],
				code: '[\n\t{ value: "mensual", label: "Mensual", supporting: "10 €/mes" },\n\t{ value: "anual", label: "Anual", supporting: "100 €/año", hint: "Dos meses gratis" },\n]',
			},
			{
				label: "Métodos de pago",
				value: [
					{
						value: "visa",
						label: "Visa terminada en 1234",
						hint: "Caduca el 06/2028",
						paymentIcon: <PaymentVisaMd />,
					},
					{ value: "apple", label: "Apple Pay", paymentIcon: <PaymentApplePayMd /> },
				],
				code: [
					"[",
					"\t{",
					'\t\tvalue: "visa",',
					'\t\tlabel: "Visa terminada en 1234",',
					'\t\thint: "Caduca el 06/2028",',
					"\t\tpaymentIcon: <PaymentVisaMd />,",
					"\t},",
					'\t{ value: "apple", label: "Apple Pay", paymentIcon: <PaymentApplePayMd /> },',
					"]",
				].join("\n"),
				imports: { "@jotis-me/assets/payments": ["PaymentApplePayMd", "PaymentVisaMd"] },
			},
		],
	},
};
