// Starts of the interactive example of the group «estructura-de-pagina» of the catalog (design D3).
import type { Start } from "../playground";

export const estructuraDePagina: Record<string, Start> = {
	Container: {
		// Wider than its column, or it would seem to take the whole page
		wide: 1360,
		props: { as: "main", className: "border border-secondary bg-secondary py-12 text-lg" },
		children: "El contenido de la página, alineado a la misma columna.",
		tweaks: { as: { kind: "hidden" } },
	},
	PageHeader: {
		wide: 1024,
		props: {
			title: "Gastos",
			description: "Controla lo que entra y lo que sale.",
			actions: "Exportar y nuevo gasto",
		},
		rules: [
			{
				when: { breadcrumbs: null },
				disable: ["back"],
				reason: "En el móvil sustituye a las migas: elige unas en breadcrumbs.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["title", "description", "actions", "breadcrumbs"] },
			{ name: "Aspecto", props: ["centered", "divider"] },
			{ name: "Más contenido", props: ["children", "avatar", "banner"] },
			{ name: "Solo en el móvil", props: ["back"] },
		],
		shortcuts: [
			{
				label: "Perfil de una persona",
				props: {
					title: "Arthur Dent",
					description: "arthur@example.com",
					avatar: "Avatar",
					banner: "Degradado de marca",
					actions: "",
				},
			},
			{
				label: "Página dentro de otra",
				props: {
					title: "Octubre",
					description: "Lo que has gastado este mes.",
					breadcrumbs: "Con migas",
					back: "Con botón de volver",
					children: "Pestañas",
					divider: false,
				},
			},
		],
	},
	Card: {
		props: { children: "Con todas sus partes" },
		tweaks: { as: { kind: "hidden" }, header: { kind: "hidden" } },
	},
	CardImage: {
		props: { children: "La sierra" },
		// The photos come from its module
		tweaks: { children: { kind: "content", options: [] } },
	},
	CardBody: {
		props: {},
		children: "Este mes se van 84,20 € en pagos recurrentes.",
	},
	CardFooter: {
		props: { actions: "Un botón" },
	},
	CardHeader: {
		props: { title: "Suscripciones", badge: "12 activas", description: "Pagos recurrentes de este mes." },
		rules: [{ when: { badge: null }, disable: ["badgeColor"], reason: "No hay insignia." }],
		shortcuts: [
			{
				label: "Ficha de una persona",
				props: {
					title: "Arthur Dent",
					badge: "En línea",
					badgeColor: "success",
					description: "arthur@example.com",
					avatar: "Con avatar",
				},
			},
		],
	},
	SectionHeader: {
		wide: 1024,
		props: {
			title: "Contactos",
			description: "Personas y empresas con las que tratas.",
			actions: "Importar y añadir",
		},
		groups: [
			{ name: "Lo esencial", props: ["title", "description", "actions", "size", "divider"] },
			{ name: "Más contenido", props: ["search", "tabs", "menu"] },
		],
		shortcuts: [
			{ label: "Lista con buscador", props: { search: "Buscador", tabs: "Pestañas" } },
			{
				label: "Sección de una portada",
				props: {
					size: "lg",
					title: "Así queda tu mes",
					description: "Lo que has gastado, lo que falta por pagar y lo que te queda.",
					actions: null,
					divider: false,
				},
			},
			{
				label: "Gráfica con periodos",
				props: {
					title: "Gasto por mes",
					description: "Todas tus cuentas juntas.",
					actions: "Periodos",
					menu: "Botón de tres puntos",
				},
			},
		],
	},
	SectionLabel: {
		props: {
			title: "Equipo",
			help: "Con ayuda",
			description: "Gestiona quién entra y con qué permisos.",
		},
	},
	ContentDivider: {
		shortcuts: [
			{ label: "Título de un apartado", props: { heading: true, label: "Detalles", variant: "fill" } },
		],
		props: { label: "o continúa con" },
		rules: [
			{ when: { children: true }, disable: ["label"], reason: "En el centro van las acciones." },
			{ when: { children: true }, disable: ["heading"], reason: "Solo cambia el texto de label." },
			{ when: { label: null }, disable: ["heading"], reason: "Solo cambia el texto de label." },
		],
	},
	Disclosure: {
		props: { title: "¿Qué incluye el plan?", defaultOpen: true },
		children: "Hasta 10 usuarios, 20 GB por persona y soporte por correo.",
	},
	SectionFooter: {
		props: { actions: "Cancelar y guardar" },
	},
	InlineCTA: {
		shortcuts: [
			{
				label: "Alta en un boletín",
				props: {
					type: "email",
					title: "Entérate de lo nuevo",
					description: "Un correo al mes, sin publicidad.",
				},
			},
			{
				label: "Cambio de plan",
				props: {
					type: "change-plan",
					actions: "Mejorar plan",
					title: "Cambia de plan",
					description: "Precios flexibles que crecen contigo.",
				},
			},
			{
				label: "Mejora de plan",
				props: {
					type: "upgrade-plan",
					actions: "Mejorar plan",
					title: "Mejora tu plan",
					description: "¿Necesitas más espacio? Mejora tu plan hoy.",
				},
			},
			{
				label: "Método de pago",
				props: {
					type: "payment-method",
					actions: "Cambiar tarjeta",
					title: "Método de pago",
					description: "Cambia cómo pagas tu plan.",
				},
			},
			{
				label: "Recibo",
				props: {
					type: "receipt",
					actions: "Descargar",
					title: "Tu último recibo ya está disponible",
					description: "Descarga el recibo de enero de 2027.",
				},
			},
		],
		props: {
			type: "actions",
			title: "Novedades de noviembre",
			description: "Hemos publicado los estados vacíos y las gráficas.",
			actions: "Ahora no y novedades",
			// What each `type` paints: the rules leave out of the code what the others do not use
			image: "Portada",
			plan: {
				name: "Plan básico",
				icon: "Zap",
				price: "10 €",
				period: "al mes",
				description: "Hasta 10 usuarios, 20 GB por persona y todas las funciones.",
			},
			features: [
				{ title: "10 usuarios", description: "Hasta 10 personas en el equipo." },
				{ title: "20 GB", description: "20 GB por persona." },
			],
			payment: {
				label: "Visa terminada en 1234",
				expiry: "Caduca el 06/2028",
				email: "pagos@jotis.me",
			},
			file: "Recibo",
		},
		rules: [
			{
				when: { type: ["email", "change-plan", "upgrade-plan", "payment-method", "receipt"] },
				disable: ["icon"],
				reason: "Solo con type image o actions.",
			},
			{
				when: {
					type: ["actions", "email", "change-plan", "upgrade-plan", "payment-method", "receipt"],
				},
				disable: ["image"],
				reason: "Solo con type image.",
			},
			{
				when: { type: "email" },
				disable: ["actions"],
				reason: "Con type email, el botón es el del formulario.",
			},
			{
				when: { type: ["image", "actions", "email", "upgrade-plan", "payment-method", "receipt"] },
				disable: ["plan"],
				reason: "Solo con type change-plan.",
			},
			{
				when: { type: ["image", "actions", "email", "change-plan", "payment-method", "receipt"] },
				disable: ["features"],
				reason: "Solo con type upgrade-plan.",
			},
			{
				when: { type: ["image", "actions", "email", "change-plan", "upgrade-plan", "receipt"] },
				disable: ["payment"],
				reason: "Solo con type payment-method.",
			},
			{
				when: {
					type: ["image", "actions", "email", "change-plan", "upgrade-plan", "payment-method"],
				},
				disable: ["file"],
				reason: "Solo con type receipt.",
			},
		],
	},
	LinkCard: {
		props: {
			href: "#",
			title: "Regula",
			description: "Las piezas con las que se hacen las apps.",
			preview: "Muestra",
		},
		tweaks: { as: { kind: "hidden" } },
	},
	RegulaLinks: {
		props: {
			link: "MiEnlace",
			children: "Un Pager",
		},
		tweaks: {
			link: {
				kind: "content",
				options: [
					{
						label: "MiEnlace",
						value: true,
						code: "MiEnlace",
						setup: "// El del router de la app: aquí, un <a> que además pide su página por adelantado\nconst MiEnlace: LinkComponent = ({ href, ...rest }) => <a href={href} data-prefetch {...rest} />;",
						imports: ["type LinkComponent"],
					},
				],
			},
			children: {
				kind: "content",
				options: [
					{
						label: "Un Pager",
						value: true,
						code: '<Pager previous={{ href: "/gastos", label: "Gastos" }} next={{ href: "/recibos", label: "Recibos" }} />',
						imports: ["Pager"],
					},
				],
			},
		},
	},
	RegulaMessages: {
		// The texts of the buttons of a Pagination are only seen from 576 px
		wide: 700,
		props: { messages: { previous: "Previous", next: "Next" } },
		children: '<Pagination variant="page-default" total={3} />',
		tweaks: {
			messages: {
				kind: "content",
				options: [
					{
						label: "Inglés",
						value: { previous: "Previous", next: "Next" },
						code: '{ previous: "Previous", next: "Next" }',
						imports: ["Pagination"],
					},
					{
						label: "Portugués",
						value: { previous: "Anterior", next: "Seguinte" },
						code: '{ previous: "Anterior", next: "Seguinte" }',
						imports: ["Pagination"],
					},
					{
						label: "Solo una palabra",
						value: { next: "Continuar" },
						code: '{ next: "Continuar" }',
						imports: ["Pagination"],
					},
				],
			},
			// The module of the example paints it (src/features/playground)
			children: { kind: "hidden" },
		},
	},
};
