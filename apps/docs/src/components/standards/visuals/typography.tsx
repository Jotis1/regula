const Figures = ({ values, className }: { values: string[]; className: string }) => (
	<div className={`flex w-32 flex-col gap-2 text-md text-primary ${className}`}>
		<span className="text-xs font-semibold text-quaternary">Importe</span>
		{values.map((value) => (
			<span key={value}>{value} €</span>
		))}
	</div>
);

const Title = ({ className = "" }: { className?: string }) => (
	<p className={`w-72 font-display text-display-xs font-semibold text-primary ${className}`}>
		Todos los gastos de octubre
	</p>
);

export const typography = {
	"families-in-place": () => (
		<div className="flex w-full max-w-90 flex-col gap-2">
			<p className="font-display text-display-xs font-semibold text-primary">Gastos de octubre</p>
			<p className="text-md text-tertiary">Lo apuntas ahora y no lo buscas en marzo.</p>
			<p className="font-mono text-code-sm text-secondary">formatCurrency(1284.5)</p>
		</div>
	),
	"families-swapped": () => (
		<div className="flex w-full max-w-90 flex-col gap-2">
			<p className="font-mono text-display-xs font-semibold text-primary">Gastos de octubre</p>
			<p className="font-display text-md text-tertiary">Lo apuntas ahora y no lo buscas en marzo.</p>
			<p className="text-sm text-secondary">formatCurrency(1284.5)</p>
		</div>
	),
	"display-semibold": () => (
		<p className="font-display text-display-sm font-semibold text-primary">Gastos de octubre</p>
	),
	"display-bold": () => (
		<p className="font-display text-display-sm font-bold text-primary">Gastos de octubre</p>
	),
	"aligned-figures": () => (
		<Figures values={["1.284,50", "91,10", "111,00"]} className="text-right tabular-nums" />
	),
	"loose-figures": () => <Figures values={["1.284,5", "91,10", "111"]} className="text-left" />,
	"balanced-title": () => <Title className="text-balance" />,
	"orphan-title": () => <Title />,
};
