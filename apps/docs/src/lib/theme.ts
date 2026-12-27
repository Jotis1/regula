// The three themes with their visible names, shared by the header selector and the mobile menu. Choosing and
// remembering are in `@jotis-me/react/theme`.
import type { ThemeChoice } from "@jotis-me/react/theme";

export const THEME_OPTIONS: { value: ThemeChoice; label: string }[] = [
	{ value: "system", label: "Sistema" },
	{ value: "light", label: "Claro" },
	{ value: "dark", label: "Oscuro" },
];
