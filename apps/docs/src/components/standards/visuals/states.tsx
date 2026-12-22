import { Button } from "@jotis-me/react";

/** A page with a dialog on top; `backdrop` is what goes between them. */
function Dialog({ backdrop }: { backdrop: string }) {
	return (
		<div className="relative h-44 w-full max-w-[320px] overflow-hidden rounded-lg bg-primary ring-1 ring-secondary">
			<p className="p-4 text-sm text-tertiary">
				Café, 2,40 €. Metro, 12,20 €. Libro, 18,90 €. Cena, 32,00 €. Pan, 1,60 €. Cine, 9,50 €. Taxi,
				14,00 €.
			</p>
			<div className={`absolute inset-0 ${backdrop}`} />
			<div className="absolute inset-x-6 top-12 rounded-2xl bg-primary_alt p-4 shadow-xl">
				<p className="text-sm font-semibold text-primary">¿Eliminar el gasto?</p>
				<p className="mt-1 text-sm text-tertiary">No se puede deshacer.</p>
			</div>
		</div>
	);
}

export const states = {
	"button-shadow": () => (
		<>
			<Button hierarchy="secondary">Exportar</Button>
			<Button>Guardar</Button>
		</>
	),
	"floating-buttons": () => (
		<>
			<Button hierarchy="secondary" className="shadow-xl">
				Exportar
			</Button>
			<Button className="shadow-xl">Guardar</Button>
		</>
	),
	"half-opacity": () => (
		<>
			<Button>Guardar</Button>
			<Button disabled>Guardar</Button>
		</>
	),
	"disabled-recolored": () => (
		<>
			<Button>Guardar</Button>
			<Button className="bg-quaternary text-secondary">Guardar</Button>
		</>
	),
	"modal-backdrop": () => <Dialog backdrop="bg-overlay/70 backdrop-blur-lg" />,
	"no-backdrop": () => <Dialog backdrop="" />,
};
