// Test page of the layers with long content: what only a browser can tell. See e2e/cross-browser/layers.spec.ts and
// e2e/floating-cards.spec.ts.
import { Button, HelpIcon, HoverCard, Input, Modal, Popover, Slideout, Tooltip } from "@jotis-me/react";
import { type ReactNode, useState } from "react";

const LONG = "informe-de-ventas-del-tercer-trimestre-con-anexos-definitivo-v12.pdf-copia";
const LINES = Array.from({ length: 40 }, (_, i) => `Línea ${i + 1}`).map((line) => <p key={line}>{line}</p>);

export function LayersTest() {
	const [open, setOpen] = useState("");
	const close = () => setOpen("");
	const actions = (
		<>
			<Button hierarchy="secondary" onClick={close}>
				Cancelar ahora mismo
			</Button>
			<Button onClick={close}>Guardar todos los cambios</Button>
		</>
	);
	const link = (
		<Button hierarchy="tertiary" onClick={close}>
			Copiar enlace
		</Button>
	);
	const layers: Record<string, ReactNode> = {
		"Modal largo": (
			<Modal title="Largo" onClose={close} actions={actions}>
				{LINES}
				<Input label="Al final" />
			</Modal>
		),
		"Modal con título largo": (
			<Modal title={`Eliminar ${LONG}`} description={LONG} onClose={close} actions={actions} />
		),
		"Modal horizontal": (
			<Modal title="Horizontal" layout="horizontal" onClose={close} actions={actions} />
		),
		"Modal con pie": (
			<Modal title="Con pie" onClose={close} dividers footerStart={link} actions={actions}>
				Hola
			</Modal>
		),
		"Modal con un botón largo": (
			<Modal
				title="Un botón"
				onClose={close}
				actions={<Button onClick={close}>Guardar todos los cambios y avisar al equipo</Button>}
			/>
		),
		"Panel largo": (
			<Slideout title={LONG} onClose={close} footerStart={link} actions={actions}>
				{LINES}
			</Slideout>
		),
		"Hoja inferior": (
			<Slideout side="bottom" title="Hoja" onClose={close} actions={actions}>
				{LINES}
			</Slideout>
		),
	};
	return (
		<main className="flex min-h-[200vh] flex-col items-start gap-4 bg-primary p-4 font-body text-secondary">
			{Object.keys(layers).map((name) => (
				<Button key={name} aria-haspopup="dialog" hierarchy="secondary" onClick={() => setOpen(name)}>
					{name}
				</Button>
			))}
			<Tooltip title={LONG}>
				<Button>Con tooltip</Button>
			</Tooltip>
			<HoverCard content={LINES}>
				<a href="#card">Con tarjeta</a>
			</HoverCard>
			<span className="flex items-center gap-1">
				Presupuesto <HelpIcon title="Qué incluye" text="Todos los gastos del mes." />
			</span>
			<HoverCard content="Lleva los informes y la app del móvil.">
				<a href="#arthur">Arthur Dent</a>
			</HoverCard>
			<Popover title="Compartir el informe" trigger={<Button hierarchy="secondary">Compartir</Button>}>
				<Input label="Correo" type="email" />
			</Popover>
			{layers[open]}
		</main>
	);
}
