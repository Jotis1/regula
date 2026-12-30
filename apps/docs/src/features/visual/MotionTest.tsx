// Every animated component in all its sizes and variants, for e2e/cross-browser/motion-frames.spec.ts.
import {
	Accordion,
	AnimatedNumber,
	Button,
	ButtonGroup,
	ButtonUtility,
	ChatBox,
	Checkbox,
	CloseButton,
	CommandMenu,
	ContextMenu,
	DatePicker,
	Disclosure,
	Dropdown,
	Highlight,
	MetricCard,
	Modal,
	MultiSelect,
	PaginationDots,
	ProgressBar,
	ProgressCircle,
	ProgressSteps,
	Radio,
	RadioGroup,
	Select,
	SidebarNav,
	Slideout,
	Slider,
	Spotlight,
	Tabs,
	type TabsVariant,
	ToastProvider,
	Toggle,
	Tooltip,
	TreeView,
	useToast,
} from "@jotis-me/react";
import { Copy01 } from "@untitledui/icons";
import { type ReactNode, useState } from "react";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const TWO = ["sm", "md"] as const;
const TYPES: TabsVariant[] = ["underline", "button-brand", "button-gray", "button-border", "button-minimal"];
const TABS = [
	{ id: "a", label: "Lista" },
	{ id: "b", label: "Tablero compartido", count: 3 },
	{ id: "c", label: "Mes" },
];
const LONG = "Una respuesta con bastante texto para ocupar varias líneas. ".repeat(8);
const EUR = { style: "currency", currency: "EUR" } as const;
const CITIES = Array.from({ length: 90 }, (_, i) => `Ciudad ${i + 1}`);
const OPTIONS = ["Enero", "Febrero", "Marzo"].map((label) => ({ label, value: label }));

const Case = ({ id, children }: { id: string; children: ReactNode }) => (
	<section data-case={id} className="flex flex-col items-start gap-3">
		{children}
	</section>
);

const STEPS = ["Cesta", "Envío", "Pago", "Listo"].map((title) => ({ title }));
const FILES = [
	{
		id: "src",
		label: "src",
		children: [
			{
				id: "ui",
				label: "ui",
				children: ["Button", "Slider", "Tabs"].map((id) => ({ id, label: id })),
			},
			{ id: "hooks", label: "hooks", children: [{ id: "useCopy", label: "useCopy" }] },
			{ id: "index", label: "index" },
		],
	},
	{ id: "test", label: "test", children: [{ id: "unit", label: "unit" }] },
	{ id: "readme", label: "readme" },
];

function Steps() {
	const [page, setPage] = useState(1);
	const [step, setStep] = useState(1);
	const [spot, setSpot] = useState(false);
	const [marked, setMarked] = useState(false);
	return (
		<Case id="steps">
			{(["dot", "line"] as const).map((variant) =>
				(["md", "lg"] as const).map((size) => (
					<PaginationDots
						key={`${variant} ${size}`}
						aria-label={`${variant} ${size}`}
						variant={variant}
						size={size}
						total={8}
						current={page}
						onChange={setPage}
						framed={size === "lg"}
					/>
				)),
			)}
			<PaginationDots
				aria-label="fill"
				variant="line"
				total={8}
				current={page}
				onChange={setPage}
				fillMs={4000}
			/>
			{(["icons-centered", "icons-text", "text-line", "minimal-connected"] as const).map((type) => (
				<div key={type} data-steps={type} className="w-full">
					<ProgressSteps variant={type} steps={STEPS} current={step} onChange={setStep} />
				</div>
			))}
			<Button onClick={() => setSpot(!spot)}>Señalar</Button>
			<div className="p-12">
				<Spotlight active={spot} note="Una nota">
					<p className="m-0 w-60">Lo que se señala</p>
				</Spotlight>
			</div>
			<p data-spot-below="">Debajo</p>
			<Button onClick={() => setMarked(!marked)}>Marcar</Button>
			<div data-highlight="" className="flex w-80 flex-col gap-4 text-tertiary">
				<p className="m-0">
					Puedes <Highlight active={marked}>cancelar cuando quieras</Highlight>.
				</p>
				<p className="m-0">
					Aquí{" "}
					<Highlight active={marked}>
						hay bastante más texto, para que ocupe tres líneas en este ancho y se marque una
						detrás de otra
					</Highlight>
				</p>
			</div>
			<Slider aria-label="Volumen" defaultValue={10} valuePosition="top-floating" />
			<Slider aria-label="Precio" range defaultValue={[10, 20]} />
			<div data-tree="classic" className="w-80">
				<TreeView aria-label="Archivos" items={FILES} defaultOpen={["ui"]} />
				<p data-tree-below="">Debajo</p>
			</div>
			<div data-tree="advanced" className="w-80">
				<TreeView
					variant="advanced"
					aria-label="Marcados"
					items={FILES}
					defaultOpen={["ui"]}
					onMove={() => {}}
				/>
				<p data-tree-below="">Debajo</p>
			</div>
		</Case>
	);
}

