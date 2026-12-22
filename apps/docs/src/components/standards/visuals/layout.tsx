import { Button, Input } from "@jotis-me/react";

const fields = (
	<>
		<Input label="Nombre" placeholder="Ada" />
		<Input label="Correo" placeholder="tu@jotis.me" />
	</>
);

export const layout = {
	"fields-apart": () => <div className="flex w-full max-w-[280px] flex-col gap-4">{fields}</div>,
	"fields-stuck": () => <div className="flex w-full max-w-[280px] flex-col gap-1">{fields}</div>,
	"control-radius": () => (
		<>
			<Button hierarchy="secondary">Cancelar</Button>
			<Button>Guardar</Button>
		</>
	),
	"pill-buttons": () => (
		<>
			<Button hierarchy="secondary" className="rounded-full">
				Cancelar
			</Button>
			<Button className="rounded-full">Guardar</Button>
		</>
	),
};
