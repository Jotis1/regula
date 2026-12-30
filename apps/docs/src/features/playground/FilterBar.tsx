// FilterBar in the interactive example (one file per component: design D4). `FilterBar` only reports what is pressed:
// here its button opens a `FilterPanel` in a `Slideout`, and the filters and the conditions are removed, as in an app.
import { ButtonGroup, DatePicker, FilterBar, FilterPanel, Select, Slideout } from "@jotis-me/react";
import { type ComponentProps, useState } from "react";
import { prepared, type Tweak } from "../../lib/playground";

const FIELDS = [
	{ value: "concepto", label: "Concepto" },
	{ value: "categoria", label: "Categoría" },
];
const OPERATORS = [
	{ value: "es", label: "Es" },
	{ value: "contiene", label: "Contiene" },
];

function FilterBarWithPanel({
	activeFilters: givenFilters,
	conditions: givenConditions,
	...props
}: ComponentProps<typeof FilterBar>) {
	const [open, setOpen] = useState(false);
	const [filters, setFilters] = useState(givenFilters);
	const [conditions, setConditions] = useState(givenConditions);
	const [query, setQuery] = useState("");
	return (
		<>
			<FilterBar
				{...props}
				activeFilters={filters}
				searchValue={props.search ? query : undefined}
				// Either of the two shows the search
				onSearchChange={props.search ? setQuery : undefined}
				onRemoveFilter={(i) => setFilters(filters?.filter((_, k) => k !== i))}
				conditions={conditions}
				onConditionsChange={setConditions}
				onClear={() => {
					setFilters([]);
					setConditions([]);
					setQuery("");
				}}
				onOpenFilters={() => setOpen(true)}
				onOpenSearch={() => {}}
			/>
			<Slideout open={open} title="Filtros" onClose={() => setOpen(false)}>
				<FilterPanel fields={FIELDS} operators={OPERATORS} />
			</Slideout>
		</>
	);
}

/** What was removed comes back when another value is chosen. */
export function Component(props: ComponentProps<typeof FilterBar>) {
	return <FilterBarWithPanel key={JSON.stringify([props.activeFilters, props.conditions])} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	segments: {
		kind: "content",
		options: [
			prepared("Todo, gastos e ingresos", [
				{ value: "todo", label: "Todo" },
				{ value: "gastos", label: "Gastos" },
				{ value: "ingresos", label: "Ingresos" },
			]),
		],
	},
	activeFilters: {
		kind: "content",
		options: [
			prepared("Dos filtros", ["Categoría: Hogar", "Más de 50 €"]),
			prepared("Un filtro", ["Categoría: Hogar"]),
		],
	},
	conditions: {
		kind: "content",
		options: [
			prepared("Dos condiciones", [
				{ field: "categoria", operator: "es", value: "Hogar" },
				{ field: "concepto", operator: "contiene", value: "alquiler" },
			]),
		],
	},
	dates: {
		kind: "content",
		options: [
			{
				label: "Un periodo",
				value: <DatePicker range size="sm" />,
				code: '<DatePicker range size="sm" />',
				imports: ["DatePicker"],
			},
		],
	},
	extra: {
		kind: "content",
		options: [
			{
				label: "Atajos de fecha",
				value: (
					<ButtonGroup
						aria-label="Periodo"
						defaultValue="30"
						items={[
							{ value: "7", label: "7 días" },
							{ value: "30", label: "30 días" },
							{ value: "365", label: "1 año" },
						]}
					/>
				),
				code: [
					"<ButtonGroup",
					'\taria-label="Periodo"',
					'\tdefaultValue="30"',
					"\titems={[",
					'\t\t{ value: "7", label: "7 días" },',
					'\t\t{ value: "30", label: "30 días" },',
					'\t\t{ value: "365", label: "1 año" },',
					"\t]}",
					"/>",
				].join("\n"),
				imports: ["ButtonGroup"],
			},
		],
	},
	fields: {
		kind: "content",
		options: [
			{
				label: "Categoría y estado",
				value: [
					{
						label: "Categoría",
						control: (
							<Select
								size="sm"
								aria-label="Categoría"
								defaultValue="Todas"
								options={["Todas", "Hogar", "Ocio"]}
							/>
						),
					},
					{
						label: "Estado",
						control: (
							<Select
								size="sm"
								aria-label="Estado"
								defaultValue="Todos"
								options={["Todos", "Pagado", "Pendiente"]}
							/>
						),
					},
				],
				code: [
					"[",
					"\t{",
					'\t\tlabel: "Categoría",',
					'\t\tcontrol: <Select size="sm" aria-label="Categoría" defaultValue="Todas" options={["Todas", "Hogar", "Ocio"]} />,',
					"\t},",
					"\t{",
					'\t\tlabel: "Estado",',
					'\t\tcontrol: <Select size="sm" aria-label="Estado" defaultValue="Todos" options={["Todos", "Pagado", "Pendiente"]} />,',
					"\t},",
					"]",
				].join("\n"),
				imports: ["Select"],
			},
		],
	},
};
