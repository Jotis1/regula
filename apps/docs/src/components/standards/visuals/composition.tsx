// Each pair has a case of its own, from a different trade, so that the rules do not read as made for one kind of app. Inside a
// pair the case and its data are the same: only what the rule says changes.
import {
	Avatar,
	Badge,
	BrowserFrame,
	Button,
	DataList,
	FeaturedIcon,
	Input,
	RadioGroup,
	Textarea,
} from "@jotis-me/react";
import {
	BookClosed,
	Bookmark,
	Image01,
	Lock01,
	SearchMd,
	ShoppingBag01,
	Stars02,
	Zap,
} from "@untitledui/icons";
import type { ReactNode } from "react";

/** The surface of a drawing. Both of a pair get the same height. */
const Screen = ({
	width = "w-full",
	className = "",
	children,
}: {
	width?: string;
	className?: string;
	children: ReactNode;
}) => (
	<div
		className={`flex max-w-75 flex-col rounded-xl bg-primary p-5 shadow-xs ring-1 ring-secondary ring-inset ${width} ${className}`}
	>
		{children}
	</div>
);

// ── A medical appointment ──────────────────────────────────────────────────────────────────────────────────────────

const visit = [
	{ label: "Médica", value: "Trillian Astra" },
	{ label: "Consulta", value: "12" },
];

// ── A book from the library ────────────────────────────────────────────────────────────────────────────────────────

const steps = [
	{ icon: SearchMd, title: "Buscas un libro", detail: "Desde casa" },
	{ icon: Bookmark, title: "Lo reservas", detail: "Se guarda 3 días" },
	{ icon: BookClosed, title: "Lo recoges", detail: "En tu biblioteca" },
];
const Step = ({
	step: { icon: Icon, title, detail },
	className,
	children,
}: {
	step: (typeof steps)[number];
	className: string;
	children?: ReactNode;
}) => (
	<div className={`relative flex ${className}`}>
		{children}
		<span className="relative flex size-9 flex-none items-center justify-center rounded-full bg-brand-primary_alt text-fg-brand-primary ring-1 ring-brand_alt ring-inset">
			<Icon className="size-4.5" />
		</span>
		<div className="flex min-w-0 flex-col">
			<span className="text-sm font-semibold text-primary">{title}</span>
			<span className="text-sm text-tertiary">{detail}</span>
		</div>
	</div>
);

// ── The route of a delivery van ────────────────────────────────────────────────────────────────────────────────────

/** The warehouse and five stops. The two routes go through all of them and back: 54 km and 35 km at the same scale. */
const STOPS = [
	[12, 76],
	[22, 30],
	[52, 12],
	[86, 26],
	[80, 66],
	[46, 58],
] as const;
const TANGLED = [0, 2, 4, 1, 3, 5];
const SORTED = [0, 1, 2, 3, 4, 5];

/** `className` gives its width and its color. */
const Route = ({ order, stroke, className }: { order: number[]; stroke: number; className: string }) => (
	<svg
		viewBox="0 0 100 90"
		className={`flex-none ${className}`}
		stroke="currentColor"
		strokeWidth={stroke}
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<polygon
			points={order.map((i) => STOPS[i]?.join()).join(" ")}
			fill="none"
			vectorEffect="non-scaling-stroke"
		/>
		{STOPS.map(([x, y], i) => (
			<circle
				key={x}
				cx={x}
				cy={y}
				r={i ? 4 : 6}
				fill={i ? "var(--bg-primary)" : "currentColor"}
				vectorEffect="non-scaling-stroke"
			/>
		))}
	</svg>
);

// ── The rest of the cases ──────────────────────────────────────────────────────────────────────────────────────────

const songs = [
	{ name: "Marea alta", who: "Trillian", time: "3:42" },
	{ name: "Casi en casa", who: "Ford", time: "4:05" },
	{ name: "Última parada", who: "Arthur", time: "2:58" },
];

const dishes = [
	["Ramen", "14 €"],
	["Gyozas", "8 €"],
	["Té frío", "3 €"],
] as const;

/** A question and its answers: only the way of saying them changes. */
const Meeting = ({ options, className }: { options: ReactNode[]; className?: string }) => (
	<Screen className="h-64 gap-4">
		<p className="text-md font-semibold text-balance text-primary">¿Cuándo se reúne el equipo?</p>
		<RadioGroup
			aria-label="Día de la reunión"
			defaultValue="2"
			className={className}
			options={options.map((label, i) => ({ value: String(i), label }))}
		/>
	</Screen>
);

