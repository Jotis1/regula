// FilterBar en el ejemplo interactivo (un fichero por componente: design D4). `FilterBar` solo avisa con
// `onOpenFilters`; aquí su botón abre un `FilterPanel` en un `Slideout`, como en una app.
import { FilterBar, FilterPanel, Slideout } from "@jotis-me/react";
import { type ComponentProps, useState } from "react";

const FIELDS = [
	{ value: "concepto", label: "Concepto" },
	{ value: "categoria", label: "Categoría" },
];
const OPERATORS = [
	{ value: "es", label: "Es" },
	{ value: "contiene", label: "Contiene" },
];

function FilterBarWithPanel(props: ComponentProps<typeof FilterBar>) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<FilterBar {...props} onOpenFilters={() => setOpen(true)} />
			<Slideout open={open} title="Filtros" onClose={() => setOpen(false)}>
				<FilterPanel fields={FIELDS} operators={OPERATORS} />
			</Slideout>
		</>
	);
}

export { FilterBarWithPanel as Component };
