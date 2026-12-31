// biome-ignore-all lint/suspicious/noTemplateCurlyInString: the samples are source code
// The examples of the public pages in English (design D2 of site-in-english): every text has its translation, none is
// left over, and the translator only changes what the dictionary says.
import { describe, expect, it } from "vitest";
import { exampleFiles, exampleId, exampleProblems } from "../src/lib/example-check";
import { inEnglish, sourceInEnglish } from "../src/lib/example-texts";

describe("los ejemplos en inglés", () => {
	it.each(exampleFiles().map((file) => [exampleId(file), file]))("%s", (_, file) => {
		expect(exampleProblems(file)).toMatchObject({ missing: [], unused: [], spanish: [] });
	});
});

describe("el traductor de ejemplos", () => {
	const texts = {
		Guardar: "Save",
		'Con "comillas"': 'With "quotes"',
		abierto: "isOpen",
		"Total: ${n} €": "Total: €${n}",
	};

	it("cambia textos, atributos, plantillas y nombres, y deja el resto igual", () => {
		expect(
			sourceInEnglish(
				'import { a } from "Guardar";\nconst abierto = `Total: ${n} €`;\n<B title=\'Con "comillas"\' x="otro">Guardar</B>;',
				texts,
			),
		).toBe(
			'import { a } from "Guardar";\nconst isOpen = `Total: €${n}`;\n<B title={"With \\"quotes\\""} x="otro">Save</B>;',
		);
	});

	it("un pie de ejemplo no se toca: lo trae la ficha en su idioma", () => {
		expect(inEnglish({ caption: "Guardar", specimens: ["Guardar"] }, texts)).toEqual({
			caption: "Guardar",
			specimens: ["Save"],
		});
	});
});
