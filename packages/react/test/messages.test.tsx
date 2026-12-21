import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { RegulaMessages, useLabels } from "../src/components/RegulaMessages.js";
import { messagesOf } from "../src/internal/messages.js";
import { plural } from "../src/internal/plural.js";
import { es, type Messages } from "../src/messages/es.js";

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

function Close({ label, labels }: { label?: string; labels?: Partial<Messages> }) {
	const t = useLabels(labels);
	return <button type="button">{label ?? t.close}</button>;
}

it("sin proveedor, en español; con él, sus textos; labels manda sobre él, y la prop suelta sobre todo", () => {
	render(
		<>
			<Close />
			<RegulaMessages messages={{ close: "Close" }}>
				<Close />
				<Close labels={{ close: "Shut" }} />
				<Close label="X" labels={{ close: "Shut" }} />
			</RegulaMessages>
		</>,
	);
	expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Cerrar", "Close", "Shut", "X"]);
});

it("un proveedor dentro de otro conserva lo que no cambia", () => {
	render(
		<RegulaMessages messages={{ close: "Close" }}>
			<RegulaMessages messages={{ next: "Next" }}>
				<Close />
			</RegulaMessages>
		</RegulaMessages>,
	);
	expect(screen.getByRole("button").textContent).toBe("Close");
});

it("en el servidor, messagesOf pone labels sobre es", () => {
	expect(messagesOf({ loading: "Loading…" }).loading).toBe("Loading…");
	expect(messagesOf().loading).toBe("Cargando…");
});