/** The trip, from left to right: an hour and fifty minutes. */
const Trip = ({ size }: { size: string }) => (
	<div className="flex w-full items-center gap-3">
		<span className={`font-display font-semibold text-primary ${size}`}>9:05</span>
		<span className="flex flex-1 items-center text-fg-brand-primary">
			<span className="size-2 rounded-full border-2 border-current" />
			<span className="flex-1 border-t-2 border-current" />
			<span className="size-2 rounded-full bg-current" />
		</span>
		<span className={`font-display font-semibold text-primary ${size}`}>10:55</span>
	</div>
);

const seat = [
	{ label: "Coche", value: "4" },
	{ label: "Asiento", value: "12A" },
];

/** Three flatmates who settle a month with two payments. */
const PEOPLE = [
	{ initials: "AD", place: "left-1/2 top-[16%]" },
	{ initials: "FP", place: "left-[14%] top-[84%]" },
	{ initials: "TA", place: "left-[86%] top-[84%]" },
];
const Payments = () => (
	<div className="relative aspect-10/9 w-28 flex-none text-fg-brand-primary">
		<svg viewBox="0 0 100 90" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
			<path
				d="M24 58.7L40 31.3M34.1 33.6L40 31.3L41 37.6M76 58.7L60 31.3M59 37.6L60 31.3L65.9 33.6"
				stroke="currentColor"
				strokeWidth={2.5}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
		{PEOPLE.map(({ initials, place }) => (
			<span key={initials} className={`absolute flex -translate-1/2 ${place}`}>
				<Avatar initials={initials} size="sm" />
			</span>
		))}
	</div>
);

const front = "flex h-72 flex-col items-center justify-between p-5";

/** The same form before and after a mistake, side by side. The dashed line shows where the button was. */
const Moment = ({
	when,
	seats,
	notice,
	line,
}: {
	when: string;
	seats: string;
	notice?: ReactNode;
	line?: boolean;
}) => (
	<div className="flex min-w-0 flex-1 flex-col gap-3">
		<span className="text-xs font-semibold text-quaternary">{when}</span>
		<Input aria-label="Plazas" defaultValue={seats} readOnly />
		{notice}
		<div className="relative">
			{line && <span className="absolute top-1/2 -left-5 w-75 border-t border-dashed border-brand" />}
			<Button className="relative w-full">Reservar</Button>
		</div>
	</div>
);
const notice = "relative rounded-md px-2 py-2 text-center text-xs font-medium";
const full = <p className={`${notice} bg-error-primary text-error-primary`}>Solo hay 3</p>;
const Course = ({ children }: { children: ReactNode }) => (
	<Screen className="h-60 justify-between overflow-hidden">
		<p className="text-sm font-semibold text-primary">Plazas para cerámica</p>
		<div className="flex gap-4">{children}</div>
	</Screen>
);

// ── The arrivals of a hotel ────────────────────────────────────────────────────────────────────────────────────────

const arrivals = [
	["101", "Arthur Dent", "12:00"],
	["104", "Ford Prefect", "13:30"],
	["203", "Trillian Astra", "14:00"],
	["207", "Marvin Android", "15:15"],
	["305", "Fenchurch Lane", "18:45"],
] as const;
/** The same list in the same height: only the air changes, and with it how many fit. */
const Arrivals = ({ className, row }: { className: string; row: string }) => (
	<Screen className={`h-72 overflow-hidden ${className}`}>
		<p className="text-md font-semibold text-primary">Llegan hoy 5</p>
		<div className="flex flex-col divide-y divide-secondary">
			{arrivals.map(([room, guest, time]) => (
				<div key={room} className={`flex text-sm ${row}`}>
					<span className="w-9 font-semibold text-primary tabular-nums">{room}</span>
					<span className="flex-1 text-secondary">{guest}</span>
					<span className="text-tertiary tabular-nums">{time}</span>
				</div>
			))}
		</div>
	</Screen>
);

// ── Flats for rent ─────────────────────────────────────────────────────────────────────────────────────────────────