function Loading({ size }: { size: (typeof SIZES)[number] }) {
	const [loading, setLoading] = useState(false);
	return (
		<div className="flex gap-3">
			<Button size={size} loading={loading} onClick={() => setLoading(true)} data-watch="">
				Guardar cambios
			</Button>
			<Button hierarchy="tertiary" onClick={() => setLoading(!loading)}>
				Cargar {size}
			</Button>
		</div>
	);
}

function Layers() {
	const [modal, setModal] = useState<string>();
	const [nested, setNested] = useState(false);
	const [side, setSide] = useState<"right" | "left" | "bottom">("right");
	const [slide, setSlide] = useState(false);
	const [command, setCommand] = useState(false);
	const [clicks, setClicks] = useState(0);
	return (
		<Case id="layers">
			<Button onClick={() => setModal("Alquiler")}>Abrir modal</Button>
			<Dropdown
				label="Más"
				items={[
					{ label: "Abrir desde menú", onSelect: () => setModal("Desde menú") },
					{ label: "Otra" },
				]}
			/>
			{(["right", "left", "bottom"] as const).map((s) => (
				<Button
					key={s}
					onClick={() => {
						setSide(s);
						setSlide(true);
					}}
				>
					Slideout {s}
				</Button>
			))}
			<Button onClick={() => setCommand(true)}>Buscar</Button>
			<Button onClick={() => setClicks(clicks + 1)}>Pulsado {clicks}</Button>
			<Modal
				open={!!modal}
				title={modal}
				description="Se borra para siempre."
				onClose={() => setModal(undefined)}
				actions={<Button onClick={() => setNested(true)}>Otro modal</Button>}
			/>
			<Modal open={nested} title="Segundo" onClose={() => setNested(false)} />
			<Slideout open={slide} side={side} title="Detalle" onClose={() => setSlide(false)}>
				Contenido
			</Slideout>
			<CommandMenu
				open={command}
				onClose={() => setCommand(false)}
				groups={[{ label: "Páginas", items: [{ label: "Modal" }, { label: "Tabs" }] }]}
			/>
		</Case>
	);
}

function Data() {
	const [on, setOn] = useState(false);
	const v = on ? 84 : 37;
	return (
		<Case id="data">
			<Button hierarchy="tertiary" onClick={() => setOn(!on)}>
				Cambiar datos
			</Button>
			{(["right", "bottom", "top-floating", "bottom-floating"] as const).map((label) => (
				<ProgressBar
					key={label}
					value={v}
					valuePosition={label}
					aria-label={label}
					className="w-80"
				/>
			))}
			<div className="flex flex-wrap gap-4">
				{(["xxs", "xs", "sm", "md", "lg"] as const).map((size) => (
					<ProgressCircle key={size} size={size} value={v} aria-label={size} />
				))}
				<ProgressCircle shape="half" size="xs" value={on ? 60 : 0} aria-label="half" />
			</div>
			<MetricCard
				label="Ingresos"
				value={<AnimatedNumber value={on ? 1246.35 : 184.6} format={EUR} />}
			/>
		</Case>
	);
}

function Chat() {
	const [n, setN] = useState(2);
	return (
		<Case id="chat">
			<Button hierarchy="tertiary" onClick={() => setN(n + 1)}>
				Escribir
			</Button>
			<ChatBox
				animate
				width={320}
				height={200}
				messages={Array.from({ length: n }, (_, i) => ({ user: "zaphod", text: `Mensaje ${i + 1}` }))}
			/>
		</Case>
	);
}

function Toasts() {
	const { show } = useToast();
	const [n, setN] = useState(1);
	return (
		<Case id="toasts">
			<Button
				hierarchy="tertiary"
				onClick={() => {
					show({ title: `Aviso ${n}`, autoClose: false });
					setN(n + 1);
				}}
			>
				Lanzar aviso
			</Button>
			<Button hierarchy="tertiary" onClick={() => show({ title: "Se va solo", autoClose: 400 })}>
				Lanzar corto
			</Button>
		</Case>
	);
}

