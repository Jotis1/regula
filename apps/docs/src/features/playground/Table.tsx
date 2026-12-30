// Table en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4). Las
// acciones, el pie y lo que se ve sin filas son nodos, que se eligen entre opciones preparadas.
import { Button, EmptyState, Input, Pagination } from "@jotis-me/react";
import { DotsVertical, SearchLg } from "@untitledui/icons";
import { prepared, type Tweak } from "../../lib/playground";

export { Table as Component } from "@jotis-me/react";

const ROWS = [
	{
		id: "1",
		concepto: "Alquiler",
		persona: { name: "Arthur Dent", avatar: { initials: "AD" } },
		estado: { label: "Pagado", color: "success" },
		fecha: "01 oct",
		importe: "650,00 €",
	},
	{
		id: "2",
		concepto: "Electricidad",
		persona: { name: "Ford Prefect", avatar: { initials: "FP" } },
		estado: { label: "Pagado", color: "success" },
		fecha: "05 oct",
		importe: "48,20 €",
	},
	{
		id: "3",
		concepto: "Seguro del coche",
		persona: { name: "Arthur Dent", avatar: { initials: "AD" } },
		estado: { label: "Pendiente", color: "warning" },
		fecha: "15 oct",
		importe: "210,00 €",
	},
	{
		id: "4",
		concepto: "Gimnasio",
		persona: { name: "Trillian Astra", avatar: { initials: "TA" } },
		estado: { label: "Devuelto", color: "error" },
		fecha: "20 oct",
		importe: "35,00 €",
	},
];

const COLUMNS = [
	{ key: "concepto", label: "Concepto", primary: true },
	{ key: "persona", label: "Quién", type: "avatar" },
	{ key: "estado", label: "Estado", type: "badge" },
	{ key: "fecha", label: "Fecha" },
	{ key: "importe", label: "Importe", align: "right" },
];

export const tweaks: Record<string, Tweak> = {
	columns: {
		kind: "content",
		options: [
			prepared("Con persona y estado", COLUMNS),
			prepared("Con orden", [
				{ key: "concepto", label: "Concepto", primary: true, sortable: true },
				{ key: "fecha", label: "Fecha", sortable: true },
				{ key: "importe", label: "Importe", align: "right", sortable: true },
			]),
			{
				label: "Con ayuda y un botón",
				value: [
					{ key: "concepto", label: "Concepto", primary: true },
					{ key: "estado", label: "Estado", type: "badge", help: "Lo que dice el banco" },
					{ key: "importe", label: "Importe", align: "right" },
					{
						key: "opciones",
						label: "Opciones",
						align: "right",
						render: () => (
							<Button
								hierarchy="tertiary"
								size="sm"
								iconOnly={DotsVertical}
								label="Más opciones"
							/>
						),
					},
				],
				code: [
					"[",
					'\t{ key: "concepto", label: "Concepto", primary: true },',
					'\t{ key: "estado", label: "Estado", type: "badge", help: "Lo que dice el banco" },',
					'\t{ key: "importe", label: "Importe", align: "right" },',
					"\t{",
					'\t\tkey: "opciones",',
					'\t\tlabel: "Opciones",',
					'\t\talign: "right",',
					'\t\trender: () => <Button hierarchy="tertiary" size="sm" iconOnly={DotsVertical} label="Más opciones" />,',
					"\t},",
					"]",
				].join("\n"),
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["DotsVertical"] },
			},
		],
	},
	rows: {
		kind: "content",
		options: [prepared("Cuatro movimientos", ROWS), prepared("Sin movimientos", [])],
	},
	empty: {
		kind: "content",
		options: [
			{
				label: "Con explicación",
				value: (
					<EmptyState
						title="Aún no hay movimientos"
						description="Añade el primero o importa un extracto."
						actions={<Button size="sm">Añadir gasto</Button>}
					/>
				),
				code: [
					"<EmptyState",
					'\ttitle="Aún no hay movimientos"',
					'\tdescription="Añade el primero o importa un extracto."',
					'\tactions={<Button size="sm">Añadir gasto</Button>}',
					"/>",
				].join("\n"),
				imports: ["Button", "EmptyState"],
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Exportar y nuevo gasto",
				value: (
					<>
						<Button hierarchy="secondary" size="sm">
							Exportar
						</Button>
						<Button size="sm">Nuevo gasto</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary" size="sm">Exportar</Button>',
					'\t<Button size="sm">Nuevo gasto</Button>',
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Buscador",
				value: <Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} size="sm" />,
				code: '<Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} size="sm" />',
				imports: { "@jotis-me/react": ["Input"], "@untitledui/icons": ["SearchLg"] },
			},
		],
	},
	footer: {
		kind: "content",
		options: [
			{
				label: "Páginas",
				value: <Pagination variant="card-default" total={24} />,
				code: '<Pagination variant="card-default" total={24} />',
				imports: ["Pagination"],
			},
		],
	},
};
