// Puertos de las vistas previas de superposiciones y avisos de la guía (reference/components/*/preview.html).

import {
	IntegrationClaudeLogo,
	IntegrationFigmaLogo,
	IntegrationGithubLogo,
	IntegrationNextjsLogo,
	IntegrationReactLogo,
	IntegrationTailwindCssLogo,
	IntegrationViteLogo,
	SocialDiscord01Logo,
	SocialNotionLogo,
	SocialSlackLogo,
	SocialSpotifyLogo,
	SocialStripeLogo,
} from "@jotis-me/assets/logos";
import {
	Alert,
	Avatar,
	AvatarLabel,
	Banner,
	Button,
	CopyTooltip,
	EmptyState,
	FeaturedIcon,
	HelpIcon,
	HoverCard,
	Input,
	Modal,
	Notification,
	Popover,
	Select,
	Slideout,
	Tooltip,
	useCopy,
} from "@jotis-me/react";
import {
	Clock,
	Copy01,
	CurrencyEuro,
	HelpCircle,
	Mail01,
	Plus,
	SearchLg,
	ShieldTick,
	Trash01,
	UserPlus01,
	Zap,
} from "@untitledui/icons";
import { stack } from "./actions";

export function ModalExample() {
	return (
		<div style={{ position: "relative", height: 360, borderRadius: 12, overflow: "hidden" }}>
			<Modal
				contained
				icon={Trash01}
				destructive
				title="¿Eliminar este gasto?"
				description="Se borrará también de los informes. No se puede deshacer."
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button destructive>Eliminar</Button>
					</>
				}
			/>
		</div>
	);
}

export function SlideoutExample() {
	return (
		<div
			style={{
				position: "relative",
				height: 500,
				borderRadius: 12,
				overflow: "hidden",
				background: "var(--bg-secondary)",
			}}
		>
			<Slideout
				contained
				title="Alquiler"
				description="Movimiento del 1 de octubre"
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button>Guardar</Button>
					</>
				}
			>
				<Input label="Concepto" defaultValue="Alquiler" />
				<Input label="Importe" defaultValue="650,00" iconTrailing={CurrencyEuro} />
				<Select label="Categoría" options={["Hogar", "Transporte", "Ocio"]} />
			</Slideout>
		</div>
	);
}

export function TooltipExample() {
	return (
		<div
			className="max-sm:overflow-x-auto"
			style={{ display: "flex", gap: 160, padding: "96px 0 0 120px" }}
		>
			<Tooltip title="Esto es un tooltip" open>
				<Button hierarchy="secondary" iconOnly={HelpCircle} label="Ayuda" />
			</Tooltip>
			<Tooltip title="Con texto de apoyo" text="Una frase más para explicar el control." open>
				<Button hierarchy="secondary">Pasa el ratón</Button>
			</Tooltip>
		</div>
	);
}

const helpCell = { display: "flex", justifyContent: "center", alignItems: "center", height: 120 } as const;

export function HelpIconExample() {
	return (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", padding: "8px 0" }}>
			<div style={helpCell}>
				<HelpIcon title="Esto es un tooltip" open />
			</div>
			<div style={helpCell}>
				<HelpIcon title="Esto es un tooltip" open arrow="start" placement="top" />
			</div>
			<div style={helpCell}>
				<HelpIcon title="Esto es un tooltip" open arrow="end" />
			</div>
			<div style={helpCell}>
				<HelpIcon title="Esto es un tooltip" open placement="bottom" />
			</div>
			<div style={{ ...helpCell, justifyContent: "flex-start", paddingLeft: 24 }}>
				<HelpIcon title="Esto es un tooltip" open placement="right" />
			</div>
			<div style={{ ...helpCell, justifyContent: "flex-end", paddingRight: 24 }}>
				<HelpIcon title="Esto es un tooltip" open placement="left" />
			</div>
			<div style={{ ...helpCell, gridColumn: "1 / -1", height: 150, alignItems: "flex-end" }}>
				<HelpIcon
					title="Esto es un tooltip"
					text="Se usan para describir o identificar un elemento y ayudan a entender su significado o su función."
					open
				/>
			</div>
		</div>
	);
}

function CopyButton({ value, children }: { value: string; children: string }) {
	const copy = useCopy();
	return (
		<Button
			hierarchy="secondary"
			size="sm"
			iconLeading={Copy01}
			onClick={(e) => void copy(value, e.currentTarget)}
		>
			{children}
		</Button>
	);
}

