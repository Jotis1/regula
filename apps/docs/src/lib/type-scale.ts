import tokens from "@jotis-me/tokens/tokens.json";

export interface TypeSize {
	/** The Tailwind class. */
	className: string;
	size: string;
	usage: string;
	font: string;
}

const FONT: Record<string, string> = { display: "font-display", body: "font-body", mono: "font-mono" };

/** Every size of the scale, once: the tokens repeat it for each weight and only one of them says what it is for. */
export const typeScale = (): TypeSize[] =>
	tokens.type.groups.flatMap((group) =>
		group.styles.flatMap((style) =>
			"usage" in style && style.usage
				? [
						{
							className: `text-${style.name.replace(/^text-/, "").replace(/-(regular|medium|semibold|bold)$/, "")}`,
							size: `${Number.parseInt(style.fontSize, 10)} / ${Number.parseInt(style.lineHeight, 10)} px`,
							usage: style.usage,
							font: FONT[group.family] ?? "font-body",
						},
					]
				: [],
		),
	);