const NAV = [
	{ label: "Panel", href: "#panel" },
	{
		label: "Informes",
		children: [
			{ label: "Mensual", href: "#mensual" },
			{ label: "Anual", href: "#anual" },
		],
	},
	{
		label: "Cuentas",
		defaultOpen: true,
		children: [
			{ label: "Banco", href: "#banco" },
			{ label: "Efectivo", href: "#efectivo" },
		],
	},
	{ label: "Ajustes", href: "#ajustes" },
];

export function MotionTest() {
	const [hits, setHits] = useState(0);
	const hit = () => setHits((h) => h + 1);
	return (
		<ToastProvider>
			<div className="flex max-w-3xl flex-col gap-8">
				<Case id="press">
					<output>{hits}</output>
					{SIZES.map((size) => (
						<Button key={size} size={size} onClick={hit} data-press="">
							Botón {size}
						</Button>
					))}
					{[320, 640].map((width) => (
						<Button key={width} onClick={hit} data-press="" style={{ width }}>
							Ancho {width}
						</Button>
					))}
					<ButtonUtility icon={Copy01} label="Copiar" onClick={hit} data-press="" tooltip={false} />
					<CloseButton onClick={hit} data-press="" />
					<Button disabled data-still="">
						Desactivado
					</Button>
					<Button hierarchy="link-color" data-still="">
						Enlace
					</Button>
				</Case>
				<Case id="loading">
					{SIZES.map((size) => (
						<Loading key={size} size={size} />
					))}
				</Case>
				<Case id="tabs">
					{TYPES.flatMap((type) =>
						TWO.map((size) => (
							<Tabs
								key={type + size}
								aria-label={`${type} ${size}`}
								items={TABS}
								variant={type}
								size={size}
							/>
						)),
					)}
					{(["line", "button-gray"] as const).map((type) => (
						<Tabs
							key={type}
							aria-label={`vertical ${type}`}
							items={TABS}
							variant={type}
							orientation="vertical"
						/>
					))}
					<Tabs
						aria-label="ancho"
						items={TABS}
						variant="button-border"
						fullWidth
						className="w-full"
					/>
					{TWO.map((size) => (
						<ButtonGroup
							key={size}
							size={size}
							aria-label={`grupo ${size}`}
							defaultValue="a"
							items={TABS.map((t) => ({ value: t.id, label: t.label }))}
						/>
					))}
				</Case>
				<Case id="choices">
					{TWO.flatMap((size) => [
						<Toggle key={`t${size}`} size={size} label={`Toggle ${size}`} />,
						<Toggle key={`s${size}`} size={size} variant="slim" label={`Slim ${size}`} />,
						<Checkbox key={`c${size}`} size={size} label={`Casilla ${size}`} />,
						<Radio key={`r${size}`} size={size} name={`r${size}`} label={`Radio ${size}`} />,
						<RadioGroup
							key={`g${size}`}
							size={size}
							aria-label={`grupo ${size}`}
							options={OPTIONS}
						/>,
						<RadioGroup
							key={`k${size}`}
							size={size}
							variant="card"
							indicator="checkbox"
							aria-label={`tarjetas ${size}`}
							options={OPTIONS}
						/>,
					])}
				</Case>
				<Case id="folds">
					<Accordion
						className="w-full"
						items={[
							{ title: "Corta", content: "Una línea." },
							{ title: "Larga", content: LONG },
							{ title: "Con enlace", content: <a href="#dentro">Dentro</a> },
						]}
					/>
					<p data-below="">Debajo</p>
					<div className="w-full">
						<Disclosure title="Bloque">{LONG}</Disclosure>
						<Disclosure title="Bloque abierto" defaultOpen>
							Abierto de inicio
						</Disclosure>
						<p data-below="">Debajo</p>
					</div>
					<SidebarNav items={NAV} />
					<SidebarNav items={NAV} disclosure="native" />
				</Case>
				<Layers />
				<Case id="floating">
					<Dropdown
						label="Acciones"
						items={[{ label: "Editar", onSelect: hit }, { label: "Borrar" }]}
					/>
					<Select label="Mes" options={OPTIONS} />
					<MultiSelect label="Meses" options={OPTIONS} />
					<DatePicker label="Fecha" />
					<ContextMenu items={[{ label: "Copiar" }]}>
						<div className="p-4">Zona</div>
					</ContextMenu>
					<div className="flex gap-2">
						{["Uno", "Dos", "Tres"].map((t) => (
							<Tooltip key={t} title={`Ayuda ${t}`}>
								<Button hierarchy="secondary">{t}</Button>
							</Tooltip>
						))}
					</div>
				</Case>
				<Case id="long-list">
					<Select label="Ciudad" searchable options={CITIES} />
				</Case>
				<Data />
				<Steps />
				<Chat />
				<Toasts />
			</div>
		</ToastProvider>
	);
}
