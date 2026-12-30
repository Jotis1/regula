// The brand to try on the home: a color goes in and a screen in both themes comes out. Only the sample changes.
import { Badge, BarChart, Button, Popover, ProgressBar, Toggle, ToggleButton } from "@jotis-me/react";
import { lazy, type ReactNode, Suspense, useState } from "react";
import type { Brand, Mode } from "../../lib/brand-style";
import { contrast, MIN, ratio } from "../../lib/contrast";
import type { Lang } from "../../lib/i18n";
import type { HomeTexts } from "../../lib/i18n/es/home";
import { InLang } from "../InLang";

const ColorPicker = lazy(() => import("./HeavyFields").then((m) => ({ default: m.ColorPicker })));

const COLORS = [
	{ hex: "#4e3bf0", id: "indigo" },
	{ hex: "#0057b8", id: "blue" },
	{ hex: "#d6336c", id: "pink" },
	{ hex: "#ffd500", id: "yellow" },
	{ hex: "#0f766e", id: "green" },
] as const;

type BrandTexts = HomeTexts["brand"];

function Screen({ mode, brand, texts }: { mode: Mode; brand: Brand; texts: BrandTexts }) {
	return (
		<div
			className={`${mode}-mode flex min-w-0 flex-1 flex-col gap-5 bg-primary p-5 text-primary sm:p-6`}
			style={brand[mode]}
			data-sample={mode}
		>
			<div className="flex items-center justify-between gap-3">
				<span className="text-sm font-medium text-tertiary">{texts.month}</span>
				<Badge color="brand">{texts.open}</Badge>
			</div>
			<p className="m-0 font-display text-display-sm font-semibold">{texts.amount}</p>
			<ProgressBar value={62} aria-label={texts.used} />
			<BarChart
				aria-label={texts.byMonth}
				height={150}
				categories={texts.months}
				series={[{ name: texts.spending, data: [980, 1420, 1610, 1190, 1284] }]}
			/>
			<Toggle label={texts.warn} defaultChecked />
			<div className="flex flex-wrap gap-3">
				<Button size="sm">{texts.add}</Button>
				<Button size="sm" hierarchy="secondary">
					{texts.export}
				</Button>
			</div>
		</div>
	);
}

interface BrandDemoProps {
	texts: BrandTexts;
	lang: Lang;
	/** The brand at the start, worked out by the page. */
	start: Brand;
	/** The title of the section, which the page writes. */
	children?: ReactNode;
}

export const BrandDemo = (props: BrandDemoProps) => (
	<InLang lang={props.lang}>
		<Demo {...props} />
	</InLang>
);

function Demo({ texts, lang, start, children }: BrandDemoProps) {
	const [brand, setBrand] = useState(start);
	const { color, solid } = brand;
	// Working out a scale needs every token of the package: it is downloaded with the first color that is picked
	const pick = async (hex: string) => {
		const { brandOf } = await import("../../lib/brand-style");
		setBrand(brandOf(hex));
	};
	const pairs = [
		{ name: texts.yours, hex: color },
		{ name: texts.buttons, hex: solid },
	];
	return (
		<div
			className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12"
			data-brand
		>
			<div className="flex flex-col gap-6">
				{children}
				<div className="flex flex-wrap items-center gap-3">
					{COLORS.map(({ hex, id }) => (
						<ToggleButton
							key={hex}
							size="sm"
							label={texts.colors[id]}
							title={texts.colors[id]}
							iconOnly={<span className="size-5 rounded-full" style={{ background: hex }} />}
							selected={hex === color}
							onChange={() => pick(hex)}
						/>
					))}
					<Popover
						aria-label={texts.other}
						width={320}
						trigger={
							<Button hierarchy="secondary" size="sm">
								{texts.other}
							</Button>
						}
					>
						<Suspense fallback={<div className="h-80" />}>
							<ColorPicker
								defaultValue={color}
								onChange={(hex) => /^#[\da-f]{6}$/i.test(hex) && pick(hex.toLowerCase())}
								className="w-full bg-transparent p-0 shadow-none"
							/>
						</Suspense>
					</Popover>
				</div>
				<dl className="m-0 grid grid-cols-2 gap-3">
					{pairs.map(({ name, hex }) => {
						const value = contrast(hex, "#ffffff") ?? 0;
						return (
							<div
								key={name}
								className="flex flex-col gap-2 rounded-xl border border-secondary p-4"
							>
								<dt className="text-sm text-tertiary">{name}</dt>
								<dd
									className="m-0 flex h-11 items-center justify-center rounded-lg text-md font-semibold text-white"
									style={{ background: hex }}
									aria-hidden="true"
									// It may fail the contrast on purpose: that is what it shows, with its ratio written below
									data-contrast-sample
								>
									{texts.save}
								</dd>
								<dd className="m-0 flex flex-wrap items-center justify-between gap-2 text-sm text-secondary">
									<code className="font-mono text-code-xs">{hex}</code>
									<Badge color={value >= MIN.text ? "success" : "error"}>
										{lang === "en" ? `${value}:1` : ratio(value)}
									</Badge>
								</dd>
							</div>
						);
					})}
				</dl>
				{/* Room for the longest of the two texts, so nothing moves when the color changes */}
				<p className="m-0 min-h-15 text-sm text-tertiary sm:min-h-10" aria-live="polite">
					{solid === color ? texts.readable : texts.darker}
				</p>
			</div>
			<div className="flex flex-col overflow-hidden rounded-2xl border border-secondary sm:flex-row">
				<Screen mode="light" brand={brand} texts={texts} />
				<Screen mode="dark" brand={brand} texts={texts} />
			</div>
		</div>
	);
}
