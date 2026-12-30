// Test page of pieces put together as the three trial apps did: what only shows in a browser and side by side. See
// e2e/cross-browser/together.spec.ts.
import {
	Button,
	ButtonGroup,
	ChatBox,
	CommandMenu,
	FilterBar,
	MetricCard,
	Modal,
	MultiSelect,
	NumberInput,
	ProgressBar,
	SidebarNav,
	StreamStatus,
	Table,
	TreeView,
} from "@jotis-me/react";
import { type ReactNode, useState } from "react";

const VIEWS = [
	{ value: "all", label: "Todo" },
	{ value: "mine", label: "Mío" },
];
const LONG = "Suscripción anual al programa de facturación de la oficina de Barcelona";
const noop = () => {};

/** A button in the menu of the phone that opens the search over it. */
function MenuWithSearch() {
	const [menu, setMenu] = useState(false);
	const [search, setSearch] = useState(false);
	return (
		<>
			<SidebarNav
				responsive
				brand="Regula"
				items={[{ label: "Proyectos", href: "#projects" }]}
				featured={<Button onClick={() => setSearch(true)}>Buscar tareas</Button>}
				menuOpen={menu}
				onMenuOpenChange={setMenu}
			/>
			<CommandMenu
				open={search}
				onClose={() => setSearch(false)}
				groups={[{ label: "Tareas", items: [{ label: "Pintar", onSelect: () => setMenu(false) }] }]}
			/>
		</>
	);
}

const CASES: Record<string, ReactNode> = {
	number: (
		<div className="flex w-70">
			<div className="flex-1">
				<NumberInput label="Meta" value={2000} min={1} step={50} />
			</div>
		</div>
	),
	menu: <MenuWithSearch />,
	metric: <MetricCard label="Ocio" value="90 €" footer={<ProgressBar value={60} aria-label="Ocio" />} />,
	filters: <FilterBar segments={VIEWS} searchValue="" onSearchChange={noop} onOpenFilters={noop} />,
	column: (
		<div className="flex flex-col gap-3">
			<StreamStatus status="offline" />
			<ButtonGroup aria-label="Vista" items={VIEWS} />
		</div>
	),
	tree: <TreeView aria-label="Páginas" items={[{ id: "a", label: LONG }]} />,
	chat: (
		<ChatBox
			aria-label="Chat"
			width="100%"
			size="sm"
			onSelect={noop}
			messages={[
				{ id: 1, user: "nora", text: "Hola" },
				{ id: 2, user: "la_persona_con_el_nombre_mas_largo_de_todo_el_canal_hoy", text: "Hola" },
			]}
		/>
	),
	table: (
		<Table
			title="Gastos"
			headingLevel={2}
			selection="checkbox"
			columns={[
				{ key: "name", label: "Concepto", primary: true, wrap: true },
				{ key: "kind", label: "Categoría", narrow: "hide" },
				{ key: "when", label: "Fecha", narrow: "below", sortable: true },
				{ key: "amount", label: "Importe", align: "right" },
			]}
			rows={[
				{ id: "a", name: "Alquiler", kind: "Casa", when: "1 dic", amount: "650,00 €" },
				{ id: "b", name: LONG, kind: "Trabajo", when: "3 dic", amount: "1.240,50 €" },
			]}
		/>
	),
};

export function TogetherTest() {
	const [open, setOpen] = useState(false);
	return (
		<main className="flex flex-col gap-6 bg-primary p-4 font-body text-primary">
			<Button onClick={() => setOpen(true)}>Abrir</Button>
			<Modal open={open} title="Filtros" onClose={() => setOpen(false)}>
				<MultiSelect label="Categorías" options={VIEWS} />
			</Modal>
			{Object.entries(CASES).map(([id, node]) => (
				<div key={id} data-case={id}>
					{node}
				</div>
			))}
		</main>
	);
}
