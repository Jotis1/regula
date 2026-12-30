// The screen each recipe opens with, made of real components so that it follows the theme and the width. Each one has a
// case of its own, from a different trade, and the text of its recipe talks about it. They are drawings: `RecipeScreen`
// makes them inert.
import {
	Alert,
	Avatar,
	Badge,
	BarChart,
	Button,
	ButtonGroup,
	CalendarView,
	Card,
	ChatBox,
	FilterBar,
	Input,
	Pagination,
	PricingCard,
	ProgressBar,
	Select,
	StreamEvents,
	StreamStatus,
	Table,
	Tabs,
	Textarea,
} from "@jotis-me/react";
import { Droplets01, Key01, MarkerPin01, Phone, Plus, Shield01, Sun } from "@untitledui/icons";
import type { ReactNode } from "react";
import { HARBOUR } from "../../features/playground/lib/landscapes";

const Title = ({ children }: { children: ReactNode }) => (
	<p className="font-display text-xl font-semibold text-primary">{children}</p>
);
const Subtitle = ({ children }: { children: ReactNode }) => (
	<p className="text-md font-semibold text-primary">{children}</p>
);

const PLANTS = [
	{ name: "Helecho", place: "Baño", days: "Hoy", thirsty: true },
	{ name: "Potos", place: "Salón", days: "Hoy", thirsty: true },
	{ name: "Monstera", place: "Salón", days: "En 3 días" },
	{ name: "Cactus", place: "Ventana", days: "En 12 días" },
];

const ProductHome = () => (
	<div className="flex flex-col items-center gap-8 px-5 pt-10 @2xl:pt-14">
		<div className="flex max-w-140 flex-col items-center gap-4 text-center">
			<p className="font-display text-display-sm font-semibold text-primary @2xl:text-display-lg">
				Hoy solo tienes que regar dos plantas
			</p>
			<p className="text-md text-balance text-tertiary @2xl:text-lg">
				Brote sabe cuándo tiene sed cada una y te avisa ese día. Gratis hasta diez plantas.
			</p>
			<Button size="xl">Añadir mi primera planta</Button>
		</div>
		<div className="w-full max-w-160 rounded-t-2xl bg-secondary p-4 ring-1 ring-secondary @2xl:p-6 @2xl:pb-0">
			<ul className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
				{PLANTS.map((p) => (
					<li
						key={p.name}
						className={`flex flex-col gap-1 rounded-xl p-4 @2xl:rounded-b-none ${p.thirsty ? "bg-brand-solid text-white" : "bg-primary text-tertiary"}`}
					>
						<Droplets01
							aria-hidden
							className={`mb-4 size-6 ${p.thirsty ? "text-white" : "text-fg-quaternary"}`}
						/>
						<span
							className={`text-md font-semibold ${p.thirsty ? "text-white" : "text-primary"}`}
						>
							{p.name}
						</span>
						<span className="text-sm">{p.place}</span>
						<span className="text-sm font-medium">{p.days}</span>
					</li>
				))}
			</ul>
		</div>
	</div>
);

const LocalBusiness = () => (
	<div className="grid @2xl:grid-cols-[1.3fr_1fr]">
		<img src={HARBOUR} alt="" className="h-52 w-full object-cover object-right @2xl:h-full" />
		<div className="flex flex-col gap-6 p-6 @2xl:p-10">
			<div className="flex flex-col gap-2">
				<p className="font-display text-display-sm font-semibold text-primary">Casa Lonja</p>
				<p className="text-md text-tertiary">Arroces con lo que entra en el puerto esa mañana.</p>
			</div>
			<div className="flex flex-col gap-1">
				<p className="flex flex-wrap items-center gap-2 text-lg font-semibold text-primary">
					Abierto hasta las 16:30 <Badge color="success">Hay mesa</Badge>
				</p>
				<p className="text-sm text-tertiary">Vuelve a abrir a las 20:00. Lunes, cerrado.</p>
			</div>
			<p className="flex items-center gap-2 text-md text-secondary">
				<MarkerPin01 aria-hidden className="size-5 shrink-0 text-fg-quaternary" />
				Muelle Viejo, 14
			</p>
			<div className="flex flex-wrap gap-3">
				<Button size="lg">Reservar mesa</Button>
				<Button size="lg" hierarchy="secondary" iconLeading={Phone}>
					Llamar
				</Button>
			</div>
		</div>
	</div>
);

const BREADS = [
	["Hogaza de centeno", "Miga densa, aguanta cinco días", "4,80 €"],
	["Barra de masa madre", "Fermentada 24 horas", "1,90 €"],
	["Pan de nueces y pasas", "Solo viernes y sábado", "5,20 €"],
	["Focaccia de romero", "Por ración", "3,50 €"],
	["Molde de espelta", "Sin azúcar, cortado si lo pides", "4,20 €"],
	["Chapata", "Para bocadillo", "1,60 €"],
] as const;

