// Ports of the guide's layout previews (reference/components/*/preview.html).
// `jm-stack` = column with gap 16 (here with the gap that each preview sets).

import { PaymentVisaMd } from "@jotis-me/assets/payments";
import {
	AppIcon,
	Avatar,
	Badge,
	Button,
	ButtonGroup,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	CardImage,
	Container,
	ContentDivider,
	Disclosure,
	Dropdown,
	InlineCTA,
	Input,
	LinkCard,
	PageHeader,
	Pager,
	Pagination,
	RegulaLinks,
	RegulaMessages,
	SectionFooter,
	SectionHeader,
	SectionLabel,
	Tabs,
} from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import {
	ArrowLeft,
	ArrowRight,
	DotsVertical,
	HomeLine,
	Plus,
	SearchLg,
	Stars02,
	UploadCloud02,
	Zap,
} from "@untitledui/icons";
import { PHOTOS } from "../photos";

const migas = [
	{ label: "Inicio", icon: HomeLine, href: "/" },
	{ label: "Ajustes", href: "/" },
	{ label: "Equipo" },
];
const accionesPerfil = (
	<>
		<Button hierarchy="secondary" size="sm">
			Compartir
		</Button>
		<Button size="sm">Editar perfil</Button>
	</>
);
const fotoGrande = <Avatar size="2xl" initials="AD" badge="verified" />;

export function PageHeaderExample() {
	return (
		<div className="flex flex-col gap-12">
			<PageHeaderClasica />
			<PageHeader
				breadcrumbs={migas}
				back={{ href: "/" }}
				avatar={<Avatar size="md" initials="AD" />}
				title="Arthur Dent"
				description="arthur@example.com"
				actions={accionesPerfil}
			/>
			<PageHeader
				banner
				breadcrumbs={migas}
				title="Equipo"
				description="Gestiona tu equipo y sus permisos."
				actions={accionesPerfil}
			/>
			<PageHeader
				banner
				avatar={fotoGrande}
				breadcrumbs={migas}
				title="Arthur Dent"
				description="arthur@example.com"
				actions={accionesPerfil}
			/>
			<PageHeader
				banner
				centered
				avatar={fotoGrande}
				title="Arthur Dent"
				description="arthur@example.com"
				actions={accionesPerfil}
			/>
			<div style={{ width: 375, maxWidth: "100%" }}>
				<PageHeader
					banner
					avatar={fotoGrande}
					breadcrumbs={migas}
					back={{ href: "/" }}
					title="Arthur Dent"
					description="arthur@example.com"
					actions={accionesPerfil}
				/>
			</div>
		</div>
	);
}

function PageHeaderClasica() {
	return (
		<PageHeader
			breadcrumbs={[{ label: "Inicio", icon: HomeLine }, { label: "Regula" }]}
			title="Gastos"
			description="Controla lo que entra y lo que sale."
			actions={
				<>
					<Button hierarchy="secondary" iconLeading={UploadCloud02}>
						Importar
					</Button>
					<Button iconLeading={Plus}>Nuevo gasto</Button>
				</>
			}
		/>
	);
}

export function CardHeaderExample() {
	return (
		<Card>
			<CardHeader
				title="Suscripciones"
				badge="12 activas"
				description="Pagos recurrentes de este mes."
				menu
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Exportar
						</Button>
						<Button size="sm" iconLeading={Plus}>
							Añadir
						</Button>
					</>
				}
			/>
			<CardBody>
				<p className="m-0 text-sm text-tertiary">Este mes se van 84,20 €.</p>
			</CardBody>
		</Card>
	);
}

/** The image follows the corners of the card, and is cropped to fill its place. */
export function CardImageExample() {
	return (
		<Card className="max-w-80">
			<CardImage>
				<img src={PHOTOS[0]?.src} alt={PHOTOS[0]?.alt} />
			</CardImage>
			<CardHeader title="Paseo al amanecer" description="Lunes, a las 7:40." divider={false} />
		</Card>
	);
}

export function CardBodyExample() {
	return (
		<Card className="max-w-80">
			<CardHeader title="Copia de seguridad" />
			<CardBody>
				<p className="m-0 text-sm text-tertiary">La última, hoy a las 09:30.</p>
			</CardBody>
		</Card>
	);
}