/** A list of flats at one moment. */
const Flats = ({
	when,
	filter,
	flats,
	page,
}: {
	when: string;
	filter?: string;
	flats: readonly (readonly [string, string])[];
	page: string;
}) => (
	<div className="flex min-w-0 flex-1 flex-col gap-4">
		<span className="text-xs font-semibold text-quaternary">{when}</span>
		<span className="flex h-6 items-center">
			{filter ? (
				<Badge color="brand">{filter}</Badge>
			) : (
				<span className="text-xs text-tertiary">Sin filtros</span>
			)}
		</span>
		{flats.map(([street, price]) => (
			<span key={street} className="flex flex-col text-sm">
				<span className="font-semibold text-primary">{street}</span>
				<span className="text-tertiary">{price}</span>
			</span>
		))}
		<span className="text-xs font-medium text-secondary">{page}</span>
	</div>
);
const Rent = ({ children }: { children: ReactNode }) => (
	<Screen className="h-76 justify-between">
		<p className="text-md font-semibold text-primary">Pisos en alquiler</p>
		<div className="flex gap-4">{children}</div>
	</Screen>
);
const terrace = {
	filter: "Terraza",
	flats: [
		["Calle Luna", "780 €"],
		["Calle Mayor", "910 €"],
	],
	page: "Página 3 de 5",
} as const;

// ── The application for a grant ────────────────────────────────────────────────────────────────────────────────────

const Grant = ({ text, error, action }: { text: string; error: string; action: string }) => (
	<Screen className="h-80 justify-between">
		<Textarea
			label="Por qué pides la beca"
			value={text}
			placeholder="Escribe aquí tu respuesta"
			rows={4}
			readOnly
		/>
		<p className="rounded-md bg-error-primary px-3 py-2 text-sm font-medium text-error-primary">
			{error}
		</p>
		<Button>{action}</Button>
	</Screen>
);

// ── The albums of a phone ──────────────────────────────────────────────────────────────────────────────────────────

const albums = [
	["Boda de Trillian", "212 fotos"],
	["Cumpleaños de Ford", "48 fotos"],
] as const;
/** Just after deleting the album of a trip. */
const Albums = ({ children }: { children: ReactNode }) => (
	<Screen className="h-64 justify-between">
		<div className="flex flex-col gap-4">
			<p className="text-md font-semibold text-primary">Álbumes</p>
			{albums.map(([name, count]) => (
				<div key={name} className="flex items-center gap-3">
					<FeaturedIcon variant="modern" color="gray" icon={Image01} />
					<span className="flex flex-col text-sm">
						<span className="font-semibold text-primary">{name}</span>
						<span className="text-tertiary">{count}</span>
					</span>
				</div>
			))}
		</div>
		<div className="flex h-11 items-center justify-between rounded-lg bg-primary_alt px-3 text-sm shadow-lg ring-1 ring-secondary ring-inset">
			{children}
		</div>
	</Screen>
);

// ── A bakery ───────────────────────────────────────────────────────────────────────────────────────────────────────

const WEEK = ["L", "M", "X", "J", "V", "S", "D"];
const bakery = [
	["Reposo de un día", "La masa descansa veinte horas antes de ir al horno."],
	["Cuándo abrimos", "De martes a sábado. Lunes y domingo, cerrado."],
	["Pan de centeno", "Una hogaza de un kilo cuesta 4,20 €."],
];

