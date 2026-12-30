// AnimatedNumber in the interactive example: one file per component so that each page loads only its own (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { AnimatedNumber as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	format: {
		kind: "content",
		options: [
			prepared("Euros", { style: "currency", currency: "EUR" }),
			prepared("Sin decimales", { maximumFractionDigits: 0 }),
			prepared("Kilómetros", { style: "unit", unit: "kilometer" }),
		],
	},
};
