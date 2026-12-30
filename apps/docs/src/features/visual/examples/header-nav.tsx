// Previews of HeaderNav: the five types and the headers of a public site, with a panel open in its place (`previewItem`).
// They are painted 1280 wide and shrunk with ScaledPreview. The pictures are drawings of one colour, without photos.
import {
	AppIcon,
	AvatarLabel,
	Badge,
	Button,
	Dropdown,
	HeaderNav,
	type HeaderNavItem,
	type HeaderNavMenu,
	type HeaderNavPanel,
	Input,
	NavMenu,
	ScaledPreview,
} from "@jotis-me/react";
import {
	BarChart01,
	Bell01,
	BookOpen01,
	Briefcase01,
	CheckCircle,
	FileCode01,
	HomeLine,
	Inbox01,
	MessageChatCircle,
	PieChart01,
	PlayCircle,
	SearchLg,
	Settings02,
	Stars02,
	User01,
	Users01,
	Wallet02,
} from "@untitledui/icons";
import type { ReactNode } from "react";

const marca = (
	<a href="/" className="font-display text-xl font-semibold text-primary no-underline">
		Regula
	</a>
);
const acciones = (
	<>
		<Button hierarchy="secondary" size="sm">
			Entrar
		</Button>
		<Button size="sm">Empezar gratis</Button>
	</>
);
const enlacesMovil = [
	{ label: "Quiénes somos", href: "#" },
	{ label: "Ayuda", href: "#" },
	{ label: "Prensa", href: "#" },
	{ label: "Contacto", href: "#" },
];

/** Un dibujo de color en lugar de una foto. */
const Media = ({ tone }: { tone: string }) => <div className={`size-full ${tone}`} />;

const recursos = (
	<NavMenu.Section title="Recursos">
		<NavMenu.Item
			href="#"
			icon={<BookOpen01 />}
			title="Blog"
			description="Ideas y guías para ordenar tu dinero."
		/>
		<NavMenu.Item href="#" icon={Stars02} title="Historias" description="Cómo lo usan otras personas." />
		<NavMenu.Item href="#" icon={<PlayCircle />} title="Vídeos" description="Empieza en cinco minutos." />
		<NavMenu.Item href="#" icon={<FileCode01 />} title="Documentación" description="Todo, paso a paso." />
	</NavMenu.Section>
);
const producto = (
	<NavMenu.Section title="Producto">
		<NavMenu.Item
			href="#"
			icon={BarChart01}
			iconVariant="boxed"
			title="Informes"
			description="Lo que pasa con tu dinero."
		/>
		<NavMenu.Item
			href="#"
			icon={<Wallet02 />}
			iconVariant="boxed"
			title="Presupuestos"
			description="Gasta con un plan."
		/>
		<NavMenu.Item
			href="#"
			icon={<PieChart01 />}
			iconVariant="boxed"
			title="Categorías"
			description="Cada gasto en su sitio."
		/>
	</NavMenu.Section>
);
const usos = (
	<NavMenu.Section title="Para qué">
		<NavMenu.Item
			href="#"
			icon={CheckCircle}
			iconVariant="boxed"
			title="Ahorrar"
			description="Metas con fecha."
		/>
		<NavMenu.Item
			href="#"
			icon={Users01}
			iconVariant="boxed"
			title="En pareja"
			description="Cuentas compartidas."
			badge={
				<Badge size="sm" color="gray" variant="modern">
					Nuevo
				</Badge>
			}
		/>
		<NavMenu.Item
			href="#"
			icon={<Briefcase01 />}
			iconVariant="boxed"
			title="Autónomos"
			description="Gastos e impuestos."
		/>
	</NavMenu.Section>
);
const empezar = (
	<NavMenu.Section title="Empezar">
		<NavMenu.Item href="#" title="Primeros pasos" />
		<NavMenu.Item href="#" title="Importar el banco" />
		<NavMenu.Item href="#" title="Crear categorías" />
		<NavMenu.Item href="#" title="Exportar" />
	</NavMenu.Section>
);
const novedad = (
	<NavMenu.Card
		media={<Media tone="bg-brand-solid" />}
		title="Ya está aquí el nuevo panel"
		description="Más claro y tres veces más rápido."
		actions={
			<>
				<Button hierarchy="link-gray" size="sm">
					Descartar
				</Button>
				<Button hierarchy="link-color" size="sm">
					Novedades
				</Button>
			</>
		}
	/>
);
const entradas = (
	<NavMenu.Section title="Últimas entradas">
		{[
			[
				"bg-utility-brand-200",
				"La regla del 50/30/20",
				"Reparte tu sueldo en tres partes sin hojas de cálculo.",
			],
			["bg-utility-sky-200", "Gastos hormiga", "Lo que se va sin que lo veas, y cómo pararlo."],
			["bg-utility-pink-200", "Tu primer fondo de emergencia", "Cuánto guardar y dónde tenerlo."],
		].map(([tone, title, text]) => (
			<NavMenu.Card
				key={title}
				href="#"
				layout="horizontal"
				media={<Media tone={tone as string} />}
				title={title}
				description={text}
			/>
		))}
	</NavMenu.Section>
);
const pie = (
	<>
		<span className="text-sm text-tertiary">
			¿Empezamos?{" "}
			<a href="/start/install/" className="font-semibold text-brand-secondary no-underline">
				Crea tu cuenta gratis
			</a>
		</span>
		<span className="flex gap-4">
			<Button hierarchy="link-color" size="sm" iconLeading={<PlayCircle />}>
				Ver la demo
			</Button>
			<Button hierarchy="link-color" size="sm" iconLeading={<MessageChatCircle />}>
				Hablar con ventas
			</Button>
		</span>
	</>
);