const Catalogue = () => (
	<div className="flex flex-col gap-6 p-5 @2xl:p-8">
		<Tabs
			aria-label="Qué hay"
			items={[
				{ id: "bread", label: "Panes" },
				{ id: "sweet", label: "Dulces" },
				{ id: "savoury", label: "Salados" },
			]}
		/>
		<ul className="grid gap-x-12 gap-y-6 @2xl:grid-cols-2">
			{BREADS.map(([name, note, price]) => (
				<li key={name} className="flex items-baseline justify-between gap-4">
					<span className="flex flex-col gap-0.5">
						<span className="text-lg font-semibold text-primary">{name}</span>
						<span className="text-sm text-tertiary">{note}</span>
					</span>
					<span className="shrink-0 text-lg font-medium text-primary tabular-nums">{price}</span>
				</li>
			))}
		</ul>
		<p className="text-sm text-tertiary">
			Todos llevan gluten. Los de nueces, también frutos secos. IVA incluido.
		</p>
	</div>
);

const Pricing = () => (
	<div className="flex flex-col items-center gap-8 p-5 @2xl:p-10">
		<ButtonGroup
			aria-label="Periodo"
			defaultValue="month"
			items={[
				{ value: "month", label: "Al mes" },
				{ value: "year", label: "Al año, dos meses gratis" },
			]}
		/>
		<div className="grid w-full max-w-190 gap-6 @2xl:grid-cols-2">
			<PricingCard
				name="Mesa libre"
				icon={Sun}
				price="90 €"
				period="al mes"
				description="Si vienes algunos días y te da igual dónde sentarte."
				features={["De lunes a viernes, de 8 a 20 h", "Dos horas de sala al mes"]}
				actions={<Button hierarchy="secondary">Elegir mesa libre</Button>}
			/>
			<PricingCard
				name="Mesa fija"
				icon={Key01}
				price="180 €"
				period="al mes"
				description="Si vienes a diario y quieres dejar tus cosas de un día para otro."
				features={[
					"A cualquier hora, también en festivo",
					"Diez horas de sala al mes",
					"Taquilla y buzón",
				]}
				actions={<Button>Elegir mesa fija</Button>}
			/>
		</div>
		<p className="text-center text-sm text-tertiary">
			IVA incluido. Se cancela cuando quieras y pagas solo hasta fin de mes.
		</p>
	</div>
);

const BUDGETS = [
	["Ocio", "184 de 200 €", 92],
	["Supermercado", "312 de 400 €", 78],
	["Transporte", "48 de 120 €", 40],
] as const;

const Dashboard = () => (
	<div className="flex flex-col gap-7 p-5 @2xl:p-8">
		<div className="flex items-start justify-between gap-4">
			<div>
				<p className="text-sm text-tertiary">Te quedan en octubre</p>
				<p className="font-display text-display-md font-semibold whitespace-nowrap text-primary @2xl:text-display-xl">
					785,50 €
				</p>
				<p className="text-sm text-tertiary">Has gastado 1.284,50 de 2.070 €. Faltan 9 días.</p>
			</div>
			<Button size="sm" iconLeading={Plus}>
				Gasto
			</Button>
		</div>
		<Alert
			color="warning"
			title="Ocio está a 16 € del límite"
			description="Con lo que gastas a la semana, se pasa el jueves."
		/>
		<div className="grid gap-8 @2xl:grid-cols-2 @2xl:gap-12">
			<div className="flex flex-col gap-5">
				<Subtitle>Presupuestos</Subtitle>
				{BUDGETS.map(([name, spent, value]) => (
					<div key={name} className="flex flex-col gap-2">
						<div className="flex justify-between gap-3 text-sm">
							<span className="font-medium text-secondary">{name}</span>
							<span className="text-tertiary">{spent}</span>
						</div>
						<ProgressBar
							value={value}
							color={value > 90 ? "warning" : "brand"}
							valuePosition={false}
							aria-label={name}
						/>
					</div>
				))}
			</div>
			<div className="flex flex-col gap-5">
				<Subtitle>Gasto por mes</Subtitle>
				<BarChart
					categories={["Jun", "Jul", "Ago", "Sep", "Oct"]}
					series={[{ name: "Gasto", data: [980, 1420, 1600, 1190, 1284.5] }]}
					width={400}
					height={210}
					interactive={false}
					aria-label="Gasto por mes"
				/>
			</div>
		</div>
	</div>
);

