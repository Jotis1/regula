// ProgressSteps en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// `onChange` y `children` son funciones y no cruzan de Astro: aquí se eligen como valores preparados («Navegable»,
// «Contenido del paso») y este envoltorio los convierte en un asistente que guarda el paso actual, como haría una app.
import { ProgressSteps, type ProgressStepsProps } from "@jotis-me/react";
import { useState } from "react";
import { prepared, type Tweak } from "../../lib/playground";

function ProgressStepsPlayground({
	onChange,
	children,
	current,
	...rest
}: Omit<ProgressStepsProps, "onChange" | "children"> & { onChange?: unknown; children?: unknown }) {
	const [picked, setPicked] = useState<{ from: number; to: number }>();
	// Mover el control `current` manda sobre lo pulsado
	const shown = picked?.from === current ? picked.to : current;
	const navigable = onChange != null;
	return (
		<ProgressSteps
			{...rest}
			current={navigable ? shown : current}
			onChange={navigable ? (to) => setPicked({ from: current, to }) : undefined}
		>
			{children != null
				? (i) => <p className="m-0 mt-1 text-sm text-tertiary">Contenido del paso {i + 1}</p>
				: undefined}
		</ProgressSteps>
	);
}

export const tweaks: Record<string, Tweak> = {
	steps: {
		kind: "content",
		options: [
			prepared("Alta de una empresa", [
				{ icon: "User01", title: "Cuenta", description: "Tus datos" },
				{ icon: "Folder", title: "Empresa", description: "Dónde trabajas" },
				{ icon: "Users01", title: "Equipo", description: "A quién invitas" },
			]),
			prepared("Solo títulos", [{ title: "Carrito" }, { title: "Envío" }, { title: "Pago" }]),
			prepared("Cinco pasos", [
				{ title: "Datos" },
				{ title: "Plan" },
				{ title: "Pago" },
				{ title: "Equipo" },
				{ title: "Listo" },
			]),
		],
	},
	onChange: {
		kind: "content",
		options: [
			{
				label: "Navegable",
				value: true,
				code: "(index) => console.log(index)",
			},
		],
	},
	children: {
		kind: "content",
		options: [
			{
				label: "Contenido del paso",
				value: true,
				code: "{(index) => <p>Contenido del paso {index + 1}</p>}",
			},
		],
	},
};

export { ProgressStepsPlayground as Component };
