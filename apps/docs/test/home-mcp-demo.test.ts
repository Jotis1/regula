import { expect, it } from "vitest";
import { brief } from "../src/components/home/McpDemo";

it("a change is told in one short sentence, whatever its length", () => {
	expect(brief("Elige qué pestañas salen. Con una sola, va directo.\n\n- `tabs`")).toBe(
		"Elige qué pestañas salen.",
	);
	expect(brief("**Cambio que rompe:** `Breadcrumbs` va sin cuentas. Usa `menu`.")).toBe(
		"Breadcrumbs va sin cuentas.",
	);
	expect(brief("La 0.22.0 pesa menos")).toBe("La 0.22.0 pesa menos");
	const long = brief(`${"palabra, ".repeat(20)}fin.`);
	expect(long.length).toBeLessThanOrEqual(61);
	expect(long).toMatch(/palabra…$/);
});
