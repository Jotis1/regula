// The brand to try on the home: a color goes in and a screen in both themes comes out. Only the sample changes.
import { Badge, BarChart, Button, Popover, ProgressBar, Toggle, ToggleButton } from "@jotis-me/react";
import { lazy, type ReactNode, Suspense, useState } from "react";
import type { Brand, Mode } from "../../lib/brand-style";
import { contrast, MIN, ratio } from "../../lib/contrast";

const ColorPicker = lazy(() => import("./HeavyFields").then((m) => ({ default: m.ColorPicker })));

const COLORS = [
	{ hex: "#4e3bf0", name: "Índigo" },
	{ hex: "#0057b8", name: "Azul" },
	{ hex: "#d6336c", name: "Rosa" },
	{ hex: "#ffd500", name: "Amarillo" },
	{ hex: "#0f766e", name: "Verde" },
];
function Screen({ mode, brand }: { mode: Mode; brand: Brand }) {
	return (
		<div
			className={`${mode}-mode flex min-w-0 flex-1 flex-col gap-5 bg-primary p-5 text-primary sm:p-6`}
			style={brand[mode]}
			data-sample={mode}
		>
			<div className="flex items-center justify-between gap-3">
				<span className="text-sm font-medium text-tertiary">Gasto de octubre</span>
				<Badge color="brand">En curso</Badge>
			</div>
			<p className="m-0 font-display text-display-sm font-semibold">1.284,50 €</p>
			<ProgressBar value={62} aria-label="Presupuesto usado" />
			<BarChart
				aria-label="Gasto por mes"
				height={150}
				categories={["Jun", "Jul", "Ago", "Sep", "Oct"]}
				series={[{ name: "Gasto", data: [980, 1420, 1610, 1190, 1284] }]}
			/>
			<Toggle label="Avisar al llegar al 80 %" defaultChecked />
			<div className="flex flex-wrap gap-3">
				<Button size="sm">Añadir gasto</Button>
				<Button size="sm" hierarchy="secondary">
					Exportar
				</Button>
			</div>
		</div>
	);
}

interface BrandDemoProps {
	/** The brand at the start, worked out by the page. */
	start: Brand;
	/** The title of the section, which the page writes. */
	children?: ReactNode;
}

export function BrandDemo({ start, children }: BrandDemoProps) {
	const [brand, setBrand] = useState(start);
	const { color, solid } = brand;
	// Working out a scale needs every token of the package: it is downloaded with the first color that is picked
	const pick = async (hex: string) => {
		const { brandOf } = await import("../../lib/brand-style");
		setBrand(brandOf(hex));
	};
	const pairs = [
		{ name: "Tu color", hex: color },
		{ name: "El de los botones", hex: solid },
	];
	return (
		<div
			className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12"
			data-brand
		>
			<div className="flex flex-col gap-6">
				{children}
				<div className="flex flex-wrap items-center gap-3">
					{COLORS.map(({ hex, name }) => (
						<ToggleButton
							key={hex}
							size="sm"
							label={name}
							title={name}
							iconOnly={<span className="size-5 rounded-full" style={{ background: hex }} />}
							selected={hex === color}
							onChange={() => pick(hex)}
						/>
					))}
					<Popover
						aria-label="Otro color"
						width={320}
						trigger={
							<Button hierarchy="secondary" size="sm">
								Otro color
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
									Guardar
								</dd>
								<dd className="m-0 flex flex-wrap items-center justify-between gap-2 text-sm text-secondary">
									<code className="font-mono text-code-xs">{hex}</code>
									<Badge color={value >= MIN.text ? "success" : "error"}>
										{ratio(value)}
									</Badge>
								</dd>
							</div>
						);
					})}
				</dl>
				{/* Room for the longest of the two texts, so nothing moves when the color changes */}
				<p className="m-0 min-h-15 text-sm text-tertiary sm:min-h-10" aria-live="polite">
					{solid === color
						? "El texto blanco se lee sobre tu color: los botones lo usan tal cual."
						: "El texto blanco no se lee sobre tu color: los botones usan uno más oscuro."}
				</p>
			</div>
			<div className="flex flex-col overflow-hidden rounded-2xl border border-secondary sm:flex-row">
				<Screen mode="light" brand={brand} />
				<Screen mode="dark" brand={brand} />
			</div>
		</div>
	);
}
