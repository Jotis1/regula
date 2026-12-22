// Theme selector of the header (design D2): the package `Dropdown` with its usual button plus an icon. The button holds
// the three options (icon and name) and CSS shows the chosen one from `data-theme-choice` on <html>, which the <head>
// script sets before painting: the button is right from the first paint, before this island hydrates and even though
// the server does not know the choice.
import { Button, Dropdown } from "@jotis-me/react";
import { ChevronDown, Monitor01, Moon01, Sun } from "@untitledui/icons";
import { useEffect, useState } from "react";
import {
	followSystem,
	onThemeChange,
	setTheme,
	THEME_OPTIONS,
	type ThemeChoice,
	themeChoice,
} from "../lib/theme";

const ICONS = { system: Monitor01, light: Sun, dark: Moon01 } as const;

const ITEMS = THEME_OPTIONS.map((o) => ({ icon: ICONS[o.value], label: o.label, value: o.value }));

// Class names are written out in full so Tailwind can find them
const ICON_SHOWN: Record<ThemeChoice, string> = {
	system: "hidden in-data-[theme-choice=system]:block",
	light: "hidden in-data-[theme-choice=light]:block",
	dark: "hidden in-data-[theme-choice=dark]:block",
};
const TEXT_SHOWN: Record<ThemeChoice, string> = {
	system: "hidden in-data-[theme-choice=system]:inline",
	light: "hidden in-data-[theme-choice=light]:inline",
	dark: "hidden in-data-[theme-choice=dark]:inline",
};

// Same button the Dropdown renders by default, plus the chosen icon in its `iconLeading` slot, so icon and text line
// up as in any other button of the system
const TRIGGER = (
	<Button
		hierarchy="secondary"
		iconTrailing={ChevronDown}
		iconLeading={
			// biome-ignore lint/complexity/noUselessFragments: IconProp takes one element, so the mapped icons need a wrapper
			<>
				{THEME_OPTIONS.map((o) => {
					const Icon = ICONS[o.value];
					return <Icon key={o.value} size={20} className={ICON_SHOWN[o.value]} />;
				})}
			</>
		}
	>
		{/* The accessible name is «Tema: Claro»: hidden texts (display: none) do not count */}
		<span className="sr-only">Tema: </span>
		{THEME_OPTIONS.map((o) => (
			<span key={o.value} className={TEXT_SHOWN[o.value]}>
				{o.label}
			</span>
		))}
	</Button>
);

export function ThemeMenu() {
	// The choice is unknown until hydration (CSS shows it); the menu only opens once hydrated
	const [choice, setChoice] = useState<ThemeChoice>("system");

	useEffect(() => {
		followSystem();
		setChoice(themeChoice());
		return onThemeChange(() => setChoice(themeChoice()));
	}, []);

	return (
		<Dropdown
			trigger={TRIGGER}
			aria-label="Tema"
			selectedValue={choice}
			onSelectionChange={(value) => setTheme(value as ThemeChoice)}
			items={ITEMS}
		/>
	);
}