/** With texts of different length, both footers stay at the same height. */
export function CardFooterExample() {
	return (
		<div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
			<Card>
				<CardBody>
					<p className="m-0 text-sm text-tertiary">Hay una factura sin pagar desde el lunes.</p>
				</CardBody>
				<CardFooter
					start={<Button hierarchy="link-gray">Ver la factura</Button>}
					actions={<Button size="sm">Pagar</Button>}
				/>
			</Card>
			<Card>
				<CardBody>
					<p className="m-0 text-sm text-tertiary">
						Tu plan se renueva el viernes. Si cambias ahora, este mes pagas solo la diferencia y
						el siguiente ya entero.
					</p>
				</CardBody>
				<CardFooter actions={<Button size="sm">Cambiar de plan</Button>} />
			</Card>
		</div>
	);
}

/** With all its parts, on its own, and two small ones as in the column of a board. */
export function CardExample() {
	return (
		<div className="grid grid-cols-2 items-start gap-4 max-sm:grid-cols-1">
			<Card>
				<CardImage>
					<img src={PHOTOS[1]?.src} alt={PHOTOS[1]?.alt} />
				</CardImage>
				<CardHeader
					title="Refugio de la sierra"
					description="Hasta 12 personas"
					menu={
						<Dropdown
							trigger={
								<Button
									hierarchy="tertiary"
									size="sm"
									iconOnly={DotsVertical}
									label="Opciones del refugio"
								/>
							}
							items={[
								{ value: "compartir", label: "Compartir" },
								{ value: "ocultar", label: "Ocultar" },
							]}
						/>
					}
					divider={false}
				/>
				<CardBody>
					<p className="m-0 text-sm text-tertiary">Libre del viernes al domingo.</p>
				</CardBody>
				<CardFooter actions={<Button size="sm">Reservar</Button>} />
			</Card>
			<ul className="m-0 flex list-none flex-col gap-3 p-0">
				<Card as="li" size="sm" className="flex flex-col gap-1">
					<span className="text-sm font-semibold">Revisar la portada</span>
					<span className="text-sm text-tertiary">Mañana</span>
				</Card>
				<Card as="li" size="sm" className="flex flex-col gap-1">
					<span className="text-sm font-semibold">Enviar la factura de diciembre</span>
					<span className="text-sm text-tertiary">Viernes</span>
				</Card>
			</ul>
			<Card>
				<p className="m-0 text-md font-semibold">Copia de seguridad</p>
				<p className="m-0 mt-1 text-sm text-tertiary">La última, hoy a las 09:30.</p>
			</Card>
		</div>
	);
}

/** Two rows of a settings page: the label on the left and the fields on the right, in `sm` and in `md`. */
export function SectionLabelExample() {
	const field = (label: string, value: string) => <Input label={label} defaultValue={value} />;
	return (
		<div className="flex max-w-[720px] flex-col gap-8">
			<div className="grid grid-cols-[280px_1fr] gap-8 max-sm:grid-cols-1">
				<SectionLabel
					title="Equipo"
					required
					help="Quién puede ver y editar el proyecto."
					description="Gestiona quién entra y con qué permisos."
					actions={
						<>
							<Button hierarchy="link-gray" size="sm">
								Ver todos
							</Button>
							<Button hierarchy="link-color" size="sm">
								Invitar
							</Button>
						</>
					}
				/>
				<div className="flex flex-col gap-4">
					{field("Responsable", "Arthur Dent")}
					{field("Correo del equipo", "equipo@jotis.me")}
				</div>
			</div>
			<div className="grid grid-cols-[280px_1fr] gap-8 max-sm:grid-cols-1">
				<SectionLabel size="md" title="Facturación" description="Datos para tus facturas." />
				<div className="flex flex-col gap-4">{field("Razón social", "Jotis S. L.")}</div>
			</div>
		</div>
	);
}

export function SectionHeaderExample() {
	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
			<SectionHeader
				title="Contactos"
				description="Personas y empresas con las que tratas."
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Importar
						</Button>
						<Button size="sm" iconLeading={Plus}>
							Nuevo contacto
						</Button>
					</>
				}
			/>
			<SectionHeader
				size="sm"
				title="Preferencias"
				description="Se aplican a todas las apps de la suite."
				divider={false}
			/>
			<SectionHeader
				title="Miembros del equipo"
				description="Gestiona tu equipo y sus permisos."
				search={<Input size="sm" iconLeading={SearchLg} aria-label="Buscar" placeholder="Buscar" />}
			/>
			<SectionHeader
				title="Miembros del equipo"
				description="Gestiona tu equipo y sus permisos."
				actions={<ButtonGroup size="sm" aria-label="Periodo" defaultValue="12m" items={periodos} />}
				menu={menuSeccion}
			/>
			<SectionHeader
				title="Miembros del equipo"
				description="Gestiona tu equipo y sus permisos."
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Secundaria
						</Button>
						<Button size="sm">Principal</Button>
					</>
				}
				menu={menuSeccion}
				tabs={<Tabs variant="button-border" aria-label="Secciones de ajustes" items={pestañas} />}
			/>
			<div style={{ width: 375, maxWidth: "100%" }}>
				<SectionHeader
					title="Miembros del equipo"
					description="Gestiona tu equipo y sus permisos."
					actions={
						<ButtonGroup
							size="sm"
							aria-label="Periodo en móvil"
							defaultValue="12m"
							items={periodos}
						/>
					}
					menu={menuSeccion}
				/>
			</div>
			<SectionHeader
				size="lg"
				title="Así queda tu mes"
				description="Lo que has gastado, lo que falta por pagar y lo que te queda."
				divider={false}
			/>
		</div>
	);
}

