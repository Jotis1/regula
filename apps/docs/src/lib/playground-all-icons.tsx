// Every icon and logo for the picker of the interactive example. It is large: import it only with `import()`, when
// someone opens the picker (`loadAllIcons`).
import type { IconComponent, IconComponentProps } from "@jotis-me/react";
// biome-ignore lint/performance/noNamespaceImport: it offers every export of the module
import * as icons from "@untitledui/icons";

// The logos go as images: importing the whole module here would put its 754 kB in every page that uses one of them
const urls = import.meta.glob<string>(
	"../../../../packages/assets/dist/logos/{app,integration,social}/*.svg",
	{
		query: "?no-inline",
		import: "default",
		eager: true,
	},
);

// The ones of a single colour take the colour of the text, as in the package: as an image they would be black in dark
const raws = import.meta.glob<string>(
	"../../../../packages/assets/dist/logos/{app,integration,social}/*-gray.svg",
	{
		query: "?raw",
		import: "default",
		eager: true,
	},
);

const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/** `social/discord-01-gray` is `SocialDiscord01LogoGray` in `@jotis-me/assets/logos`. */
function logoName(path: string): string {
	const [, set = "", file = "", gray] = path.match(/(\w+)\/([^/]+?)(-gray)?\.svg$/) ?? [];
	return `${[set, ...file.split("-")].map(capital).join("")}Logo${gray ? "Gray" : ""}`;
}

const logo =
	(url: string, mono: boolean) =>
	({ size = 20, className }: IconComponentProps) =>
		mono ? (
			<span
				aria-hidden="true"
				className={className}
				style={{
					display: "inline-block",
					width: size,
					height: size,
					background: "currentColor",
					mask: `url(${url}) center / contain no-repeat`,
				}}
			/>
		) : (
			<img src={url} alt="" width={size} height={size} className={className} />
		);

export const ALL_ICONS = Object.fromEntries([
	...Object.entries(icons).filter(([name]) => /^[A-Z]/.test(name)),
	...Object.entries(urls).map(([path, url]) => [
		logoName(path),
		logo(url, !!raws[path]?.includes("currentColor")),
	]),
]) as Record<string, IconComponent>;
