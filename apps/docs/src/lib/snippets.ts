// Code snippets of each component page. They are written once (the usage JSX) and wrapped for Next.js (server page) and
// for Astro (with `client:load` if the component is interactive).

import { catalogComponents } from "./catalog";
import { astroPage, crossesAstro, isLive } from "./client-code";
import { takeOut } from "./constants";
import type { Lang } from "./i18n";
import type { PropRow } from "./props";
import { constantTypes } from "./types";

const usage: Record<string, string> = {
	Button: `<Button iconLeading={Plus}>Nuevo gasto</Button>
<Button hierarchy="secondary" href="/ajustes">Ajustes</Button>`,
	ButtonGroup: `<ButtonGroup
	aria-label="Periodo"
	defaultValue="7d"
	items={[
		{ value: "30d", label: "30 días" },
		{ value: "7d", label: "7 días" },
		{ value: "24h", label: "24 horas", icon: Clock },
	]}
/>`,
	ToggleButton: `<ToggleButton iconLeading={Pin01} selected={fijada} onChange={setFijada}>Fijar</ToggleButton>`,
	Popover: `<Popover trigger={<Button hierarchy="secondary">Compartir</Button>} title="Compartir el informe">
	<Input label="Correo" type="email" />
</Popover>`,
	HoverCard: `<HoverCard content={<AvatarLabel initials="AD" name="Arthur Dent" supporting="Diseño" />}>
	<a href="/equipo/arthur/">Arthur Dent</a>
</HoverCard>`,
	Autocomplete: `<Autocomplete type="email" label="Correo" name="email" />`,
	FieldGroup: `<FieldGroup label="Avisos" error="Elige al menos uno.">
	<Checkbox name="avisos" value="correo" label="Correo" />
	<Checkbox name="avisos" value="movil" label="Móvil" />
</FieldGroup>`,
	DataList: `<DataList
	items={[
		{ label: "Plan", value: "Pro" },
		{ label: "Próximo cobro", value: "3 ene 2027" },
	]}
/>`,
	ImageViewer: `<ImageViewer
	open={abierto}
	onClose={() => setAbierto(false)}
	images={[{ src: "/fotos/puerto.jpg", alt: "El puerto al amanecer" }]}
/>`,
	SkipLink: `<body>
	<SkipLink />
	<header>…</header>
	<main id="contenido">…</main>
</body>`,
	FileAttachment: `<FileAttachment name="Recibo de enero.pdf" detail="200 KB" href="/recibos/enero.pdf" />`,
	QRCode: `<QRCode value="https://regula.jotis.me" label="QR para abrir Regula" />`,
	AppStoreBadge: `<AppStoreBadge store="app-store" href="https://apps.apple.com/app/id1" logo={<StoreAppStoreLogo />} />`,
	SocialButton: `<SocialButton provider="google" variant="gray" logo={<SocialGoogleLogoGray />} />`,
	SocialButtonGroup: `<SocialButtonGroup label="Entrar con">
	<SocialButton provider="google" variant="color" logo={<SocialGoogleLogo />} />
	<SocialButton provider="apple" variant="color" logo={<SocialAppleLogoGray />} />
</SocialButtonGroup>`,
	CloseButton: `<CloseButton label="Cerrar aviso" />`,
	ButtonUtility: `<ButtonUtility icon={Copy01} label="Copiar enlace" onClick={() => console.log("Copiar")} />`,
	Badge: `<Badge color="success">Pagado</Badge>
<Badge variant="modern" color="success" dot>En línea</Badge>`,
	BadgeGroup: `<BadgeGroup badge="Nuevo" href="/novedades/">
	Hemos publicado los estados vacíos
</BadgeGroup>`,
	Tag: `<Tag size="md" count={5}>Facturas</Tag>`,
	Kbd: `<Kbd variant="field">Ctrl K</Kbd>`,
	IconTile: `<IconTile icon={Mail01} label="Mail01" selected onSelect={() => console.log("Mail01")} />`,
	TokenSwatch: `<TokenSwatch
	name="text-primary"
	light="#18181b"
	dark="#fafafa"
	utility="text-primary"
/>
<CopyTooltip copyAttribute="data-copy" />`,
	Avatar: `<Avatar initials="AD" alt="Arthur Dent" status="online" />`,
	AvatarGroup: `<AvatarGroup max={3} items={[{ initials: "AB" }, { initials: "CD" }, { initials: "EF" }, { initials: "GH" }]} />`,
	Rating: `<Rating value={4.5} />`,
	RatingBadge: `<RatingBadge title="Mejor herramienta de diseño" supporting="2.000+ reseñas" />`,
	CheckIcon: `<CheckIcon variant="filled" color="success" size="md" />`,
	CheckItem: `<ul>
	<CheckItem>Hasta 10 usuarios</CheckItem>
	<CheckItem>20 GB por persona</CheckItem>
</ul>`,
	AvatarProfilePhoto: `<AvatarProfilePhoto size="lg" src="/fotos/arthur.jpg" alt="Arthur Dent" verified />`,
	AvatarLabel: `<AvatarLabel initials="AD" name="Responsable de seguridad" supporting="admin@jotis.me" />`,
	FeaturedIcon: `<FeaturedIcon icon={AlertCircle} color="error" />`,
	Spinner: `<Spinner label="Importando extracto…" />`,
	Skeleton: `<Skeleton circle width={40} height={40} />
<Skeleton lines={3} />`,
	ProgressBar: `<ProgressBar value={62} aria-label="Presupuesto usado" />`,
	ProgressSteps: `<ProgressSteps
	aria-label="Alta"
	current={1}
	steps={[
		{ title: "Tus datos", description: "Nombre y correo" },
		{ title: "Tu empresa", description: "Web y ubicación" },
		{ title: "Tu equipo", description: "Empieza a colaborar" },
	]}
/>

<ProgressSteps
	aria-label="Alta"
	current={paso}
	onChange={setPaso}
	steps={[
		{ title: "Tus datos", description: "Nombre y correo" },
		{ title: "Tu empresa", description: "Web y ubicación" },
		{ title: "Tu equipo", description: "Empieza a colaborar" },
	]}
>
	{(i) => <p>Contenido del paso {i + 1}</p>}
</ProgressSteps>`,
	ProgressCircle: `<ProgressCircle value={40} label="Usuarios activos" />
<ProgressCircle value={40} shape="half" size="sm" label="Usuarios activos" />`,
	AppIcon: `<AppIcon app="regula" size={48} />`,
	Input: `<Input label="Correo" type="email" iconLeading={Mail01} placeholder="tu@jotis.me" required />`,
	NumberInput: `<NumberInput label="Invitados" defaultValue={2} min={1} max={12} />`,
	TagInput: `<TagInput label="Etiquetas" defaultValue={["diseño", "código"]} onChange={(valor) => console.log(valor)} />`,
	VerificationCodeInput: `<VerificationCodeInput label="Código de verificación" onComplete={(code) => console.log(code)} />`,
	Textarea: `<Textarea label="Descripción" hint="Máximo 300 caracteres." />`,
	Select: `<Select label="Categoría" placeholder="Elige una" options={["Casa", "Coche", "Ocio"]} />`,
	MultiSelect: `<MultiSelect
	label="Equipos"
	placeholder="Elige equipos"
	options={[
		{ value: "ing", label: "Ingeniería", supporting: "12 usuarios" },
		{ value: "dis", label: "Diseño", supporting: "10 usuarios" },
	]}
	onChange={(valor) => console.log(valor)}
/>`,
	Checkbox: `<Checkbox label="Recordarme" hint="Mantén la sesión 30 días." />`,
	Radio: `<Radio name="plan" value="mensual" label="Mensual" defaultChecked />
<Radio name="plan" value="anual" label="Anual" />`,
	RadioGroup: `<RadioGroup
	aria-label="Plan"
	defaultValue="mensual"
	options={[
		{ value: "mensual", label: "Mensual" },
		{ value: "anual", label: "Anual", hint: "Dos meses gratis" },
	]}
/>`,
	Toggle: `<Toggle label="Avisos por correo" defaultChecked />`,
	Slider: `<Slider aria-label="Presupuesto" defaultValue={40} />`,
	FileUpload: `<FileUpload accept=".csv" hint="CSV (máx. 10 MB)" onFiles={(files) => console.log(files)} />`,
	DatePicker: `// En un formulario: se escribe o se elige, y envía nacimiento=1989-03-14
<DatePicker label="Fecha de nacimiento" name="nacimiento" max={new Date()} required />

// Con una hora libre: envía empieza=2028-04-16T10:30
<DatePicker label="Empieza" name="empieza" time />

// Rango, para filtrar
<DatePicker
	range
	presets={[{ label: "Este mes", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) }]}
	onApply={({ start, end }) => console.log(start, end)}
/>

// Horas disponibles y modal: onApply recibe start con la hora puesta y time ("10:30")
<DatePicker
	presentation="modal"
	times={["09:00", "09:30", "10:00", "10:30"]}
	onApply={({ start, time }) => console.log(start, time)}
/>

// Reservar mesa: cerrado los lunes, y las horas de cada día con las completas a la vista
<DatePicker
	inline
	unavailable={(day) => day.getDay() === 1}
	times={(day) => [
		"13:30",
		{ time: "14:30", disabled: day?.getDay() === 6, note: day?.getDay() === 6 ? "Completa" : undefined },
	]}
	onApply={({ start, time }) => console.log(start, time)}
/>`,
	ColorPickerDropdown: `<ColorPickerDropdown trigger="swatch-button" defaultValue="#7f56d9" onChange={(hex) => console.log(hex)} />`,
	ColorPicker: `<ColorPicker defaultValue="#4f39f6" swatches={["#4f39f6", "#00a63e"]} onChange={(hex) => console.log(hex)} />

// Tipos del Figma: el panel de pestañas, con modelo de color, opacidad y degradado
<ColorPicker
	type="solid"
	defaultModel="hsl"
	onChange={(hex, opacidad) => console.log(hex, opacidad)}
	onGradientChange={(paradas) => console.log(paradas)}
	onImageChange={(archivo) => console.log(archivo)}
/>`,
	TextEditor: `<TextEditor label="Notas" maxLength={500} onChange={(html) => console.log(html)} />`,
	MessageInput: `<MessageInput placeholder="Pregunta a Regula…" onSend={(texto) => console.log(texto)} />

// Con adjuntos: se puede enviar sin texto
<MessageInput
	attachments={<Tag>presupuesto.pdf</Tag>}
	onSend={(texto) => console.log(texto)}
/>`,
	Tabs: `<Tabs
	aria-label="Secciones"
	items={[
		{ id: "resumen", label: "Resumen" },
		{ id: "movimientos", label: "Movimientos", count: 12 },
	]}
	onChange={(id) => console.log(id)}
/>

// Con href en todos los elementos, enlaces en lugar de pestañas (índice de la página)
<Tabs
	aria-label="En esta página"
	orientation="vertical"
	variant="line"
	defaultValue="uso"
	items={[
		{ id: "uso", label: "Uso", href: "#uso" },
		{ id: "props", label: "Props", href: "#props" },
	]}
/>`,
	Breadcrumbs: `<Breadcrumbs
	items={[
		{ label: "Inicio", icon: HomeLine, href: "/" },
		{ label: "Regula", href: "/regula/" },
		{ label: "Gastos de octubre" },
	]}
/>

// Variantes del Figma: divider "slash", variant "text-line" | "button" | "account"
<Breadcrumbs
	variant="account"
	divider="slash"
	items={[
		{ label: "Regula", avatar: <AppIcon app="regula" size={24} /> },
		{
			label: "Cuenta",
			menu: (
				<Dropdown
					variant="account-breadcrumb"
					items={[{ accounts: true }]}
					accounts={[{ value: "casa", name: "Casa" }, { value: "trabajo", name: "Trabajo" }]}
					onAccountChange={(cuenta) => console.log(cuenta)}
					aria-label="Cuenta"
				/>
			),
		},
		{ label: "Ajustes", href: "/ajustes/" },
	]}
/>`,
	PaginationDots: `<PaginationDots total={5} current={pagina} onChange={setPagina} variant="line" aria-label="Diapositivas" />`,
	Pagination: `<Pagination total={10} page={pagina} onChange={setPagina} />

// Variantes del Figma: variant, shape, align y tamaño de página
<Pagination variant="card-minimal" align="right" total={10} pageSizes={[10, 20, 50]} onPageSizeChange={(filas) => console.log(filas)} />
<Pagination variant="card-advanced" total={24} />
<Pagination variant="card-button-group" shape="circle" total={10} />`,
	Pager: `<Pager
	previous={{ href: "/components/badge/", label: "Badge" }}
	next={{ href: "/components/button/", label: "Button" }}
/>`,
	SidebarNav: `<SidebarNav
	variant="dual-tier"
	brand={
		<>
			<AppIcon app="regula" size={32} />
			Regula
		</>
	}
	search
	items={[
		{ icon: HomeLine, label: "Inicio", href: "/", current: true },
		{
			icon: BarChart01,
			label: "Panel",
			children: [
				{ icon: Eye, label: "Resumen", href: "/panel/" },
				{ icon: Bell01, label: "Avisos", href: "/panel/avisos/", badge: 10 },
			],
		},
		{ icon: File04, label: "Ornatus", href: "/ornatus/", badge: 3 },
	]}
	featured={<SidebarCards.Progress title="Espacio usado" value={80} onClose={() => {}} />}
	account={{
		items: [{ label: "Ver perfil", shortcut: "⌘P" }],
		accounts: [{ value: "arthur", name: "Arthur Dent", email: "arthur@example.com", initials: "AD" }],
	}}
/>`,
	HeaderNav: `<HeaderNav
	variant="dual-tier"
	brand={<AppIcon app="regula" size={32} />}
	items={[
		{ label: "Inicio", href: "/" },
		{
			label: "Panel",
			href: "/panel/",
			current: true,
			children: [
				{ label: "Resumen", href: "/panel/", current: true },
				{ label: "Informes", href: "/panel/informes/" },
			],
		},
	]}
	search={<Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} />}
	account={<Dropdown label="Cuenta" items={[{ label: "Perfil" }]} />}
/>

<HeaderNav fullWidth brand={<AppIcon app="regula" size={32} />} items={[{ label: "Inicio", href: "/" }]} />

<HeaderNav
	brand={<a href="/">Regula</a>}
	mobileActions="menu"
	items={[
		{
			label: "Recursos",
			panel: {
				width: "md",
				columns: [
					<NavMenu.Section title="Recursos">
						<NavMenu.Item href="/blog" icon={Stars02} title="Blog" description="Ideas y guías." />
					</NavMenu.Section>,
				],
				aside: <NavMenu.Card title="Ya está aquí el nuevo panel" description="Más claro y más rápido." />,
			},
		},
		{ label: "Precios", href: "/precios" },
	]}
	actions={<Button size="sm">Empezar gratis</Button>}
/>`,
	ContextMenu: `<ContextMenu
	aria-label="Acciones de la fila"
	items={[
		{ icon: Copy01, label: "Copiar", shortcut: "⌘C", onSelect: () => console.log("Copiar") },
		{ icon: Edit02, label: "Editar", onSelect: () => console.log("Editar") },
		{ divider: true },
		{ label: "Más herramientas", items: [{ label: "Exportar a CSV" }, { label: "Imprimir" }] },
		{ divider: true },
		{ icon: Trash01, label: "Eliminar", danger: true, onSelect: () => console.log("Eliminar") },
	]}
>
	<p>Alquiler, 650 €</p>
</ContextMenu>`,
	Dropdown: `<Dropdown
	label="Acciones"
	items={[
		{ icon: Copy01, label: "Duplicar", onSelect: () => console.log("Duplicar") },
		{ divider: true },
		{ icon: Trash01, label: "Eliminar", danger: true, onSelect: () => console.log("Eliminar") },
	]}
/>`,
	FilterMenu: `<FilterMenu
	fields={[
		{ value: "estado", label: "Estado" },
		{ value: "equipo", label: "Equipo", options: [{ value: "diseno", label: "Diseño", supporting: "10 usuarios" }] },
	]}
	operators={[{ value: "es", label: "Es" }, { value: "contiene", label: "Contiene" }]}
	onApply={(filtros) => console.log(filtros)}
/>`,
	FilterPanel: `<Slideout
	open={abierto}
	title="Filtros"
	description="Añade filtros para acotar los resultados."
	onClose={() => setAbierto(false)}
>
	<FilterPanel
		fields={[{ value: "estado", label: "Estado" }]}
		operators={[{ value: "es", label: "Es" }]}
		onApply={(filtros) => console.log(filtros)}
	/>
</Slideout>`,
	BlogPostCard: `<BlogPostCard
	href="/blog/50-30-20"
	image={<img src="/portadas/50-30-20.jpg" alt="" />}
	category="Ahorro"
	title="La regla del 50/30/20"
	description="Reparte tu sueldo en tres partes sin hojas de cálculo."
	author={{ name: "Arthur Dent", date: "20 ene 2027" }}
/>`,
	SubscribeCard: `<SubscribeCard description="Una vez a la semana, sin spam." onSubscribe={(correo) => console.log(correo)} />`,
	Accordion: `<Accordion
	single
	items={[
		{ id: "prueba", title: "¿Hay una prueba gratis?", content: "Sí: 30 días, sin tarjeta." },
		{ id: "cancelar", title: "¿Cómo cancelo?", content: "Desde Ajustes, en Suscripción." },
	]}
/>`,
	TeamMemberCard: `<TeamMemberCard
	variant="image-top"
	name="Arthur Dent"
	role="Fundador y director"
	image={<img src="/equipo/arthur.jpg" alt="Arthur Dent" />}
/>`,
	Testimonial: `<Testimonial
	quote="Regula nos ha ahorrado horas cada mes."
	name="Trillian"
	role="Diseñadora, Capas"
	rating={5}
	image={<img src="/testimonios/lucia.jpg" alt="" />}
/>`,
	PricingCard: `<PricingCard
	variant="icon"
	name="Básico"
	price="10 €"
	period="al mes"
	description="Lo justo para ordenar tus cuentas."
	features={["Informes y gráficas", "Hasta 10 cuentas", "Ayuda por chat"]}
	actions={<Button size="lg">Empezar</Button>}
/>`,
	JobPostCard: `<JobPostCard
	href="/empleo/disenador"
	title="Diseñador de producto"
	department="Diseño"
	description="Buscamos a alguien para el equipo de diseño."
	location="En remoto"
	employment="Jornada completa"
/>`,
	Footer: `<Footer
	variant="columns"
	brand={<a href="/">Regula</a>}
	columns={[
		{ title: "Producto", links: [{ label: "Precios", href: "/precios" }] },
		{ title: "Legal", links: [{ label: "Privacidad", href: "/privacidad" }] },
	]}
	copyright="© 2027 Regula. Todos los derechos reservados."
/>`,
	FilterBar: `<FilterBar
	segments={[
		{ value: "todo", label: "Todo" },
		{ value: "gastos", label: "Gastos" },
	]}
	defaultSegment="todo"
	searchValue={busqueda}
	onSearchChange={setBusqueda}
	activeFilters={["Pagado", "Este mes"]}
	onRemoveFilter={(filtro) => console.log(filtro)}
	onClear={() => setBusqueda("")}
	onOpenFilters={() => console.log("Abrir los filtros")}
/>`,
	CommandMenu: `<CommandMenu
	open={abierto}
	onClose={() => setAbierto(false)}
	groups={[
		{ label: "Apps", items: [{ icon: Palette, label: "Regula", onSelect: () => console.log("Regula") }] },
		{ label: "Acciones", items: [{ icon: Plus, label: "Nuevo gasto", shortcut: "⌘N", onSelect: () => console.log("Nuevo gasto") }] },
	]}
/>`,
	Modal: `<Modal
	open={abierto}
	icon={Trash01}
	destructive
	title="¿Eliminar este gasto?"
	description="Se borrará también de los informes. No se puede deshacer."
	onClose={() => setAbierto(false)}
	actions={
		<>
			<Button hierarchy="secondary" onClick={() => setAbierto(false)}>Cancelar</Button>
			<Button destructive onClick={() => console.log("Eliminar")}>Eliminar</Button>
		</>
	}
/>`,
	Slideout: `<Slideout
	open={abierto}
	title="Alquiler"
	description="Movimiento del 1 de octubre"
	onClose={() => setAbierto(false)}
	actions={<Button onClick={() => console.log("Guardar")}>Guardar</Button>}
>
	<Input label="Concepto" defaultValue="Alquiler" />
</Slideout>`,
	CopyValue: `<CopyValue value="ES91 2100 0418 4502 0005 1332" />`,
	ToastProvider: `<ToastProvider>
	<Pagar />
</ToastProvider>`,
	RegulaMessages: `<RegulaMessages messages={{ previous: "Previous", next: "Next" }}>
	<Pagination variant="page-default" total={10} />
</RegulaMessages>`,
	RegulaLinks: `<RegulaLinks link={MiEnlace}>
	<Pager previous={{ href: "/gastos", label: "Gastos" }} next={{ href: "/recibos", label: "Recibos" }} />
</RegulaLinks>`,
	Container: `<Container as="main" className="py-8">
	<PageHeader title="Gastos" />
</Container>`,
	CopyTooltip: `<Button data-copy="bg-brand-solid">Copiar utilidad</Button>
<CopyTooltip copyAttribute="data-copy" />`,
	Tooltip: `<Tooltip title="Exportar a CSV" text="Incluye los movimientos filtrados.">
	<Button hierarchy="secondary" iconOnly={Download01} label="Exportar" />
</Tooltip>`,
	Highlight: `<h1>Un sistema para <Highlight>toda la suite</Highlight></h1>`,
	HelpIcon: `<label>Cuota mensual <HelpIcon title="Qué incluye" text="Impuestos incluidos, sin descuentos." placement="right" /></label>`,
	Alert: `<Alert color="error" title="No se pudo sincronizar" description="Revisa la conexión con el banco." />`,
	Notification: `<Notification
	color="success"
	title="Pago registrado"
	description="Has añadido 42,50 € a Suscripciones."
	onClose={() => console.log("Cerrar")}
/>`,
	Banner: `<Banner
	icon={Zap}
	title="Nueva versión de Regula."
	description="Ahora con presupuestos compartidos."
	actions={<Button size="sm">Ver novedades</Button>}
	onClose={() => console.log("Cerrar")}
/>`,
	EmptyState: `<EmptyState
	title="Sin resultados"
	description="Ningún movimiento coincide con «León». Prueba con otro término o quita filtros."
	actions={<Button hierarchy="secondary">Limpiar búsqueda</Button>}
/>`,
	TreeView: `<TreeView
	aria-label="Documentos"
	items={[{ id: "notas", label: "Notas", children: [{ id: "leeme", label: "LEEME.md" }] }]}
	defaultOpen={["notas"]}
	onSelect={(item) => console.log(item.id)}
/>`,
	Table: `<Table
	title="Movimientos"
	count="240"
	columns={[
		{ key: "concepto", label: "Concepto", primary: true },
		{ key: "fecha", label: "Fecha" },
		{ key: "importe", label: "Importe", align: "right" },
	]}
	rows={[{ id: "1", concepto: "Alquiler", fecha: "01 oct", importe: "650,00 €" }]}
	footer={<Pagination total={24} />}
/>`,
	MetricCard: `<MetricCard
	label="Gasto del mes"
	value="1.284 €"
	change="12%"
	trend="down"
	period="vs. septiembre"
/>`,
	AnimatedNumber: `<MetricCard
	label="Gasto del mes"
	value={<AnimatedNumber value={1284} format={{ style: "currency", currency: "EUR" }} />}
/>`,
	ActivityFeed: `<ActivityFeed
	divider="connector"
	items={[
		{
			author: "Arthur Dent",
			avatar: { initials: "AD" },
			time: "Hace 2 h",
			text: <>Ha pagado <strong>Alquiler</strong></>,
		},
	]}
/>`,
	Message: `<Message author="Regula" avatar={{ initials: "Re" }} time="10:24">
	He encontrado tres opciones por debajo de 200 €.
</Message>`,
	CalendarView: `<CalendarView
	events={[{ date: new Date(2026, 9, 29), title: "Pago del alquiler", color: "brand" }]}
	onSelectDate={(fecha) => console.log(fecha)}
/>

// Semana y día: la hora sale de date y la duración, de duration (minutos)
<CalendarView
	defaultView="week"
	events={[{ date: new Date(2027, 0, 8, 10, 0), title: "Arthur x Ford", color: "indigo", duration: 90 }]}
	onSelectEvent={(evento) => console.log(evento)}
/>

// Un evento abierto dentro del calendario
<CalendarView
	events={[{ id: 1, date: new Date(2026, 9, 29, 12), title: "Revisar facturas" }]}
	onSelectEvent={(evento) => console.log(evento.id)}
	selectedEvent={1}
	detail={<EventDetail title="Revisar facturas" time="12:00" date="Jueves, 29 de octubre" />}
	onCloseDetail={() => console.log("cerrar")}
/>`,
	EventDetail: `<EventDetail
	title="Revisión de diseño"
	time="09:30" 
	endTime="10:30"
	date="Jueves, 10 de diciembre"
	sections={[
		{ name: "Personas", label: "Van 3 de 4", content: <AvatarLabel size="sm" name="Arthur Dent" initials="AD" /> },
	]}
/>`,
	CodeSnippet: `<CodeSnippet language="bash" code="bun add @jotis-me/react" />

// Líneas destacadas: números desde 1
<CodeSnippet language="ts" code={"const iva = 0.21;\\nconst total = base * (1 + iva);"} highlight={[2]} />

// Un cambio: cada línea con su signo, como en git
<CodeSnippet
	diff
	title="Formulario.tsx"
	language="tsx"
	code={"- <Button>Guardar</Button>\\n+ <Button>Publicar</Button>"}
/>`,
	Terminal: `// Una instalación
<Terminal
	title="regula"
	cwd="~/regula"
	branch="main"
	lines={[
		{ command: "bun add @jotis-me/react" },
		{ question: "¿Instalar también los estilos? (s/n)", answer: "s" },
		{ success: "3 paquetes instalados" },
		{ command: "bun run build" },
		{ task: "Compilar", state: "done", time: "4,2 s" },
		{ output: "dist/index.html  4,1 kB\\ndist/app.js  82,4 kB" },
		{ warning: "Falta el archivo de licencia" },
	]}
/>

// Una sesión con un agente
<Terminal
	title="tu agente"
	agentIcon={<IntegrationClaudeLogo />}
	lines={[
		{ ask: "Pon un campo para la fecha de entrega." },
		{ agent: "Miro si ya hay uno." },
		{ tool: 'regula search("fecha")' },
		{ result: "2 componentes: DatePicker y CalendarView" },
		{ agent: "Ya hay un DatePicker. Lo uso en vez de hacer otro." },
		{ file: "Pedido.tsx", diff: '+ <DatePicker label="Fecha de entrega" />' },
	]}
/>`,
	PageHeader: `<PageHeader
	breadcrumbs={[{ label: "Inicio", href: "/", icon: HomeLine }, { label: "Regula" }]}
	title="Gastos"
	description="Controla lo que entra y lo que sale."
	actions={<Button iconLeading={Plus}>Nuevo gasto</Button>}
/>`,
	Card: `<Card header={<CardHeader title="Suscripciones" badge="12 activas" />}>
	<p>Este mes se van 84,20 € en pagos recurrentes.</p>
</Card>`,
	CardHeader: `<CardHeader
	title="Suscripciones"
	badge="12 activas"
	description="Pagos recurrentes de este mes."
	actions={<Button size="sm">Añadir</Button>}
/>`,
	SectionHeader: `<SectionHeader
	title="Contactos"
	description="Personas y empresas con las que tratas."
	actions={<Button size="sm" iconLeading={Plus}>Nuevo contacto</Button>}
/>`,
	SectionLabel: `<SectionLabel
	title="Equipo"
	required
	help="Quién puede ver y editar el proyecto."
	description="Gestiona quién entra y con qué permisos."
	actions={<Button hierarchy="link-color" size="sm">Invitar</Button>}
/>`,
	SectionFooter: `<SectionFooter
	start={<Button hierarchy="link-gray" href="/ayuda">Ver ayuda</Button>}
	actions={<Button size="sm" type="submit">Guardar cambios</Button>}
/>`,
	ContentDivider: `<ContentDivider label="o continúa con" />`,
	Disclosure: `<Disclosure title="Iconos" aside={<Badge color="brand">3 props</Badge>} defaultOpen>
	<p>icon, iconLeading e iconTrailing.</p>
</Disclosure>`,
	LinkCard: `<LinkCard
	href="/components/button/"
	title="Button"
	description="La acción de la pantalla."
	preview={<Button size="sm">Nuevo gasto</Button>}
/>`,
	InlineCTA: `<InlineCTA
	icon={Stars02}
	title="Conecta tu banco"
	description="Importa los movimientos cada día sin subir extractos a mano."
	actions={
		<>
			<Button hierarchy="secondary" size="sm" onClick={() => console.log("Ahora no")}>
				Ahora no
			</Button>
			<Button size="sm" href="/ajustes/bancos">Conectar</Button>
		</>
	}
/>`,
	ScaledPreview: `<ScaledPreview width={1920} box={[360, 203]}>
	<StreamScene scale={1} type="starting" seconds={300} countdownLabel="Para empezar" />
</ScaledPreview>`,
	TransparencyGrid: `<TransparencyGrid size="md" className="rounded-2xl p-6">
	<CamFrame ratio="16:9" width={400} name="Tu canal" />
</TransparencyGrid>`,
	ExampleCard: `<ExampleCard verdict="dont" caption="No apiles dos primarios.">
	<Button>Guardar</Button>
	<Button>Enviar</Button>
</ExampleCard>`,
	BackgroundPattern: `<div className="relative">
	<BackgroundPattern pattern="grid" size="sm" mask="radial" />
	<div className="relative">Contenido</div>
</div>`,
	BackgroundOverlay: `<div className="relative overflow-hidden rounded-xl">
	<img src="/portada.jpg" alt="" />
	<BackgroundOverlay variant="gradient" />
	<h2 className="absolute bottom-6 left-6 text-white">Tu dinero, claro</h2>
</div>`,
	ScreenMockup: `<ScreenMockup
	size="lg"
	src="/capturas/panel.png"
	srcDark="/capturas/panel-oscuro.png"
	alt="Panel de cuentas con el gasto del mes"
/>`,
	LaptopMockup: `<LaptopMockup
	src="/capturas/panel.png"
	srcDark="/capturas/panel-oscuro.png"
	alt="Panel de cuentas con el gasto del mes"
/>`,
	PhoneMockup: `<PhoneMockup
	src="/capturas/movil.png"
	srcDark="/capturas/movil-oscuro.png"
	alt="Panel de cuentas en el móvil"
/>`,
	BrowserFrame: `<BrowserFrame url="regula.jotis.me/resumen" height={260}>
	<MetricCard label="Gasto de octubre" value="1.284,50 €" />
</BrowserFrame>`,
	CreditCard: `<CreditCard variant="brand-dark" company="Regula" holder="Arthur Dent" expiry="06/29" last4="4821" />`,
	Carousel: `<Carousel
	aria-label="Novedades"
	slides={[<Tarjeta titulo="Importa tus extractos" />, <Tarjeta titulo="Categoriza solo" />, <Tarjeta titulo="Comparte informes" />]}
/>

<Carousel
	variant="strip"
	slideWidth={260}
	aria-label="Novedades"
	slides={[<Tarjeta titulo="Importa tus extractos" />, <Tarjeta titulo="Categoriza solo" />, <Tarjeta titulo="Comparte informes" />]}
/>`,
	CompareSlider: `<CompareSlider
	label="Tema de la pantalla"
	before={<Pantalla tema="oscuro" />}
	after={<Pantalla tema="claro" />}
	labels={{ before: "Oscuro", after: "Claro" }}
	ratio="16 / 9"
/>`,
	Spotlight: `<Spotlight active note="Ahora en gris" notePlacement="bottom">
	<Button hierarchy="secondary">Exportar</Button>
</Spotlight>`,
	VideoPlayer: `<VideoPlayer
	src="/videos/presentacion.mp4"
	poster="/videos/presentacion.jpg"
	tracks={[{ src: "/videos/presentacion.es.vtt", lang: "es", label: "Español" }]}
/>`,
	LineChart: `<LineChart
	aria-label="Gastos de agosto a octubre"
	categories={["Ago", "Sep", "Oct"]}
	series={[
		{ name: "Gastos", data: [1240, 1060, 1284] },
		{ name: "Presupuesto", data: [1100, 1200, 1200] },
	]}
	format={{ style: "currency", currency: "EUR" }}
	legend="right"
	axisLabels={{ x: "Mes", y: "Gasto" }}
/>`,
	BarChart: `<BarChart
	aria-label="Gasto por categoría y mes"
	categories={["Ago", "Sep", "Oct"]}
	series={[
		{ name: "Hogar", data: [700, 700, 700] },
		{ name: "Ocio", data: [190, 170, 210] },
	]}
	format={{ style: "currency", currency: "EUR" }}
	legend="right"
	axisLabels={{ x: "Mes", y: "Gasto" }}
/>`,
	PieChart: `<PieChart
	aria-label="Gasto de octubre por categoría"
	center="1.284 €"
	format={{ style: "currency", currency: "EUR" }}
	data={[
		{ name: "Hogar", value: 700 },
		{ name: "Ocio", value: 210 },
		{ name: "Otros", value: 374 },
	]}
/>`,
	ActivityGauge: `<ActivityGauge
	data={[
		{ name: "Móvil", value: 72 },
		{ name: "Escritorio", value: 54 },
		{ name: "Tableta", value: 38 },
	]}
	label="Usuarios activos"
	value="1.000"
	legend="right"
/>`,
	RadarChart: `<RadarChart
	axes={["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]}
	series={[
		{ name: "Esta semana", data: [820, 560, 380, 520, 440, 900, 300] },
		{ name: "La anterior", data: [360, 700, 520, 760, 560, 480, 680] },
	]}
	aria-label="Visitas por día"
/>`,
	ChartMarker: `<LineChart
	categories={["Ago", "Sep", "Oct"]}
	series={[{ name: "Gastos", data: [1240, 1060, 1284] }]}
	marker={{ index: 2, label: "Octubre de 2026" }}
/>`,
	ChartLegend: `<ChartLegend series={[{ name: "Gastos" }, { name: "Presupuesto" }]} />`,
	StreamAlert: `<StreamAlert key="alerta-12" type="raid" user="TioBigotes" amount={1284} motion="enter" />`,
	StreamEvents: `<StreamEvents
	animate
	items={[
		{ id: 3, type: "follow", user: "lucia_pixel", time: "ahora" },
		{ id: 2, type: "donation", user: "Zaphod_en_Directo", amount: 5, time: "2 min" },
		{ id: 1, type: "raid", user: "TioBigotes", amount: 1284, time: "9 min" },
	]}
/>`,
	StreamStatus: `<StreamStatus status="live" viewers={1284} uptime="2:14:05" category="Just Chatting" />`,
	ChatBadge: `<ChatBadge type="mod" />
<ChatBadge type="sub" size={28} />`,
	ChatBox: `<ChatBox
	translucent
	animate
	messages={[
		{ id: 1, user: "TioBigotes", tone: "sky", badges: ["mod"], text: "Bienvenidos todos." },
		{ id: 2, user: "lucia_pixel", tone: "pink", badges: ["sub"], text: "Esa jugada la he visto yo." },
	]}
/>`,
	CamFrame: `<CamFrame ratio="16:9" width={480} live name="Tu canal" role="ella/él" />`,
	StreamGoal: `<StreamGoal label="Meta de seguidores" current={1284} goal={2000} />`,
	StreamPoll: `<StreamPoll
	title="¿Abro la puerta?"
	seconds={42}
	options={[
		{ id: "si", label: "Sí", votes: 12 },
		{ id: "no", label: "Ni loco", votes: 30 },
	]}
/>`,
	StreamCounter: `<StreamCounter
	items={[
		{ label: "Muertes", value: 37 },
		{ label: "Sustos", value: 12 },
	]}
/>`,
	StreamMeter: `<StreamMeter label="Nivel de miedo" value={64} />`,
	StreamPinnedMessage: `<StreamPinnedMessage
	message={{ user: "lucia_88", tone: "pink", badges: ["sub"], text: "¿Has mirado detrás del cuadro?" }}
/>`,
	NowPlaying: `<NowPlaying title="Cuatro paredes y un techo" artist="Los Vecinos del Quinto" progress={0.42} />`,
	StreamCountdown: `<StreamCountdown seconds={600} label="Empezamos en" />`,
	StreamScene: `<StreamScene type="brb" seconds={480} countdownLabel="Vuelvo en" />`,
	ChannelPanel: `<ChannelPanel
	title="Horario"
	icon={Calendar}
	rows={[
		{ label: "Lunes", value: "20:00" },
		{ label: "Viernes", value: "22:00" },
	]}
	action={{ label: "Ver todos los enlaces", href: "/enlaces", icon: ArrowRight }}
/>`,
	ChannelBanner: `<ChannelBanner
	scale={1}
	name="Tu canal"
	tagline="Directos tranquilos y conversación sin guion."
	schedule={[
		{ day: "Lunes", time: "20:00" },
		{ day: "Viernes", time: "22:00" },
	]}
/>`,
};

