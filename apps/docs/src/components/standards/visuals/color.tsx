import { Badge, Button, ChartLegend, Input } from "@jotis-me/react";

const card = "w-full max-w-75 rounded-xl p-4";

function Bars({ colors }: { colors: string[] }) {
	const heights = ["h-20", "h-14", "h-9"];
	return (
		<div className="flex h-20 items-end gap-3">
			{colors.map((color, i) => (
				<span key={color} className={`w-8 rounded-t-md ${color} ${heights[i]}`} />
			))}
		</div>
	);
}

/** A landscape whose sky has the colour of the card. */
const Photo = ({ className = "" }: { className?: string }) => (
	<div className={`${card} bg-primary`}>
		<div
			className={`h-32 rounded-lg bg-[linear-gradient(180deg,var(--bg-primary)_45%,var(--color-utility-green-200)_45%,var(--color-utility-green-500))] ${className}`}
		/>
	</div>
);

export const color = {
	"mostly-gray": () => (
		<>
			<Button hierarchy="secondary">Exportar</Button>
			<Button hierarchy="secondary">Filtrar</Button>
			<Button>Nuevo gasto</Button>
			<Badge color="gray">Borrador</Badge>
			<Badge color="brand">Actual</Badge>
		</>
	),
	"brand-everywhere": () => (
		<>
			<Button>Exportar</Button>
			<Button>Filtrar</Button>
			<Button>Nuevo gasto</Button>
			<Badge color="brand">Borrador</Badge>
			<Badge color="brand">Actual</Badge>
		</>
	),
	"surface-levels": () => (
		<div className="w-full max-w-75 overflow-hidden rounded-xl bg-primary ring-1 ring-secondary ring-inset">
			<p className="bg-secondary px-4 py-2 text-xs font-semibold text-quaternary">Concepto</p>
			<p className="px-4 py-3 text-sm text-primary">Café</p>
			<p className="mx-4 mb-4 rounded-lg bg-primary_alt px-3 py-2 text-sm text-secondary shadow-lg ring-1 ring-secondary">
				Menú abierto
			</p>
		</div>
	),
	"swapped-surfaces": () => (
		<div className="w-full max-w-75 overflow-hidden rounded-xl bg-quaternary">
			<p className="bg-primary px-4 py-2 text-xs font-semibold text-quaternary">Concepto</p>
			<p className="px-4 py-3 text-sm text-primary">Café</p>
			<p className="mx-4 mb-4 rounded-lg bg-quaternary px-3 py-2 text-sm text-secondary">
				Menú abierto
			</p>
		</div>
	),
	"text-hierarchy": () => (
		<div className={`${card} bg-primary ring-1 ring-secondary ring-inset`}>
			<p className="text-sm font-medium text-secondary">Gasto de octubre</p>
			<p className="mt-1 text-xl font-semibold text-primary">1.284,50 €</p>
			<p className="mt-1 text-sm text-tertiary">Un 8 % menos que en septiembre.</p>
		</div>
	),
	"flat-text": () => (
		<div className={`${card} bg-primary ring-1 ring-secondary ring-inset`}>
			<p className="text-sm font-medium text-primary">Gasto de octubre</p>
			<p className="mt-1 text-xl font-semibold text-placeholder">1.284,50 €</p>
			<p className="mt-1 text-sm text-primary">Un 8 % menos que en septiembre.</p>
		</div>
	),
	"border-levels": () => (
		<div className={`${card} bg-primary ring-1 ring-secondary ring-inset`}>
			<Input label="Concepto" placeholder="Café" />
		</div>
	),
	"brand-border-at-rest": () => (
		<div className={`${card} bg-primary ring-2 ring-brand ring-inset`}>
			<Input label="Concepto" placeholder="Café" />
		</div>
	),
	"status-layers": () => (
		<div className="flex w-full max-w-75 items-center gap-3 rounded-xl bg-error-primary p-4">
			<span className="size-2.5 flex-none rounded-full bg-error-solid" />
			<p className="text-sm font-semibold text-error-primary">Recibo vencido</p>
		</div>
	),
	"status-one-layer": () => (
		<div className="w-full max-w-75 rounded-xl bg-error-solid p-4">
			<p className="text-sm font-semibold text-error-primary">Recibo vencido</p>
		</div>
	),
	"series-in-order": () => (
		<div className="flex flex-col items-center gap-4">
			<Bars colors={["bg-utility-brand-600", "bg-utility-pink-500", "bg-utility-sky-500"]} />
			<ChartLegend series={[{ name: "Gastos" }, { name: "Presupuesto" }, { name: "Ahorro" }]} />
		</div>
	),
	"series-at-random": () => <Bars colors={["bg-error-solid", "bg-success-solid", "bg-warning-solid"]} />,
	"outlined-photo": () => <Photo className="outline-1 -outline-offset-1 outline-[var(--alpha-black-10)]" />,
	"borderless-photo": () => <Photo />,
};