const navItems = (panel: HeaderNavPanel): HeaderNavItem[] => [
	{ label: "Producto", panel },
	{ label: "Precios", href: "#" },
	{ label: "Recursos", panel },
	{ label: "Quiénes somos", href: "#" },
];

function Demo({
	menu,
	panel,
	height,
	floating,
	label,
}: {
	menu: HeaderNavMenu;
	panel: HeaderNavPanel;
	height: number;
	floating?: boolean;
	label: ReactNode;
}) {
	return (
		<figure className="m-0 flex flex-col gap-2">
			<figcaption className="text-sm font-medium text-tertiary">{label}</figcaption>
			<ScaledPreview
				width={1280}
				box={[768, Math.round(height * 0.6)]}
				className="rounded-lg bg-secondary"
			>
				<div style={{ height }}>
					<HeaderNav
						brand={marca}
						items={navItems(panel)}
						actions={acciones}
						menu={menu}
						floating={floating}
						previewItem="Recursos"
					/>
				</div>
			</ScaledPreview>
		</figure>
	);
}

/** The header of a public site: panels under their button and full width, each with one open; and on a narrow screen. */
function PublicHeaders() {
	return (
		<>
			<Demo label="Desplegable, simple" menu="dropdown" panel={{ columns: [recursos] }} height={460} />
			<Demo
				label="Desplegable, con tarjeta destacada y flotante"
				menu="dropdown"
				floating
				panel={{ columns: [recursos], aside: novedad, width: "md" }}
				height={500}
			/>
			<Demo
				label="Desplegable, dos columnas con enlaces y pie"
				menu="dropdown"
				panel={{ columns: [empezar, recursos], footer: pie, width: "xl" }}
				height={520}
			/>
			<Demo
				label="A todo el ancho, cuatro columnas con pie"
				menu="full-width"
				panel={{ columns: [producto, usos, recursos, empezar], footer: pie }}
				height={560}
			/>
			<Demo
				label="A todo el ancho, dos columnas con entradas al lado"
				menu="full-width"
				panel={{ columns: [recursos, producto], aside: entradas }}
				height={520}
			/>
			<figure className="m-0 flex flex-col gap-2">
				<figcaption className="text-sm font-medium text-tertiary">Móvil</figcaption>
				<div className="w-[375px] max-w-full rounded-lg bg-secondary">
					<HeaderNav
						brand={marca}
						items={navItems({ columns: [recursos] })}
						actions={acciones}
						mobileActions="menu"
						mobile={{ footerItems: enlacesMovil }}
					/>
				</div>
			</figure>
		</>
	);
}