/** The ones that are already in English; the rest stay in Spanish. */
const usageEn: Record<string, string> = {
	Button: `<Button iconLeading={Plus}>New expense</Button>
<Button hierarchy="secondary" href="/settings">Settings</Button>`,
};

// What a snippet needs besides its JSX, so that it works as it is pasted: the state it names and the components it paints
const STATE: Record<string, string> = {
	abierto: "const [abierto, setAbierto] = useState(true);",
	busqueda: 'const [busqueda, setBusqueda] = useState("");',
	pagina: "const [pagina, setPagina] = useState(1);",
	paso: "const [paso, setPaso] = useState(0);",
	fijada: "const [fijada, setFijada] = useState(false);",
};
const PIECES: Record<string, string> = {
	Tarjeta: `function Tarjeta({ titulo }: { titulo: string }) {
	return <p className="rounded-xl bg-secondary p-8 text-primary">{titulo}</p>;
}`,
	Pantalla: `function Pantalla({ tema }: { tema: "claro" | "oscuro" }) {
	return <img src={\`/capturas/\${tema}.png\`} alt={\`La app en \${tema}\`} />;
}`,
	// The one of the router of the app: here, an <a> that also loads its page ahead
	MiEnlace: `const MiEnlace: LinkComponent = ({ href, ...rest }) => (
	<a href={href} data-prefetch {...rest} />
);`,
	Pagar: `function Pagar() {
	const { show } = useToast();
	return <Button onClick={() => show({ color: "success", title: "Pago registrado" })}>Pagar</Button>;
}`,
};

