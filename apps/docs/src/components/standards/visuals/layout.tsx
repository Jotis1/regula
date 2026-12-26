import { Button, Input } from "@jotis-me/react";

const fields = (
	<>
		<Input label="Nombre" placeholder="Ada" />
		<Input label="Correo" placeholder="tu@jotis.me" />
	</>
);

const pairs = [
	["Alquiler", "850,00 €"],
	["Luz", "64,20 €"],
] as const;

function Pair({ name, value, gap = "gap-1" }: { name: string; value: string; gap?: string }) {
	return (
		<div className={`flex flex-col ${gap}`}>
			<span className="text-sm text-tertiary">{name}</span>
			<span className="text-md font-semibold text-primary">{value}</span>
		</div>
	);
}

const Pairs = ({ outer, inner }: { outer: string; inner: string }) => (
	<div className={`flex w-full max-w-75 flex-col ${outer}`}>
		{pairs.map(([name, value]) => (
			<Pair key={name} name={name} value={value} gap={inner} />
		))}
	</div>
);

const Nested = ({ radius }: { radius: string }) => (
	<div className={`inline-flex gap-1 border border-primary bg-secondary p-1 ${radius}`}>
		<Button hierarchy="secondary">Cancelar</Button>
		<Button>Guardar</Button>
	</div>
);

export const layout = {
	"fields-apart": () => <div className="flex w-full max-w-70 flex-col gap-4">{fields}</div>,
	"fields-stuck": () => <div className="flex w-full max-w-70 flex-col gap-1">{fields}</div>,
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
	"nested-radius": () => <Nested radius="rounded-xl" />,
	"same-radius": () => <Nested radius="rounded-lg" />,
	"grouped-space": () => <Pairs outer="gap-6" inner="gap-1" />,
	"even-space": () => <Pairs outer="gap-3" inner="gap-3" />,
	"one-divider": () => (
		<div className="flex w-full max-w-75 flex-col gap-6 rounded-xl border border-secondary bg-primary p-6">
			{pairs.map(([name, value]) => (
				<Pair key={name} name={name} value={value} />
			))}
		</div>
	),
	"many-dividers": () => (
		<div className="flex w-full max-w-75 flex-col gap-3 rounded-xl border border-secondary bg-primary p-4">
			{pairs.map(([name, value]) => (
				<div key={name} className="rounded-xl border border-primary bg-secondary p-3">
					<Pair name={name} value={value} />
				</div>
			))}
		</div>
	),
};