export const composition = {
	"one-lead": () => (
		<Screen className="h-72 justify-between">
			<div className="flex flex-col gap-1">
				<span className="text-sm font-medium text-secondary">Tu cita del jueves</span>
				<span className="font-display text-display-md font-semibold text-primary">10:30</span>
			</div>
			<DataList align="end" items={visit} />
			<Button className="w-full">Cómo llegar</Button>
		</Screen>
	),
	"no-lead": () => (
		<Screen className="h-72 justify-between">
			{[...visit, { label: "Tu cita del jueves", value: "10:30" }].map(({ label, value }) => (
				<div key={label} className="flex flex-col">
					<span className="text-sm font-medium text-secondary">{label}</span>
					<span className="font-display text-xl font-semibold text-primary">{value}</span>
				</div>
			))}
			<Button className="w-full">Cómo llegar</Button>
		</Screen>
	),
	"one-path": () => (
		<Screen className="h-72 justify-center gap-11">
			{steps.map((step, i) => (
				<Step key={step.title} step={step} className="gap-3">
					{i > 0 && <span className="absolute bottom-full left-4.5 h-12 border-l border-primary" />}
				</Step>
			))}
		</Screen>
	),
	"broken-path": () => {
		const [search, reserve, collect] = steps.map((step) => (
			<Step key={step.title} step={step} className="flex-col gap-2" />
		));
		return (
			<Screen className="h-72 flex-row justify-between gap-4">
				<div className="flex-1 self-center">{search}</div>
				<div className="flex flex-1 flex-col justify-between">
					{reserve}
					{collect}
				</div>
			</Screen>
		);
	},
	"shared-roles": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col">
				<span className="font-display text-display-md font-semibold text-primary">35 km</span>
				<span className="text-sm text-tertiary">de reparto, antes 54</span>
			</div>
			<div className="flex items-end justify-between">
				<Route order={TANGLED} stroke={1} className="w-20 text-fg-quaternary" />
				<Route order={SORTED} stroke={2.5} className="w-26 text-fg-brand-primary" />
			</div>
		</Screen>
	),
	"flat-roles": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col gap-1 text-md font-semibold text-fg-brand-primary">
				<span>35 km</span>
				<span>de reparto, antes 54</span>
			</div>
			<div className="flex items-end justify-between">
				<Route order={TANGLED} stroke={1.5} className="w-24 text-fg-brand-primary" />
				<Route order={SORTED} stroke={1.5} className="w-24 text-fg-brand-primary" />
			</div>
		</Screen>
	),
	"strong-one-level": () => (
		<div className="flex h-64 w-full max-w-75 flex-col items-start justify-between rounded-xl bg-brand-solid p-6">
			<p className="font-display text-display-xs font-semibold text-balance text-primary_on-brand">
				El disco nuevo sale este viernes
			</p>
			<Button hierarchy="secondary">Escuchar un avance</Button>
		</div>
	),
	"strong-many-levels": () => (
		<div className="flex h-64 w-full max-w-75 flex-col justify-between rounded-xl bg-brand-solid p-6 text-sm font-medium text-primary_on-brand">
			<p className="text-md font-semibold">Canciones del disco</p>
			{songs.map(({ name, who, time }) => (
				<div key={name} className="flex items-center justify-between">
					<span className="flex flex-col">
						<span>{name}</span>
						<span>Con {who}</span>
					</span>
					<span className="tabular-nums">{time}</span>
				</div>
			))}
		</div>
	),
	"same-case": () => (
		<Screen className="h-68 justify-between">
			<div className="flex items-center gap-3">
				<FeaturedIcon variant="modern" color="gray" icon={ShoppingBag01} />
				<div className="flex min-w-0 flex-1 flex-col">
					<span className="text-sm font-semibold text-primary">Tu cena</span>
					<span className="text-sm text-tertiary">Llega 21:10</span>
				</div>
				<span className="text-lg font-semibold text-primary tabular-nums">25 €</span>
			</div>
			<div className="flex flex-col gap-3 rounded-lg bg-secondary p-4">
				<span className="text-sm font-medium text-secondary">En la bolsa</span>
				{dishes.map(([dish, price]) => (
					<div key={dish} className="flex justify-between text-sm">
						<span className="text-tertiary">{dish}</span>
						<span className="font-medium text-primary tabular-nums">{price}</span>
					</div>
				))}
			</div>
		</Screen>
	),
	"told-not-shown": () => (
		<Screen className="h-68 items-center justify-center gap-6 text-center">
			<div className="flex gap-3">
				<FeaturedIcon size="xl" icon={Stars02} />
				<FeaturedIcon size="xl" icon={Zap} />
			</div>
			<div className="flex flex-col gap-2">
				<p className="font-display text-display-xs font-semibold text-balance text-primary">
					Cenar bien nunca fue tan fácil
				</p>
				<p className="text-sm text-balance text-tertiary">Todo lo que necesitas, en un solo sitio.</p>
			</div>
		</Screen>
	),
	"form-for-choosing": () => (
		<Meeting
			className="gap-0 divide-y divide-secondary [&_label]:flex [&_label]:py-3.5 [&_label>span:last-child]:flex-1"
			options={(
				[
					["Martes, 10:00", "5 de 6"],
					["Miércoles, 16:00", "3 de 6"],
					["Jueves, 9:30", "6 de 6"],
				] as const
			).map(([day, people]) => (
				<span key={day} className="flex justify-between gap-2">
					{day}
					<span className="font-semibold text-primary tabular-nums">{people}</span>
				</span>
			))}
		/>
	),
	"form-by-habit": () => (
		<Meeting
			options={[
				"El martes a las 10:00 pueden 5\u00a0de\u00a06.",
				"Pueden 3 de 6 si es el miércoles a las 16:00.",
				"Para 6 de 6, el jueves a las\u00a09:30.",
			]}
		/>
	),
	"said-once": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col gap-1">
				<Trip size="text-display-xs" />
				<div className="flex justify-between text-sm text-tertiary">
					<span>Madrid</span>
					<span>Valencia</span>
				</div>
			</div>
			<div className="-mx-5 border-t border-dashed border-primary" />
			<div className="flex justify-between">
				{seat.map(({ label, value }) => (
					<div key={label} className="flex flex-col last:text-right">
						<span className="text-sm text-tertiary">{label}</span>
						<span className="text-lg font-semibold text-primary">{value}</span>
					</div>
				))}
			</div>
			<Button hierarchy="secondary">Ver el billete</Button>
		</Screen>
	),
	"said-thrice": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col items-start gap-1.5">
				<p className="text-md font-semibold text-primary">De Madrid a Valencia</p>
				<Badge color="brand">Madrid a Valencia</Badge>
			</div>
			<Trip size="text-lg" />
			<p className="text-sm text-tertiary">
				Sales de Madrid a las 9:05 y llegas a Valencia a las 10:55. Coche 4, asiento&nbsp;12A.
			</p>
			<Button hierarchy="secondary">Ver el billete</Button>
		</Screen>
	),
	"place-that-fits": () => (
		<div className="flex h-68 w-full max-w-75 items-center justify-center">
			<Screen width="w-fit" className="gap-4">
				{[
					["Talla", "42"],
					["Cantidad", "1"],
				].map(([label, value]) => (
					<div key={label} className="flex items-center justify-between gap-3">
						<span className="text-sm font-medium text-secondary">{label}</span>
						<div className="w-14">
							<Input aria-label={label} defaultValue={value} readOnly />
						</div>
					</div>
				))}
				<Button>Añadir a la cesta</Button>
			</Screen>
		</div>
	),
	"stretched-to-fill": () => (
		<div className="flex h-68 w-full max-w-75 items-center justify-center">
			<Screen className="gap-4">
				<Input label="Talla" defaultValue="42" readOnly />
				<Input label="Cantidad" defaultValue="1" readOnly />
				<Button>Añadir a la cesta</Button>
			</Screen>
		</div>
	),
	"only-theirs": () => (
		<BrowserFrame variant="minimal" url="piso" className="w-full max-w-75">
			<div className={`${front} items-stretch`}>
				<p className="font-display text-display-xs font-semibold text-primary">
					Tres en un piso.
					<br />
					Dos pagos.
				</p>
				<div className="flex items-center justify-center text-sm font-semibold text-primary">
					<span>255 €</span>
					<Payments />
					<span>300 €</span>
				</div>
				<Button size="sm">Hacer las cuentas</Button>
			</div>
		</BrowserFrame>
	),
	"anyones-page": () => (
		<BrowserFrame variant="minimal" url="piso" className="w-full max-w-75">
			<div className={`${front} text-center`}>
				<p className="font-display text-display-xs font-semibold text-balance text-primary">
					La forma fácil de organizarte
				</p>
				<div className="flex gap-2">
					<Button size="sm" hierarchy="secondary">
						Saber más
					</Button>
					<Button size="sm">Empezar</Button>
				</div>
				<div className="grid w-full grid-cols-3 gap-2">
					{(
						[
							["Rápida", Zap],
							["Segura", Lock01],
							["Bonita", Stars02],
						] as const
					).map(([text, icon]) => (
						<div
							key={text}
							className="flex flex-col items-center gap-2 rounded-lg py-4 ring-1 ring-secondary ring-inset"
						>
							<FeaturedIcon size="sm" icon={icon} />
							<span className="text-xs font-medium text-secondary">{text}</span>
						</div>
					))}
				</div>
			</div>
		</BrowserFrame>
	),
	"plain-data": () => (
		<Screen className="h-68 justify-between">
			<div>
				<p className="text-md font-semibold text-secondary">Marea alta</p>
				<p className="font-display text-display-md font-semibold text-primary">21:15</p>
				<p className="text-md font-semibold text-primary">Viernes, 8 de enero</p>
			</div>
			<div className="flex justify-between text-md font-semibold text-primary">
				<span>Sala 7</span>
				<span>Fila 4, butaca 12</span>
			</div>
			<p className="text-sm text-tertiary">9,50 €</p>
		</Screen>
	),
	"labelled-data": () => (
		<Screen className="h-68 justify-center">
			<DataList
				items={[
					{ label: "Película", value: "Marea alta" },
					{ label: "Día", value: "Viernes, 8 de enero" },
					{ label: "Hora", value: "21:15" },
					{ label: "Sala", value: "7" },
					{ label: "Asiento", value: "Fila 4, butaca 12" },
					{ label: "Precio", value: "9,50 €" },
				]}
				align="end"
			/>
		</Screen>
	),
	"kept-place": () => (
		<Course>
			<Moment
				when="Antes"
				seats="2"
				line
				notice={<p className={`${notice} bg-secondary text-tertiary`}>Quedan 3</p>}
			/>
			<Moment when="Después" seats="5" notice={full} />
		</Course>
	),
	"pushed-away": () => (
		<Course>
			<Moment when="Antes" seats="2" line />
			<Moment when="Después" seats="5" notice={full} />
		</Course>
	),
	"tight-for-daily": () => <Arrivals className="gap-3" row="py-2.5" />,
	"airy-for-daily": () => <Arrivals className="gap-6 pt-8" row="py-6" />,
	"back-as-it-was": () => (
		<Rent>
			<Flats when="Antes" {...terrace} />
			<Flats when="Al volver" {...terrace} />
		</Rent>
	),
	"back-to-the-start": () => (
		<Rent>
			<Flats when="Antes" {...terrace} />
			<Flats
				when="Al volver"
				flats={[
					["Calle Arco", "620 €"],
					["Calle Río", "655 €"],
				]}
				page="Página 1 de 24"
			/>
		</Rent>
	),
	"kept-writing": () => (
		<Grant
			text="Quiero aprender a restaurar muebles, como mi tía."
			error="No se ha enviado"
			action="Enviar otra vez"
		/>
	),
	"lost-writing": () => <Grant text="" error="No se ha enviado" action="Enviar" />,
	"undo-delete": () => (
		<Albums>
			<span className="text-secondary">«Lisboa» borrado</span>
			<Button hierarchy="link-color" size="sm">
				Deshacer
			</Button>
		</Albums>
	),
	"gone-for-good": () => (
		<Albums>
			<span className="text-secondary">Elemento borrado</span>
		</Albums>
	),
	"each-part-shows": () => (
		<Screen className="h-80 justify-between">
			<div className="flex flex-col gap-3">
				<div className="flex items-baseline gap-2">
					<span className="font-display text-display-xs font-semibold text-primary">20 h</span>
					<span className="text-sm text-tertiary">de reposo</span>
				</div>
				<div className="flex h-2 gap-1">
					<span className="w-2/24 rounded-full bg-quaternary" />
					<span className="flex-1 rounded-full bg-brand-solid" />
					<span className="w-2/24 rounded-full bg-quaternary" />
				</div>
			</div>
			<div className="flex justify-between">
				{WEEK.map((day, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: two days share a letter, and the week never changes
						key={i}
						className={`flex size-7 items-center justify-center rounded-full text-sm font-semibold ${
							i === 0 || i === 6
								? "text-quaternary"
								: "bg-primary text-primary ring-1 ring-primary ring-inset"
						}`}
					>
						{day}
					</span>
				))}
			</div>
			<div className="flex items-center justify-between rounded-lg bg-secondary p-4">
				<span className="flex flex-col text-sm">
					<span className="font-semibold text-primary">Pan de centeno</span>
					<span className="text-tertiary">1 kg</span>
				</span>
				<span className="text-lg font-semibold text-primary">4,20 €</span>
			</div>
		</Screen>
	),
	"each-part-tells": () => (
		<Screen className="h-80 justify-between">
			{bakery.map(([title, text]) => (
				<div key={title} className="flex flex-col gap-1">
					<span className="text-md font-semibold text-primary">{title}</span>
					<span className="text-sm text-tertiary">{text}</span>
				</div>
			))}
		</Screen>
	),
};