const periodos = [
	{ value: "12m", label: "12 meses" },
	{ value: "30d", label: "30 días" },
	{ value: "7d", label: "7 días" },
];
const pestañas = [
	{ id: "datos", label: "Mis datos" },
	{ id: "perfil", label: "Perfil" },
	{ id: "contrasena", label: "Contraseña" },
	{ id: "equipo", label: "Equipo" },
	{ id: "plan", label: "Plan" },
];
const menuSeccion = <Button hierarchy="tertiary" size="sm" iconOnly={DotsVertical} label="Más opciones" />;

export function SectionFooterExample() {
	return (
		<SectionFooter
			start={<Button hierarchy="link-gray">Ver ayuda</Button>}
			actions={
				<>
					<Button hierarchy="secondary" size="sm">
						Cancelar
					</Button>
					<Button size="sm">Guardar cambios</Button>
				</>
			}
		/>
	);
}

export function ContentDividerExample() {
	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
			<ContentDivider />
			<ContentDivider label="o continúa con" />
			<ContentDivider label="Octubre 2026" heading />
			<ContentDivider>
				<Button hierarchy="secondary" size="sm" iconLeading={Plus}>
					Cargar más
				</Button>
			</ContentDivider>
			<ContentDivider variant="fill" label="Pendientes" />
			<ContentDivider>
				<Button hierarchy="secondary" size="sm">
					Añadir
				</Button>
			</ContentDivider>
			<ContentDivider variant="dual">
				<ButtonGroup
					size="sm"
					aria-label="Mover"
					items={[
						{ value: "anterior", iconOnly: ArrowLeft, label: "Anterior" },
						{ value: "nuevo", iconOnly: Plus, label: "Nuevo" },
						{ value: "siguiente", iconOnly: ArrowRight, label: "Siguiente" },
					]}
				/>
			</ContentDivider>
			<ContentDivider variant="fill">
				<ButtonGroup
					size="sm"
					aria-label="Filtro"
					defaultValue="todo"
					items={[
						{ value: "todo", label: "Ver todo" },
						{ value: "activos", label: "Activos" },
						{ value: "inactivos", label: "Inactivos" },
					]}
				/>
			</ContentDivider>
			<ContentDivider>
				<Button hierarchy="secondary" size="sm" iconOnly={Plus} label="Añadir elemento" />
			</ContentDivider>
		</div>
	);
}

const ahoraNo = (
	<Button hierarchy="secondary" size="sm">
		Ahora no
	</Button>
);
const novedades = {
	title: "Acabamos de publicar novedades",
	description: "El panel nuevo carga más rápido y se lee mejor.",
};
const portada = (
	<div className="flex size-full min-h-40 items-center justify-center bg-brand-solid">
		<AppIcon app="regula" size={64} />
	</div>
);

