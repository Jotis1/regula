// Puntos de partida del ejemplo interactivo del grupo «capas» del catálogo (design D3).
import type { Start } from "../playground";

export const capas: Record<string, Start> = {
	// The six of them are painted open by their module (src/features/playground): closed, their props are not seen
	Popover: {
		props: {
			trigger: "Botón",
			title: "Compartir el informe",
			children: "Un campo y un botón",
			width: 260,
		},
	},
	HoverCard: { props: { children: "Enlace", content: "Ficha de una persona", width: 260 } },
	HelpIcon: {
		props: { title: "Qué incluye", text: "Todos los impuestos." },
		tweaks: {
			arrow: { kind: "choice", values: ["false", "center", "start", "end"], coerce: true },
			label: { kind: "hidden" },
		},
	},
	Tooltip: {
		props: { title: "Exporta a CSV", text: "Solo lo filtrado.", children: "Botón" },
	},
	Spotlight: {
		props: { active: true, note: "Ahora en gris" },
		children: "Guardar cambios",
		rules: [
			{
				when: { active: false },
				disable: ["note", "notePlacement"],
				reason: "Sin active no se señala nada.",
			},
			{ when: { note: null }, disable: ["notePlacement"], reason: "No hay nota que colocar." },
		],
	},
	CopyTooltip: { props: { copyAttribute: "data-copy" } },
	Slideout: {
		tall: true,
		props: {
			open: true,
			title: "Alquiler",
			description: "Movimiento del 1 de octubre",
			children: "Detalle",
			actions: "Guardar y cancelar",
		},
		fill: 440,
		tweaks: { closeLabel: { kind: "hidden" } },
		rules: [{ when: { side: "bottom" }, disable: ["width"], reason: "Desde abajo ocupa todo el ancho." }],
		groups: [
			{ name: "Lo esencial", props: ["title", "description", "children", "actions"] },
			{ name: "Aspecto", props: ["side", "width", "icon", "footerStart"] },
		],
		shortcuts: [
			{
				label: "Editar un gasto",
				props: {
					title: "Editar gasto",
					description: "Los cambios se ven al momento en los informes.",
					icon: "Edit02",
					children: "Formulario",
					footerStart: "Ayuda",
				},
			},
		],
	},
	Modal: {
		tweaks: { closeLabel: { kind: "hidden" } },
		rules: [
			{
				when: { icon: null },
				disable: ["color", "iconVariant", "destructive"],
				reason: "Solo cambia el icono, y no hay ninguno.",
			},
			{
				when: { layout: "horizontal" },
				disable: ["align"],
				reason: "En horizontal va siempre a la izquierda.",
			},
		],
		groups: [
			{ name: "Lo esencial", props: ["title", "description", "actions", "children"] },
			{ name: "Icono", props: ["icon", "color", "destructive", "iconVariant"] },
			{ name: "Aspecto", props: ["layout", "align", "dividers", "width"] },
			{ name: "Más contenido", props: ["media", "footerStart"] },
		],
		shortcuts: [
			{
				label: "Avisar de cambios sin guardar",
				props: {
					title: "¿Guardar los cambios?",
					description: "Si sales ahora, se pierden.",
					icon: "AlertTriangle",
					color: "warning",
					destructive: false,
					actions: "Cancelar y guardar",
				},
			},
			{
				label: "Decir que ha ido bien",
				props: {
					title: "Pago hecho",
					description: "Te hemos mandado el recibo por correo.",
					icon: "CheckCircle",
					color: "success",
					destructive: false,
					align: "center",
					actions: "Solo aceptar",
				},
			},
			{
				label: "Rellenar un formulario corto",
				props: {
					title: "Nuevo proyecto",
					description: "Podrás cambiarlo después.",
					icon: "",
					destructive: false,
					children: "Formulario corto",
					dividers: true,
					actions: "Cancelar y guardar",
				},
			},
		],
		tall: true,
		props: {
			open: true,
			icon: "Trash01",
			destructive: true,
			title: "¿Eliminar este gasto?",
			description: "Se borrará también de los informes. No se puede deshacer.",
			actions: "Cancelar y eliminar",
		},
		// `contained` llena a su padre (`absolute inset-0`): sin marco, su padre no mide nada y el diálogo se encoge
		fill: 560,
		// Los pies son frases de la ficha (content/components/modal.md), letra a letra
		examples: [
			{
				do: {
					caption:
						"Solo un `Button` primario en `actions`: el que confirma la decisión del título.",
					specimens: [
						{
							props: {
								contained: true,
								title: "¿Eliminar este gasto?",
								description: "Se borrará también de los informes.",
								actions: [
									{
										component: "Button",
										props: { hierarchy: "secondary" },
										children: "Cancelar",
									},
									{
										component: "Button",
										props: { destructive: true },
										children: "Eliminar",
									},
								],
							},
						},
					],
					frame: 300,
				},
				dont: {
					caption:
						"Si un modal necesita dos acciones principales, son dos decisiones y van en dos pasos.",
					specimens: [
						{
							props: {
								contained: true,
								title: "¿Guardar los cambios?",
								description: "Puedes guardarlos y enviarlos ahora o más tarde.",
								actions: [
									{ component: "Button", children: "Guardar" },
									{ component: "Button", children: "Guardar y enviar" },
								],
							},
						},
					],
					frame: 300,
				},
			},
		],
	},
};
