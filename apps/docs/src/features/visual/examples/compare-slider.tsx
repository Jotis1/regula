// Example of CompareSlider: the same screen in dark (below) and in light (on top), made with `dark-mode` and
// `light-mode` from @jotis-me/tokens. The two themes go in sibling layers: a `dark-mode` inside a `light-mode` is not
// supported, so the dark one is never nested inside the light one.

import { CompareSlider } from "@jotis-me/react";
import { ExpensesScreen } from "../../../components/ExpensesScreen";

export function CompareSliderExample() {
	return (
		<div className="flex flex-col gap-6">
			<CompareSlider
				label="Tema de la pantalla"
				before={<ExpensesScreen mode="dark" />}
				after={<ExpensesScreen mode="light" />}
				labels={{ before: "Oscuro", after: "Claro" }}
				height={300}
			/>
			<CompareSlider
				label="Antes y después"
				before={<ExpensesScreen mode="dark" />}
				after={<ExpensesScreen mode="light" />}
				defaultValue={30}
				height={290}
			/>
		</div>
	);
}
