// The search of the MCP over the names and descriptions of the real catalogue: `mcp-fixture.ts` has only three cards.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { parse } from "yaml";
import { rank } from "../src/features/mcp/rank";
import { COMPONENT_KEYWORDS } from "../src/lib/catalog";

const dir = join(import.meta.dirname, "../src/content/components");
const entries = readdirSync(dir)
	.map((file) => file.replace(/\.md$/, ""))
	.sort()
	.map((id) => {
		const { name, description } = parse(
			readFileSync(join(dir, `${id}.md`), "utf8").split(/^---\s*$/m)[1] as string,
		);
		return {
			item: name as string,
			names: [name as string, id],
			keywords: COMPONENT_KEYWORDS[id],
			text: description as string,
		};
	});
const found = (query: string) => rank(entries, query).slice(0, 5);

it("a phrase that nothing holds whole finds what has the most of its words", () => {
	expect(found("elegir una fecha")).toContain("DatePicker");
	expect(found("tabla con filtros")[0]).toBe("FilterBar");
	expect(found("zzzz qqqq")).toEqual([]);
	// Only short words: nothing to go by
	expect(found("una con xyz")).toEqual([]);
});

it("what starts with the query goes first: «botón» is Button", () => {
	expect(found("botón")[0]).toBe("Button");
});

it.each([
	["importe dinero euros", "NumberInput"],
	["deshacer borrar", "ToastProvider"],
	["arrastrar", "TreeView"],
	["presupuesto", "ProgressBar"],
	["adjuntar", "FileUpload"],
	["comentarios actividad", "ActivityFeed"],
	["buscador rapido teclado", "CommandMenu"],
	["filtrar por fechas", "DatePicker"],
	["comparar con el mes anterior", "MetricCard"],
	// The names that other systems use
	["switch", "Toggle"],
	["drawer", "Slideout"],
	["combobox", "Autocomplete"],
	["stepper", "ProgressSteps"],
	["snackbar", "ToastProvider"],
	["loading", "Spinner"],
	["navbar", "HeaderNav"],
	["lightbox", "ImageViewer"],
	["contraseña", "Input"],
	["cargando", "Spinner"],
	["estado vacío", "EmptyState"],
	["acordeón", "Accordion"],
	["carrusel", "Carousel"],
	["iniciar sesión", "SocialButton"],
])("«%s», as an app looked for it, finds %s", (query, name) => {
	expect(found(query)).toContain(name);
});

// What an agent writes before it builds its own piece, in singular and in plural
it.each([
	["cards", ["Card"]],
	["drawers", ["Slideout"]],
	["switches", ["Toggle"]],
	["notifications", ["Notification"]],
	["kpi", ["MetricCard"]],
	["stat card", ["MetricCard"]],
	["search bar", ["FilterBar", "CommandMenu"]],
	["delete confirmation", ["Modal"]],
	["confirm dialog", ["Modal"]],
	["side panel", ["Slideout"]],
	["user menu", ["Dropdown"]],
	["surface", ["Card"]],
	["layout", ["Container"]],
	["login form", ["Input", "SocialButton"]],
	["card", ["Card"]],
	["tarjetas", ["Card"]],
	["button", ["Button"]],
	["botones", ["Button"]],
	["table", ["Table"]],
	["data table", ["Table"]],
	["modal", ["Modal"]],
	["dialog", ["Modal"]],
	["toast", ["ToastProvider", "Notification"]],
	["tabs", ["Tabs"]],
	["dropdown menu", ["Dropdown"]],
	["select", ["Select"]],
	["date picker", ["DatePicker"]],
	["sidebar", ["SidebarNav"]],
	["header", ["HeaderNav"]],
	["avatar", ["Avatar"]],
	["badges", ["Badge"]],
	["chart", ["LineChart"]],
	["file upload", ["FileUpload"]],
	["pagination", ["Pagination"]],
	["empty state", ["EmptyState"]],
	["skeleton", ["Skeleton"]],
	["progress", ["ProgressBar"]],
	["tooltips", ["Tooltip"]],
] as [string, string[]][])("the everyday search «%s» finds %s among the first five", (query, names) => {
	expect(found(query)).toEqual(expect.arrayContaining(names));
});

it("an alias goes before a description, and after a name", () => {
	expect(found("side panel")[0]).toBe("Slideout");
	expect(found("calendario")[0]).toBe("CalendarView");
	expect(found("fecha")[0]).toBe("DatePicker");
	const pool = [
		{ item: "description", names: ["a"], text: "opens a drawer" },
		{ item: "alias", names: ["b"], keywords: "sheet drawer", text: "" },
		{ item: "name", names: ["drawer-list"], text: "" },
	];
	expect(rank(pool, "drawer")).toEqual(["name", "alias", "description"]);
});

it("the singular is only for what is not found as written", () => {
	const pool = [
		{ item: "progress", names: ["progress-bar"], text: "" },
		{ item: "progre", names: ["progre"], text: "" },
	];
	expect(rank(pool, "progress")).toEqual(["progress"]);
	expect(rank([{ item: "imagen", names: ["x"], text: "una imagen" }], "imágenes")).toEqual(["imagen"]);
});

it("what Regula does not have finds nothing: something alike would mislead", () => {
	expect(found("stack")).toEqual([]);
});

it.each([
	["cambios sin guardar", "Modal"],
	["tablero kanban", "Card"],
	["arrastrar", "Card"],
	["agenda con citas", "CalendarView"],
	["crear un evento", "CalendarView"],
	["ordenar y paginar", "Table"],
	["moderar el chat", "ChatBox"],
])("«%s» finds %s, whose card has the code", (query, name) => {
	expect(found(query)).toContain(name);
});
