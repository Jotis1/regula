// Theme selector of the header (design D2): the package `Dropdown` with its usual button plus an icon. The button holds
// the three options (icon and name) and CSS shows the chosen one from `data-theme-choice` on <html>, which the <head>
// script sets before painting: the button is right from the first paint, before this island hydrates and even though
// the server does not know the choice.
import { Button, Dropdown } from "@jotis-me/react";
import { type ThemeChoice, useTheme } from "@jotis-me/react/theme";
import { ChevronDown, Monitor01, Moon01, Sun } from "@untitledui/icons";
import type { Lang } from "../lib/i18n";
import type { ShellTexts } from "../lib/i18n/es/shell";
import { InLang } from "./InLang";

const ICONS = { system: Monitor01, light: Sun, dark: Moon01 } as const;

const THEMES: ThemeChoice[] = ["system", "light", "dark"];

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

interface ThemeMenuProps {
	texts: ShellTexts["theme"];
	lang: Lang;
}

export function ThemeMenu({ texts, lang }: ThemeMenuProps) {
	// The choice is unknown until hydration (CSS shows it); the menu only opens once hydrated
	const [choice, setTheme] = useTheme();

	return (
		<InLang lang={lang}>
			<Dropdown
				trigger={
					// Same button the Dropdown renders by default, plus the chosen icon in its `iconLeading` slot, so icon and
					// text line up as in any other button of the system
					<Button
						hierarchy="secondary"
						iconTrailing={ChevronDown}
						iconLeading={
							// biome-ignore lint/complexity/noUselessFragments: IconProp takes one element, so the mapped icons need a wrapper
							<>
								{THEMES.map((value) => {
									const Icon = ICONS[value];
									return <Icon key={value} size={20} className={ICON_SHOWN[value]} />;
								})}
							</>
						}
					>
						{/* The accessible name is «Tema: Claro»: hidden texts (display: none) do not count */}
						<span className="sr-only">{texts.label}: </span>
						{THEMES.map((value) => (
							<span key={value} className={TEXT_SHOWN[value]}>
								{texts[value]}
							</span>
						))}
					</Button>
				}
				aria-label={texts.label}
				value={choice}
				onChange={(value) => setTheme(value as ThemeChoice)}
				items={THEMES.map((value) => ({ icon: ICONS[value], label: texts[value], value }))}
			/>
		</InLang>
	);
}