function InlineCTATipos() {
	return (
		<>
			<InlineCTA
				type="image"
				{...novedades}
				image={portada}
				actions={
					<>
						{ahoraNo}
						<Button size="sm">Novedades</Button>
					</>
				}
			/>
			<InlineCTA
				type="actions"
				{...novedades}
				actions={
					<>
						{ahoraNo}
						<Button size="sm">Novedades</Button>
					</>
				}
			/>
			<InlineCTA type="email" {...novedades} />
			<InlineCTA
				type="change-plan"
				title="Cambia de plan"
				description="Precios flexibles que crecen contigo."
				plan={{
					name: "Plan básico",
					icon: Zap,
					price: "10 €",
					period: "al mes",
					description: "Hasta 10 usuarios, 20 GB por persona y todas las funciones.",
				}}
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Saber más
						</Button>
						<Button size="sm">Mejorar plan</Button>
					</>
				}
			/>
			<InlineCTA
				type="upgrade-plan"
				title="Mejora tu plan"
				description="¿Necesitas más espacio? Mejora tu plan hoy."
				features={[
					{ title: "10 usuarios", description: "Hasta 10 personas en el equipo." },
					{ title: "20 GB", description: "20 GB por persona." },
					{ title: "Todas las funciones", description: "Funciones avanzadas y analítica." },
				]}
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Todos los planes
						</Button>
						<Button size="sm">Mejorar plan</Button>
					</>
				}
			/>
			<InlineCTA
				type="payment-method"
				title="Método de pago"
				description="Cambia cómo pagas tu plan."
				payment={{
					logo: <PaymentVisaMd />,
					label: "Visa terminada en 1234",
					expiry: "Caduca el 06/2028",
					email: "pagos@jotis.me",
				}}
				actions={
					<Button hierarchy="secondary" size="sm">
						Editar
					</Button>
				}
			/>
			<InlineCTA
				type="receipt"
				title="Tu último recibo ya está disponible"
				description="Descarga el recibo de enero de 2027."
				file={{ name: "Recibo_enero_2027.pdf", size: "200 KB", icon: <FileIcon type="pdf" /> }}
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Descargar
						</Button>
						<Button size="sm">Ver</Button>
					</>
				}
			/>
		</>
	);
}

export function InlineCTAExample() {
	return (
		<div className="flex flex-col gap-6">
			<InlineCTA
				icon={Stars02}
				title="Conecta tu banco"
				description="Importa los movimientos cada día sin subir extractos a mano."
				actions={
					<>
						<Button hierarchy="secondary" size="sm">
							Ahora no
						</Button>
						<Button size="sm">Conectar</Button>
					</>
				}
			/>
			<InlineCTATipos />
			<div className="flex flex-col gap-6" style={{ width: 360, maxWidth: "100%" }}>
				<InlineCTA
					type="image"
					{...novedades}
					image={portada}
					actions={
						<>
							{ahoraNo}
							<Button size="sm">Novedades</Button>
						</>
					}
				/>
				<InlineCTA type="email" {...novedades} />
			</div>
		</div>
	);
}

const sample = (
	<div className="flex h-28 items-center justify-center bg-secondary">
		<Button size="sm">Nuevo gasto</Button>
	</div>
);

export function DisclosureExample() {
	return (
		<div className="flex max-w-[420px] flex-col">
			<Disclosure title="Iconos" aside={<Badge color="brand">3 props</Badge>} defaultOpen>
				<ul className="m-0 list-none space-y-1 p-0">
					<li>icon</li>
					<li>iconLeading</li>
					<li>iconTrailing</li>
				</ul>
			</Disclosure>
			<Disclosure title="Tamaño" size="sm" aside="2 props">
				Dos props.
			</Disclosure>
			<Disclosure title="Sin raya" divider={false}>
				Un bloque suelto, sin raya inferior.
			</Disclosure>
		</div>
	);
}

export function LinkCardExample() {
	return (
		<div className="grid max-w-[640px] grid-cols-2 gap-4">
			<LinkCard
				href="#"
				title="Button"
				description="La acción de la pantalla, en cinco jerarquías y cinco tamaños."
				preview={sample}
			/>
			<LinkCard href="#" title="Sin vista previa" description="Solo el título y una línea de apoyo." />
		</div>
	);
}

export function RegulaMessagesExample() {
	return (
		<div className="flex w-full flex-col gap-8">
			<Pagination variant="page-default" total={3} />
			<RegulaMessages messages={{ previous: "Previous", next: "Next" }}>
				<Pagination variant="page-default" total={3} />
			</RegulaMessages>
		</div>
	);
}

export function RegulaLinksExample() {
	return (
		<RegulaLinks link={(props) => <a {...props} />}>
			<Pager
				className="w-full"
				previous={{ href: "#gastos", label: "Gastos" }}
				next={{ href: "#recibos", label: "Recibos" }}
			/>
		</RegulaLinks>
	);
}

export function ContainerExample() {
	// The striped band is the page; the solid box is the container's content, 16px in from each side below lg
	return (
		<div className="w-full rounded-xl bg-secondary py-6 shadow-[inset_0_0_0_1px_var(--border-secondary)]">
			<Container>
				<div className="rounded-lg bg-primary p-4 text-sm text-secondary shadow-[inset_0_0_0_1px_var(--border-primary)]">
					Contenido de la página, alineado a la columna del contenedor.
				</div>
			</Container>
		</div>
	);
}
