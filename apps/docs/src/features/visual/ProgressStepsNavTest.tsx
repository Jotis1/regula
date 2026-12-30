// Island of the test page of the navigable ProgressSteps (`/visual/progress-steps-nav/`): the five types in both
// orientations with `onChange` and steps with a description, to pass axe with `label-content-name-mismatch` (WCAG
// 2.5.3).
import { ProgressSteps, type ProgressStepsOrientation, type ProgressStepsVariant } from "@jotis-me/react";
import { useState } from "react";

const STEPS = [
	{ title: "Tus datos", description: "Nombre y correo" },
	{ title: "Tu empresa", description: "Web y ubicación" },
	{ title: "Tu equipo", description: "Empieza a colaborar" },
	{ title: "Tus redes", description: "Publicación automática" },
];
const TYPES: ProgressStepsVariant[] = [
	"icons-centered",
	"icons-text",
	"text-line",
	"minimal",
	"minimal-connected",
];
const ORIENTATIONS: ProgressStepsOrientation[] = ["horizontal", "vertical"];

export function ProgressStepsNavTest() {
	const [current, setCurrent] = useState(1);
	return (
		<div className="flex flex-col gap-10">
			{TYPES.flatMap((type) =>
				ORIENTATIONS.map((orientation) => (
					<ProgressSteps
						key={`${type}-${orientation}`}
						aria-label={`${type} ${orientation}`}
						steps={STEPS}
						current={current}
						variant={type}
						orientation={orientation}
						onChange={setCurrent}
					/>
				)),
			)}
		</div>
	);
}
