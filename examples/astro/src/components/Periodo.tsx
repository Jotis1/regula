// .tsx wrapper: props that are functions (onChange) cannot go from an .astro to an island.
import { ButtonGroup } from "@jotis-me/react";
import { Clock } from "@untitledui/icons";
import { useState } from "react";

export function Periodo() {
	const [value, setValue] = useState("m");
	return (
		<div className="flex flex-col gap-3">
			<ButtonGroup
				aria-label="Periodo"
				value={value}
				onChange={setValue}
				items={[
					{ value: "a", label: "12 meses" },
					{ value: "m", label: "7 días" },
					{ value: "d", label: "24 horas", icon: Clock },
				]}
			/>
			<p className="text-sm text-tertiary" data-testid="elegido">
				Elegido: {value}
			</p>
		</div>
	);
}
