export const typography = {
	"families-in-place": () => (
		<div className="flex w-full max-w-[360px] flex-col gap-2">
			<p className="font-display text-display-xs font-semibold text-primary">Gastos de octubre</p>
			<p className="text-md text-tertiary">Lo apuntas ahora y no lo buscas en marzo.</p>
			<p className="font-mono text-code-sm text-secondary">formatCurrency(1284.5)</p>
		</div>
	),
	"families-swapped": () => (
		<div className="flex w-full max-w-[360px] flex-col gap-2">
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
};
