import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { CalendarView } from "../src/components/CalendarView.js";
import { ColorPicker } from "../src/components/ColorPicker.js";
import { Modal } from "../src/components/Modal.js";
import { MultiSelect } from "../src/components/MultiSelect.js";
import { Pagination } from "../src/components/Pagination.js";
import { RegulaMessages } from "../src/components/RegulaMessages.js";
import { Spinner } from "../src/components/Spinner.js";
import { plural } from "../src/internal/plural.js";
import { es } from "../src/messages/es.js";

it("plural elige la forma del idioma y formatea el número", () => {
	const votes = { one: "# voto", other: "# votos", many: "# de votos" };
	expect([0, 1, 3, 1284, 1_000_000].map((n) => plural("es-ES", n, votes))).toEqual([
		"0 votos",
		"1 voto",
		"3 votos",
		"1.284 votos",
		"1.000.000 de votos",
	]);
	expect(plural("en", 1, { one: "# vote", other: "# votes" })).toBe("1 vote");
});

it.each([
	["notifications", "1 notificación", "3 notificaciones"],
	["pollVotes", "1 voto", "3 votos"],
	["pollPoints", "1 punto", "3 puntos"],
	["pollPeople", "1 persona", "3 personas"],
	["charactersLeft", "1 carácter restante", "3 caracteres restantes"],
	["selectedCount", "1 elegido", "3 elegidos"],
	["showMore", "1 más…", "3 más…"],
] as const)("es.%s en 1 y en 3", (key, one, three) => {
	const message = es[key] as (n: number) => string;
	expect([message(1), message(3)]).toEqual([one, three]);
});

it("los recuentos que llegan ya formateados siguen valiendo", () => {
	expect(es.pollVotes("1.284")).toBe("1.284 votos");
});

const names = () => screen.getAllByRole("button").map((b) => b.getAttribute("aria-label") ?? b.textContent);

it("un Modal bajo el proveedor nombra su X con el texto del proveedor; sin él, en español", () => {
	const { rerender } = render(<Modal title="Borrar" onClose={() => {}} contained />);
	expect(names()).toEqual(["Cerrar"]);
	rerender(
		<RegulaMessages messages={{ close: "Close" }}>
			<Modal title="Borrar" onClose={() => {}} contained />
		</RegulaMessages>,
	);
	expect(names()).toEqual(["Close"]);
	rerender(
		<RegulaMessages messages={{ close: "Close" }}>
			<Modal title="Borrar" onClose={() => {}} labels={{ close: "Descartar" }} contained />
		</RegulaMessages>,
	);
	expect(names()).toEqual(["Descartar"]);
});

it("labels manda sobre el proveedor, y lo que no trae sigue siendo del proveedor", () => {
	render(
		<RegulaMessages messages={{ previous: "Previous", next: "Next" }}>
			<Pagination variant="page-default" total={3} labels={{ previous: "Atrás" }} />
		</RegulaMessages>,
	);
	expect(names()).toContain("Atrás");
	expect(names()).toContain("Next");
	expect(names()).not.toContain("Previous");
});

it("labels manda también en un campo, y el resto sigue siendo del proveedor", () => {
	render(
		<RegulaMessages messages={{ selectedCount: (n) => `${n} chosen`, search: "Search" }}>
			<MultiSelect
				label="Color"
				options={["Rojo"]}
				defaultValue={["Rojo"]}
				labels={{ search: "Busca" }}
				defaultOpen
			/>
		</RegulaMessages>,
	);
	expect(screen.getByText("1 chosen")).toBeTruthy();
	expect(screen.getByLabelText("Busca")).toBeTruthy();
});

it("en un grupo basta con las claves que cambian, y un proveedor dentro de otro conserva el resto", () => {
	render(
		<RegulaMessages messages={{ colorPicker: { solid: "Solid" } }}>
			<RegulaMessages messages={{ colorPicker: { gradient: "Gradient" } }}>
				<ColorPicker type="solid" />
			</RegulaMessages>
		</RegulaMessages>,
	);
	expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Solid", "Gradient", "Imagen"]);
});

it("locale cambia también las fechas del calendario", () => {
	render(
		<RegulaMessages messages={{ locale: "en-GB", today: "Today" }}>
			<CalendarView events={[]} today={new Date(2026, 9, 5)} />
		</RegulaMessages>,
	);
	expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("October 2026");
	expect(screen.getByRole("button", { name: "Today" })).toBeTruthy();
});

it("un componente que también se pinta en el servidor sigue al proveedor, y labels manda", () => {
	render(
		<RegulaMessages messages={{ loading: "Loading…" }}>
			<Spinner label={false} />
			<Spinner label={false} labels={{ loading: "One moment…" }} />
		</RegulaMessages>,
	);
	expect(screen.getAllByRole("status").map((s) => s.textContent)).toEqual(["Loading…", "One moment…"]);
});