const headerBrand = (
	<span className="inline-flex items-center gap-2 font-display text-lg font-bold text-primary">
		<AppIcon app="regula" size={32} />
		Regula
	</span>
);

const headerItems: HeaderNavItem[] = [
	{ label: "Inicio", href: "#", icon: HomeLine },
	{
		label: "Panel",
		href: "#",
		icon: BarChart01,
		current: true,
		children: [
			{ label: "Resumen", href: "#", current: true },
			{ label: "Avisos", href: "#", badge: 2 },
			{ label: "Analítica", href: "#" },
			{ label: "Informes guardados", href: "#" },
			{ label: "Informes programados", href: "#" },
		],
	},
	{ label: "Proyectos", href: "#", icon: Inbox01, children: [{ label: "Todos", href: "#" }] },
	{ label: "Tareas", href: "#", icon: CheckCircle, badge: 8 },
	{ label: "Usuarios", href: "#", icon: Users01 },
];

const headerActions = (
	<>
		<Button hierarchy="tertiary" iconOnly={SearchLg} label="Buscar" />
		<Button hierarchy="tertiary" iconOnly={Settings02} label="Ajustes" />
		<Button hierarchy="tertiary" iconOnly={Bell01} label="Avisos" />
	</>
);
const headerAccount = <Dropdown label="Cuenta" items={[{ label: "Perfil" }, { label: "Salir" }]} />;
const headerSearch = <Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} size="sm" />;

/** Una cabecera a 1280px de ancho (la CSS elige escritorio por el ancho de la propia cabecera), encogida a la caja. */
function HeaderPreview({ height, children }: { height: number; children: React.ReactNode }) {
	return (
		<ScaledPreview width={1280} scale={0.6} box={[768, Math.round(height * 0.6)]}>
			{children}
		</ScaledPreview>
	);
}

export function HeaderNavExample() {
	return (
		<div className="flex flex-col gap-4">
			<HeaderPreview height={65}>
				<HeaderNav
					brand={headerBrand}
					items={headerItems}
					actions={headerActions}
					account={headerAccount}
				/>
			</HeaderPreview>
			<HeaderPreview height={65}>
				<HeaderNav
					variant="underline"
					brand={headerBrand}
					items={headerItems}
					actions={headerActions}
					account={headerAccount}
				/>
			</HeaderPreview>
			<HeaderPreview height={129}>
				<HeaderNav
					variant="dual-tier"
					brand={headerBrand}
					items={headerItems}
					search={headerSearch}
					actions={headerActions}
					account={headerAccount}
				/>
			</HeaderPreview>
			<HeaderPreview height={109}>
				<HeaderNav
					variant="tabs"
					brand={headerBrand}
					items={headerItems}
					actions={headerActions}
					account={headerAccount}
				/>
			</HeaderPreview>
			<HeaderPreview height={129}>
				<HeaderNav
					variant="centered"
					brand={headerBrand}
					items={headerItems}
					account={
						<>
							<Button hierarchy="secondary">Entrar</Button>
							<Button>Hazte PRO</Button>
						</>
					}
				/>
			</HeaderPreview>
			<div className="w-[375px] max-w-full overflow-hidden rounded-xl border border-secondary">
				<HeaderNav
					brand={headerBrand}
					items={headerItems}
					search={headerSearch}
					mobile={{
						footerItems: [
							{ label: "Ajustes", href: "#", icon: Settings02 },
							{ label: "Soporte", href: "#", icon: User01 },
						],
						footer: (
							<AvatarLabel initials="AD" name="Arthur Dent" supporting="arthur@example.com" />
						),
					}}
				/>
			</div>
			<PublicHeaders />
		</div>
	);
}
