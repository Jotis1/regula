const line = "mt-2 flex justify-between gap-4 border-t border-secondary pt-2";

export const print = {
	"ink-on-white": () => (
		<div className="light-mode w-full bg-primary p-4 text-xs text-primary">
			<p className="font-display text-lg font-semibold">Recibo de marzo</p>
			<p className={line}>
				<span>Cuota de socio</span>
				<span>42,50 €</span>
			</p>
		</div>
	),
	"color-card": () => (
		<div className="w-full rounded-xl bg-brand-solid p-4 text-xs text-white shadow-lg">
			<p className="font-display text-lg font-semibold">Recibo de marzo</p>
			<p className="mt-2 flex justify-between">
				<span>Cuota de socio</span>
				<span>42,50 €</span>
			</p>
		</div>
	),
	"readable-on-paper": () => (
		<div className="light-mode w-full bg-primary p-4 text-xs text-primary">
			<p className="flex justify-between gap-4">
				<span>Cuota de marzo</span>
				<span>Pagada</span>
			</p>
			<p className={line}>
				<span>Tus recibos</span>
				<span>pecunia.jotis.me/recibos</span>
			</p>
		</div>
	),
	"lost-on-paper": () => (
		<div className="light-mode w-full bg-primary p-4 text-xs text-primary">
			<p className="flex items-center justify-between gap-4">
				<span>Cuota de marzo</span>
				<span className="size-2.5 rounded-full bg-fg-success-primary" />
			</p>
			<p className={line}>
				<span>Tus recibos</span>
				<span className="text-brand-secondary underline">Pulsa aquí</span>
			</p>
		</div>
	),
};
