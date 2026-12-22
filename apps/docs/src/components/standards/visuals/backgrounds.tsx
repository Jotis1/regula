import { BackgroundPattern, Badge } from "@jotis-me/react";

/** The «underline-06» stroke of `@jotis-me/assets/hand-drawn`, inline so its ink follows the text color. */
const Underline = () => (
	<svg viewBox="12 372 326 20" fill="currentColor" aria-hidden="true" className="w-40">
		<path d="M331.44 382.673C268.905 376.883 205.313 380.085 142.62 379.043C101.165 378.345 59.7064 376.665 18.2809 376.103C17.0389 376.088 16.0175 377.078 16.0002 378.323C15.9837 379.568 16.9782 380.588 18.2194 380.603C59.6404 381.165 101.094 382.845 142.545 383.543C205.125 384.585 268.598 381.375 331.02 387.158C332.258 387.27 333.353 386.363 333.473 385.125C333.585 383.888 332.67 382.793 331.44 382.673Z" />
	</svg>
);

const rows = [
	["Café", "2,40 €"],
	["Metro", "12,20 €"],
	["Libro", "18,90 €"],
] as const;

export const backgrounds = {
	"pattern-behind-header": () => (
		<div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-lg bg-primary">
			<div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-center">
				<BackgroundPattern pattern="grid-dot" mask="radial" width={640} height={160} />
			</div>
			<p className="relative font-display text-display-xs font-semibold text-primary">
				Bienvenida a Pecunia
			</p>
		</div>
	),
	"pattern-behind-data": () => (
		<div className="relative h-40 w-full overflow-hidden rounded-lg bg-primary">
			<div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-center">
				<BackgroundPattern pattern="grid-dot" mask="none" width={640} height={160} />
			</div>
			<dl className="relative flex flex-col gap-3 p-5 text-sm">
				{rows.map(([name, amount]) => (
					<div key={name} className="flex justify-between">
						<dt className="text-primary">{name}</dt>
						<dd className="text-tertiary">{amount}</dd>
					</div>
				))}
			</dl>
		</div>
	),
	"one-stroke": () => (
		<div className="flex flex-col items-center gap-1 text-primary">
			<p className="font-display text-display-xs font-semibold">Bienvenida a Pecunia</p>
			<Underline />
		</div>
	),
	"strokes-at-work": () => (
		<dl className="flex w-full max-w-[280px] flex-col gap-2 text-sm text-primary">
			{rows.map(([name, amount]) => (
				<div key={name} className="flex items-center justify-between">
					<dt>
						{name}
						<Underline />
					</dt>
					<dd>
						<Badge color="gray">{amount}</Badge>
					</dd>
				</div>
			))}
		</dl>
	),
};
