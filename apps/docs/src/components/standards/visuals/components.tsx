import { Banner, Button, Table } from "@jotis-me/react";

const rows = [
	{ id: "1", name: "Café", date: "29 oct", amount: "2,40\u00a0€" },
	{ id: "2", name: "Metro", date: "28 oct", amount: "12,20\u00a0€" },
];

const maintenance = <Banner slim title="Mantenimiento el sábado de 8:00 a 9:00." />;

export const components = {
	"one-primary": () => (
		<>
			<Button hierarchy="secondary">Cancelar</Button>
			<Button>Guardar</Button>
		</>
	),
	"two-primaries": () => (
		<>
			<Button>Guardar</Button>
			<Button>Exportar</Button>
		</>
	),
	"minimal-table": () => (
		<div className="w-full">
			<Table
				aria-label="Gastos"
				size="sm"
				columns={[
					{ key: "name", label: "Concepto", primary: true },
					{ key: "date", label: "Fecha" },
					{ key: "amount", label: "Importe", align: "right" },
				]}
				rows={rows}
			/>
		</div>
	),
	"decorated-table": () => (
		<div className="w-full text-sm font-semibold text-primary">
			{rows.map((row) => (
				<div key={row.id} className="grid grid-cols-3 odd:bg-utility-sky-50 even:bg-utility-pink-50">
					{[row.name, row.date, row.amount].map((cell) => (
						<span key={cell} className="border-2 border-brand px-3 py-2">
							{cell}
						</span>
					))}
				</div>
			))}
		</div>
	),
	"one-banner": () => <div className="w-full">{maintenance}</div>,
	"two-banners": () => (
		<div className="flex w-full flex-col gap-2">
			{maintenance}
			<Banner slim theme="brand" title="Ya puedes exportar tus gastos." />
		</div>
	),
};