const ORDERS = [
	{ id: "1", order: "Vajilla de 24 piezas", who: "Marta Gil", state: "Sin pagar", total: "312,00 €" },
	{ id: "2", order: "Dos jarrones altos", who: "Hotel Alameda", state: "En el horno", total: "140,00 €" },
	{ id: "3", order: "Taza con nombre", who: "Iván Soto", state: "En el horno", total: "18,00 €" },
	{ id: "4", order: "Fuente ovalada", who: "Rosa Prieto", state: "Enviado", total: "46,00 €" },
	{ id: "5", order: "Seis cuencos", who: "Bar Tano", state: "Enviado", total: "72,00 €" },
];
const STATE_COLOR = { "Sin pagar": "warning", "En el horno": "brand", Enviado: "gray" } as const;

const ManagementList = () => (
	<div className="flex flex-col gap-5 p-5 @2xl:p-8">
		<div className="flex items-center justify-between gap-4">
			<Title>Pedidos</Title>
			<Button size="sm" iconLeading={Plus}>
				Pedido
			</Button>
		</div>
		<FilterBar
			search
			segments={[
				{ value: "all", label: "Todos" },
				{ value: "open", label: "Por enviar" },
				{ value: "sent", label: "Enviados" },
			]}
			defaultSegment="all"
		/>
		<Table
			aria-label="Pedidos"
			selection="checkbox"
			defaultSelectedKeys={[]}
			columns={[
				{ key: "order", label: "Pedido", primary: true, sortable: true },
				{ key: "who", label: "Cliente", narrow: "below" },
				{
					key: "state",
					label: "Estado",
					render: (row) => (
						<Badge size="sm" color={STATE_COLOR[row.state as keyof typeof STATE_COLOR]}>
							{row.state}
						</Badge>
					),
				},
				{ key: "total", label: "Total", align: "right", narrow: "hide" },
			]}
			rows={ORDERS}
			footer={<Pagination variant="card-minimal" total={7} page={1} />}
		/>
	</div>
);

const Form = () => (
	<div className="flex justify-center p-5 @2xl:p-10">
		<div className="flex w-full max-w-130 flex-col gap-5">
			<Title>Cita de Nala</Title>
			<Select
				label="Motivo"
				defaultValue="vaccine"
				options={[
					{ value: "vaccine", label: "Vacuna" },
					{ value: "check", label: "Revisión" },
				]}
			/>
			<div className="grid gap-5 @2xl:grid-cols-2">
				<Input label="Día" defaultValue="14 de noviembre" />
				<Input
					label="Hora"
					defaultValue="21:30"
					error="Cerramos a las 20:00. Elige una hora antes."
				/>
			</div>
			<Textarea
				label="Notas (opcional)"
				defaultValue="Se pone nerviosa con otros perros en la sala."
				rows={3}
			/>
			<div className="flex flex-wrap justify-end gap-3">
				<Button hierarchy="secondary">Cancelar</Button>
				<Button>Guardar cita</Button>
			</div>
		</div>
	</div>
);

const COLUMNS = [
	{
		name: "Por revisar",
		color: "gray",
		cards: [
			["Bici de paseo, frenos", "LM", "Hoy"],
			["Eléctrica que no carga", "", "Viernes"],
			["Infantil, ruedines", "", "Viernes"],
			["Gravel, cambio duro", "", "Lunes"],
		],
	},
	{
		name: "En el taller",
		color: "brand",
		cards: [
			["Montaña, horquilla", "AR", "Hoy"],
			["Plegable, radios", "LM", "Mañana"],
		],
	},
	{ name: "Para recoger", color: "success", cards: [["Carretera, cadena", "AR", "Avisado ayer"]] },
] as const;

const Board = () => (
	<div className="flex flex-col gap-5 overflow-hidden py-5 pl-5 @2xl:p-8">
		<Title>Reparaciones</Title>
		<div className="flex items-start gap-4 @2xl:grid @2xl:grid-cols-3">
			{COLUMNS.map((column) => (
				<div
					key={column.name}
					className="flex w-65 shrink-0 flex-col gap-3 rounded-xl bg-secondary p-3 @2xl:w-auto"
				>
					<div className="flex items-center justify-between px-1">
						<Badge variant="modern" dot color={column.color}>
							{column.name}
						</Badge>
						<span className="text-sm font-medium text-tertiary">{column.cards.length}</span>
					</div>
					{column.cards.map(([title, who, when]) => (
						<Card key={title} size="sm">
							<p className="text-sm font-semibold text-primary">{title}</p>
							<div className="mt-3 flex h-6 items-center justify-between text-sm text-tertiary">
								{when}
								{who && <Avatar size="xs" initials={who} alt="" />}
							</div>
						</Card>
					))}
				</div>
			))}
		</div>
	</div>
);