export function CopyTooltipExample() {
	return (
		<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
			<CopyButton value="bg-brand-solid">Copiar utilidad</CopyButton>
			<CopyButton value="var(--bg-brand-solid)">Copiar variable</CopyButton>
			<CopyTooltip />
		</div>
	);
}

export function AlertExample() {
	return (
		<div className={stack}>
			<Alert
				color="brand"
				title="Hay una actualización disponible"
				description="La nueva versión mejora la importación de extractos."
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="link-gray">Descartar</Button>
						<Button hierarchy="link-color">Ver cambios</Button>
					</>
				}
			/>
			<Alert
				color="error"
				title="No se pudo sincronizar"
				description="Revisa la conexión con el banco e inténtalo de nuevo."
			/>
			<Alert color="success" title="Copia de seguridad completada" />
		</div>
	);
}

export function NotificationExample() {
	return (
		<div className="flex flex-col items-start gap-6">
			<Notification
				color="success"
				title="Pago registrado"
				description="Has añadido 42,50 € a Suscripciones."
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="link-gray">Deshacer</Button>
						<Button hierarchy="link-color">Ver gasto</Button>
					</>
				}
			/>
			<Notification
				title="Trillian"
				time="Hace 2 min"
				description="He terminado mis notas. Lo revisamos cuando quieras."
				avatar={{ initials: "TR", status: "online" }}
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="link-gray">Descartar</Button>
						<Button hierarchy="link-color">Responder</Button>
					</>
				}
			/>
			<Notification
				title="Subiendo «web-final-06.fig»"
				description="Espera mientras subimos el archivo."
				progress={60}
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="link-gray">Cancelar</Button>
						<Button hierarchy="link-color">Subir otro</Button>
					</>
				}
			/>
			<Notification
				title="Nueva versión de Regula"
				description="Los presupuestos y las exportaciones cargan más rápido."
				image={
					<div className="flex size-full items-center justify-center bg-brand-secondary">
						<FeaturedIcon icon={Zap} color="brand" size="lg" />
					</div>
				}
				onClose={() => {}}
				actions={
					<>
						<Button hierarchy="link-gray">Descartar</Button>
						<Button hierarchy="link-color">Novedades</Button>
					</>
				}
			/>
		</div>
	);
}

export function BannerExample() {
	return (
		<div className={stack}>
			<Banner
				icon={Zap}
				title="Nueva versión de Regula."
				description="Ahora con presupuestos compartidos."
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Más tarde
						</Button>
						<Button size="sm">Ver novedades</Button>
					</>
				}
				onClose={() => {}}
			/>
			<Banner
				theme="brand"
				icon={ShieldTick}
				title="Activa la verificación en dos pasos."
				description="Tarda un minuto."
				actions={
					<Button hierarchy="secondary" size="sm">
						Activar
					</Button>
				}
				onClose={() => {}}
			/>
			<Banner
				icon={Mail01}
				title="Resumen semanal por correo."
				description="Un correo los lunes, nada más."
				email={{ buttonLabel: "Suscribirme", hint: "Puedes darte de baja cuando quieras." }}
				onClose={() => {}}
			/>
			<Banner
				theme="brand"
				icon={Clock}
				title="Fin de la beta."
				description="Exporta tus datos antes del cierre."
				countdown={new Date(2026, 10, 1, 12, 0, 0)}
				now={new Date(2026, 9, 29, 9, 30, 15)}
				actions={
					<Button hierarchy="secondary" size="sm">
						Exportar
					</Button>
				}
			/>
			<Banner
				slim
				title="Mantenimiento programado el domingo a las 03:00."
				description="Duración estimada: 2 horas."
				onClose={() => {}}
			/>
			<div style={{ margin: "0 -16px" }}>
				<Banner
					variant="full"
					theme="brand"
					slim
					title="Estás viendo datos de ejemplo."
					description="Conecta tu banco para ver los tuyos."
					onClose={() => {}}
				/>
			</div>
		</div>
	);
}

/** Avatares de iniciales para las cabeceras de usuarios: en una app pueden ser fotos; aquí no, para no cargar peso. */
const PEOPLE = ["OR", "PB", "LS", "DW", "CW", "NC", "DG", "AM", "KL", "ZB"].map((i) => (
	<Avatar key={i} initials={i} size="md" />
));
const LOGOS = [
	IntegrationReactLogo,
	IntegrationNextjsLogo,
	IntegrationViteLogo,
	IntegrationTailwindCssLogo,
	IntegrationGithubLogo,
	IntegrationFigmaLogo,
	IntegrationClaudeLogo,
	SocialSlackLogo,
	SocialNotionLogo,
	SocialStripeLogo,
	SocialSpotifyLogo,
	SocialDiscord01Logo,
].map((Logo) => <Logo key={Logo.name} size={24} />);

