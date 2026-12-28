// CompareSlider en el ejemplo interactivo (un fichero por componente: design D4): las dos capas son nodos, que se eligen
// entre pantallas preparadas.

import { ExpensesScreen } from "../../components/ExpensesScreen";
import type { Tweak } from "../../lib/playground";

export { CompareSlider as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	before: {
		kind: "content",
		options: [
			{
				label: "Pantalla oscura",
				value: <ExpensesScreen mode="dark" />,
				code: '<img src="/capturas/oscuro.png" alt="Los gastos en oscuro" className="size-full object-cover" />',
			},
			{
				label: "Pantalla clara",
				value: <ExpensesScreen mode="light" />,
				code: '<img src="/capturas/claro.png" alt="Los gastos en claro" className="size-full object-cover" />',
			},
		],
	},
	after: {
		kind: "content",
		options: [
			{
				label: "Pantalla clara",
				value: <ExpensesScreen mode="light" />,
				code: '<img src="/capturas/claro.png" alt="Los gastos en claro" className="size-full object-cover" />',
			},
			{
				label: "Pantalla oscura",
				value: <ExpensesScreen mode="dark" />,
				code: '<img src="/capturas/oscuro.png" alt="Los gastos en oscuro" className="size-full object-cover" />',
			},
		],
	},
};