const day = (n: number) => new Date(2026, 9, n);
const LESSONS = [
	{ id: 1, date: day(6), title: "Piano, Vera", time: "17:00", color: "brand" },
	{ id: 2, date: day(8), title: "Solfeo", time: "18:30", color: "sky" },
	{ id: 3, date: day(13), title: "Piano, Vera", time: "17:00", color: "brand" },
	{ id: 5, date: day(15), title: "Afinador", time: "10:00", color: "gray" },
	{ id: 4, date: day(15), title: "Solfeo", time: "18:30", color: "sky" },
	{ id: 6, date: day(20), title: "Piano, Vera", time: "17:00", color: "brand" },
	{ id: 7, date: day(22), title: "Solfeo", time: "18:30", color: "sky" },
	{ id: 8, date: day(24), title: "Audición", time: "12:00", color: "pink" },
	{ id: 9, date: day(27), title: "Piano, Vera", time: "17:00", color: "brand" },
] as const;

const Calendar = () => (
	<CalendarView
		month={day(1)}
		today={day(15)}
		events={[...LESSONS]}
		actions={
			<Button size="sm" iconLeading={Plus}>
				Clase
			</Button>
		}
	/>
);

const LivePanel = () => (
	<div className="flex flex-col gap-5 p-5 @2xl:p-8">
		<div className="flex flex-wrap items-center justify-between gap-4">
			<StreamStatus status="live" viewers={184} uptime="1:42:08" />
			<Button size="sm" hierarchy="secondary" destructive>
				Terminar directo
			</Button>
		</div>
		<div className="grid gap-6 @2xl:grid-cols-[1.6fr_1fr]">
			<div className="flex min-w-0 flex-col gap-3">
				<ChatBox
					size="sm"
					width="100%"
					height={280}
					selectedId={4}
					onSelect={() => {}}
					selectIcon={Shield01}
					labels={{ selected: "Elegido" }}
					messages={[
						{ id: 1, user: "nerea_v", text: "Ese puente aguanta de milagro", tone: "sky" },
						{
							id: 2,
							user: "tomaspixel",
							text: "¿Qué pincel usas para el agua?",
							tone: "emerald",
						},
						{
							id: 3,
							user: "lauri",
							text: "Primera vez aquí, qué calma",
							tone: "pink",
							first: true,
						},
						{ id: 4, user: "gangas24", text: "Seguidores baratos en mi perfil", tone: "purple" },
						{ id: 5, user: "nerea_v", text: "Moderación, trabajo para ti", tone: "sky" },
					]}
				/>
				<div className="flex flex-wrap items-center gap-2">
					<p className="mr-auto text-sm text-secondary">Mensaje de gangas24</p>
					<Button size="sm" hierarchy="secondary">
						Borrar
					</Button>
					<Button size="sm" hierarchy="secondary">
						Silenciar
					</Button>
				</div>
			</div>
			<StreamEvents
				title="Lo último"
				width="100%"
				animate={false}
				items={[
					{ id: 1, type: "follow", user: "lauri", time: "1 min" },
					{ id: 2, type: "sub", user: "tomaspixel", time: "8 min" },
					{ id: 3, type: "raid", user: "marinadibuja", amount: 36, time: "25 min" },
				]}
			/>
		</div>
	</div>
);

/** By the slug of its recipe. `label` is what a screen reader hears instead of the drawing. */
export const SCREENS: Record<string, { label: string; Screen: () => ReactNode }> = {
	"product-home": {
		label: "Portada de una app para regar plantas: dice cuáles tocan hoy y las enseña",
		Screen: ProductHome,
	},
	"local-business": {
		label: "Web de un restaurante: una foto del puerto y, al lado, si está abierto, dónde está y reservar",
		Screen: LocalBusiness,
	},
	catalogue: { label: "Carta de una panadería: cada pan con su precio a la derecha", Screen: Catalogue },
	pricing: { label: "Precios de un espacio de trabajo: dos planes, de 90 y 180 € al mes", Screen: Pricing },
	dashboard: {
		label: "Panel de gastos: lo que queda este mes, un aviso y los presupuestos",
		Screen: Dashboard,
	},
	"management-list": {
		label: "Pedidos de un taller de cerámica, en una tabla con buscador y filtros",
		Screen: ManagementList,
	},
	form: { label: "Formulario de una cita en el veterinario, con un error junto a la hora", Screen: Form },
	board: { label: "Tablero de un taller de bicis, con tres columnas de reparaciones", Screen: Board },
	calendar: { label: "Mes de una profesora de música, con sus clases y hoy marcado", Screen: Calendar },
	"live-panel": {
		label: "Panel de quien dibuja en directo: su estado, el chat y lo último que ha pasado",
		Screen: LivePanel,
	},
};
