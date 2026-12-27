"use client";

import { ButtonGroup } from "@jotis-me/react";
import { type ThemeChoice, useTheme } from "@jotis-me/react/theme";

export function Tema() {
	const [tema, setTema] = useTheme();
	return (
		<ButtonGroup
			aria-label="Tema"
			value={tema}
			onChange={(v) => setTema(v as ThemeChoice)}
			items={[
				{ value: "system", label: "Sistema" },
				{ value: "light", label: "Claro" },
				{ value: "dark", label: "Oscuro" },
			]}
		/>
	);
}
