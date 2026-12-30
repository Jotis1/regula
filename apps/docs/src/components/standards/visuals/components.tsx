import {
	Banner,
	Button,
	EmptyState,
	Input,
	ProgressBar,
	RadioGroup,
	Spinner,
	Table,
	Toggle,
} from "@jotis-me/react";
import { Copy01 } from "@untitledui/icons";

const rows = [
	{ id: "1", name: "Café", date: "29 oct", amount: "2,40\u00a0€" },
	{ id: "2", name: "Metro", date: "28 oct", amount: "12,20\u00a0€" },
];

const maintenance = <Banner slim title="Mantenimiento el sábado de 8:00 a 9:00." />;

const searchRow = (size: "sm" | "lg") => (
	<div className="flex w-full max-w-80 items-center gap-3">
		<div className="min-w-0 flex-1">
			<Input size="sm" aria-label="Buscar gasto" placeholder="Buscar gasto" />
		</div>
		<Button size={size}>Buscar</Button>
	</div>
);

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
	"quiet-delete": () => (
		<>
			<Button hierarchy="secondary">Eliminar</Button>
			<Button>Guardar</Button>
		</>
	),
	"loud-delete": () => (
		<>
			<Button hierarchy="secondary" destructive>
				Eliminar
			</Button>
			<Button>Guardar</Button>
		</>
	),
	"empty-with-way-out": () => (
		<EmptyState
			size="sm"
			title="Sin resultados para «cafetería»"
			actions={<Button hierarchy="secondary">Limpiar búsqueda</Button>}
		/>
	),
	"empty-dead-end": () => <EmptyState size="sm" title="Sin datos" />,
	"measured-loading": () => (
		<div className="w-full max-w-70">
			<ProgressBar value={60} valuePosition="right" aria-label="Importando gastos" />
		</div>
	),
	"endless-spinner": () => <Spinner label="Importando 4.000 gastos" />,
	"instant-toggle": () => <Toggle label="Avisos por correo" defaultChecked />,
	"radios-on-off": () => (
		<RadioGroup
			aria-label="Avisos por correo"
			defaultValue="on"
			options={[
				{ value: "on", label: "Activar avisos por correo" },
				{ value: "off", label: "Desactivar avisos por correo" },
			]}
		/>
	),
	"same-height-row": () => searchRow("sm"),
	"mixed-height-row": () => searchRow("lg"),
	// Drawn: the real question comes out on leaving the field
	"field-asks": () => (
		<div className="flex w-full max-w-70 flex-col gap-1.5">
			<Input label="Correo" defaultValue="arthur@gmai.com" readOnly />
			<p className="text-sm font-semibold text-brand-secondary">¿Querías decir arthur@gmail.com?</p>
		</div>
	),
	"field-scolds": () => (
		<div className="w-full max-w-70">
			<Input label="Correo" defaultValue="arthur@gmai.com" readOnly error="Correo no válido." />
		</div>
	),
	"secret-field": () => (
		<div className="w-full max-w-70">
			<Input
				label="Token"
				type="password"
				defaultValue="ejemplo-de-token"
				readOnly
				revealable={false}
				trailingButton={{ label: "Copiar", icon: Copy01 }}
			/>
		</div>
	),
	"secret-typed-dots": () => (
		<div className="w-full max-w-70">
			<Input label="Token" defaultValue="••••••••••••7f3a" disabled />
		</div>
	),
};