/** The icons that a snippet uses: `icon={Plus}`, `icon: Clock`… (names of `@untitledui/icons`). */
export function iconsOf(code: string): string[] {
	const names = new Set<string>();
	for (const m of code.matchAll(
		/\b(?:icon|iconLeading|iconTrailing|iconOnly|trailing)(?:=\{|: )([A-Z]\w*)\b/g,
	))
		names.add(m[1] as string);
	return [...names].sort();
}

/** Indents each line that is not empty with `tabs` tabs. */
const indent = (code: string, tabs: number) =>
	code
		.split("\n")
		.map((line) => (line ? "\t".repeat(tabs) + line : line))
		.join("\n");

// What a snippet imports from `@jotis-me/react` besides its own component: the catalog, plus the exports with no page.
const REACT_EXPORTS = new Set([...catalogComponents(), "NavMenu", "SidebarCards"]);
// Every logo component of `@jotis-me/assets/logos` ends like this (a test checks each one is a real export).
const LOGO = /Logo(Gray)?$/;

/** Next.js and Astro snippets of the component `name`. */
export function snippetsOf(
	name: string,
	interactive: boolean,
	rows: readonly PropRow[] = [],
	lang: Lang = "es",
): { next: string; astro: string } {
	const written = (lang === "en" && usageEn[name]) || usage[name];
	if (!written) throw new Error(`Falta el fragmento de uso de ${name} en src/lib/snippets.ts`);
	// A comment in the JSX, not a text that is painted
	const { jsx, constants } = takeOut(written.replace(/^\/\/ (.*)$/gm, "{/* $1 */}"), constantTypes(rows));
	const uses = (names: Record<string, string>) =>
		Object.entries(names)
			.filter(([key]) => new RegExp(`\\b${key}\\b(?!["/])`).test(jsx.replace(/"[^"]*"/g, '""')))
			.map(([, code]) => code);
	const state = uses(STATE);
	const top = [...constants.map((c) => c.code), ...uses(PIECES)];
	const code = [...top, jsx].join("\n");

	const icons = iconsOf(code);
	// What is between quotes is a text, also if it reads like a tag
	const tags = [
		...new Set(
			[...code.replace(/"[^"\n]*"|'[^'\n]*'/g, '""').matchAll(/<([A-Z]\w*)/g)].map(
				(m) => m[1] as string,
			),
		),
	].sort();
	const logos = tags.filter((t) => LOGO.test(t));
	const others = tags.filter((t) => t !== name && REACT_EXPORTS.has(t));
	if (code.includes("useToast(")) others.push("useToast");
	if (code.includes(": LinkComponent")) others.push("type LinkComponent");
	const types = [...new Set(constants.flatMap((c) => c.types))].sort().map((t) => `type ${t}`);
	const line = (names: string[], module: string) =>
		names.length ? [`import { ${names.join(", ")} } from "${module}";`] : [];
	const imports = [
		...line([name, ...others, ...types], "@jotis-me/react"),
		...line(logos, "@jotis-me/assets/logos"),
		...line(icons, "@untitledui/icons"),
	];
	const live = isLive([...state, code].join("\n"), interactive && icons.length > 0);
	const head = [
		...(live ? ['"use client";', ""] : []),
		...imports,
		...line(state.length ? ["useState"] : [], "react"),
	].join("\n");
	const blocks = top.map((block) => `${block}\n\n`).join("");
	const body = state.map((l) => `\t${l}\n`).join("");
	const next = `${head}\n\n${blocks}export default function Page() {\n${body}\treturn (\n\t\t<>\n${indent(jsx, 3)}\n\t\t</>\n\t);\n}`;

	const directive = interactive || live ? " client:load" : "";
	const astro = crossesAstro(code, live)
		? `---\n${imports.join("\n")}\n${top.map((block) => `\n${block}\n`).join("")}---\n\n${jsx.replace(new RegExp(`<${name}\\b`, "g"), `<${name}${directive}`)}`
		: astroPage(directive);
	return { next, astro };
}