export function EmptyStateExample() {
	const card = "rounded-xl shadow-[inset_0_0_0_1px_var(--border-secondary)] overflow-hidden";
	return (
		<div className="flex flex-col gap-6">
			<EmptyState
				icon={SearchLg}
				title="Sin resultados"
				description="Ningún movimiento coincide con «León». Prueba con otro término o quita filtros."
				actions={
					<>
						<Button hierarchy="secondary">Limpiar búsqueda</Button>
						<Button iconLeading={Plus}>Nuevo movimiento</Button>
					</>
				}
			/>
			<div className="grid grid-cols-2 gap-4">
				<EmptyState
					className={card}
					media="illustration"
					illustration="cloud"
					title="Sin proyectos"
					description="Ningún proyecto coincide con tu búsqueda."
				/>
				<EmptyState
					className={card}
					media="illustration"
					illustration="box"
					title="Aún no hay archivos"
					description="Arrastra aquí tus extractos para importarlos."
				/>
				<EmptyState
					className={card}
					media="illustration"
					illustration="documents"
					title="Sin documentos"
					description="Sube facturas o recibos para tenerlos a mano."
				/>
				<EmptyState
					className={card}
					media="illustration"
					illustration="credit-card"
					title="Sin tarjetas"
					description="Añade una tarjeta para pagar tus suscripciones."
				/>
				<EmptyState
					className={card}
					media="file"
					title="Sin archivos"
					description="Esta carpeta está vacía."
				/>
				<EmptyState
					className={card}
					media="folder"
					title="Sin carpetas"
					description="Crea una carpeta para ordenar tus gastos."
				/>
				<EmptyState
					className={card}
					media="folder-glass"
					title="Sin resultados"
					description="Ninguna carpeta se llama así."
				/>
				<EmptyState
					className={card}
					media="users-radius"
					items={PEOPLE}
					title="Sin usuarios"
					description="Nadie coincide con tu búsqueda."
				/>
				<EmptyState
					className={card}
					media="users-row"
					icon={UserPlus01}
					items={PEOPLE}
					title="Invita a tu equipo"
					description="Añade a las personas con las que compartes gastos."
				/>
				<EmptyState
					className={card}
					media="integrations"
					items={LOGOS}
					title="Sin integraciones"
					description="Conecta tus herramientas para traer los datos."
				/>
			</div>
		</div>
	);
}

export function ToastProviderExample() {
	// The region as ToastProvider leaves it after three show() calls. The capture does not wait for hydration and the
	// provider only fills on the client, so the notices are painted here; the provider itself is tested in the package.
	return (
		<section aria-label="Avisos" className="flex flex-col items-end gap-3">
			<Notification
				color="success"
				title="Pago registrado"
				description="Has añadido 42,50 € a Suscripciones."
				onClose={() => {}}
			/>
			<Notification
				color="error"
				title="No se pudo enviar el recibo"
				description="Revisa la conexión y vuelve a probar."
				onClose={() => {}}
			/>
			<Notification title="Cambios guardados" onClose={() => {}} />
		</section>
	);
}

export function PopoverExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-y-64">
			<Popover
				contained
				trigger={<Button hierarchy="secondary">Compartir</Button>}
				title="Compartir el informe"
			>
				Quien tenga el enlace podrá verlo.
				<div className="mt-4 flex flex-col gap-4">
					<Input label="Correo" type="email" placeholder="tu@jotis.me" />
					<Button>Invitar</Button>
				</div>
			</Popover>
			<Popover
				contained
				width={260}
				aria-label="Qué significa"
				trigger={<Button hierarchy="tertiary" iconOnly={HelpCircle} label="Ayuda" />}
			>
				Los gastos sin categoría van en «Otros».
			</Popover>
		</div>
	);
}

export function HoverCardExample() {
	return (
		<HoverCard
			open
			content={
				<>
					<AvatarLabel initials="AD" name="Arthur Dent" supporting="Diseño de producto" />
					<p className="mt-3">Lleva los informes y la app del móvil.</p>
				</>
			}
		>
			<a href="#arthur" className="font-semibold text-brand-secondary">
				Arthur Dent
			</a>
		</HoverCard>
	);
}
