// Los grupos del inspector del ejemplo interactivo (design D3 de redesign-docs-site-v2): qué props van juntas y en qué
// orden. El primero, «Lo esencial», va abierto. Un componente sin grupos tiene uno solo, «Propiedades»; con más de doce
// controles, un test pide que los tenga. Un arranque puede traer sus propios `groups`, que mandan sobre estos.
import type { Group } from "../playground";

const AYUDA_Y_VALIDACION: Group = {
	name: "Ayuda y validación",
	props: ["hint", "error", "required", "labelAside"],
};

export const GRUPOS: Record<string, Group[]> = {
	Button: [
		{ name: "Lo esencial", props: ["children", "hierarchy", "size"] },
		{ name: "Iconos", props: ["iconLeading", "iconTrailing", "iconOnly"] },
		{ name: "Estado", props: ["destructive", "loading", "disabled"] },
	],
	Badge: [
		{ name: "Lo esencial", props: ["children", "color", "type", "size"] },
		{
			name: "Junto al texto",
			props: ["dot", "icon", "iconTrailing", "flag", "avatar", "onRemove", "iconOnly"],
		},
	],
	Avatar: [
		{ name: "Lo esencial", props: ["initials", "src", "size", "ring"] },
		{ name: "Estado e insignia", props: ["status", "badge", "count", "company"] },
	],
	AvatarLabel: [
		{ name: "Lo esencial", props: ["name", "supporting", "initials", "src", "size", "ring"] },
		{ name: "Estado e insignia", props: ["status", "badge", "count", "company"] },
	],
	Textarea: [
		{ name: "Lo esencial", props: ["label", "placeholder", "size", "rows"] },
		AYUDA_Y_VALIDACION,
		{ name: "Etiquetas y estado", props: ["defaultTags", "tagPlacement", "disabled"] },
	],
	TagInput: [
		{ name: "Lo esencial", props: ["label", "placeholder", "placement", "size", "multiline"] },
		AYUDA_Y_VALIDACION,
		{ name: "Estado", props: ["disabled"] },
	],
	RadioGroup: [
		{ name: "Lo esencial", props: ["label", "options", "appearance", "indicator", "size"] },
		{ name: "Ayuda y estado", props: ["hint", "error", "required", "disabled"] },
	],
	VerificationCodeInput: [
		{ name: "Lo esencial", props: ["label", "digits", "size"] },
		{ name: "Ayuda y estado", props: ["hint", "error", "required", "disabled"] },
	],
	DatePicker: [
		{ name: "Lo esencial", props: ["label", "placeholder", "size", "range", "inline", "presentation"] },
		{ name: "Fechas y horas", props: ["time", "times", "unavailable", "presets", "min"] },
		{ name: "Ayuda y estado", props: ["hint", "error", "required", "disabled"] },
	],
	ColorPicker: [
		{ name: "Lo esencial", props: ["type", "swatches", "swatchesLabel"] },
		{ name: "Según el tipo", props: ["tabs", "defaultModel", "defaultAlpha", "defaultGradientKind"] },
	],
	Input: [
		{ name: "Lo esencial", props: ["label", "type", "size", "placeholder", "disabled"] },
		AYUDA_Y_VALIDACION,
		{
			name: "Iconos y añadidos",
			props: ["icon", "trailing", "prefix", "leadingSelect", "trailingSelect", "trailingButton"],
		},
		{
			name: "Solo con algunos tipos",
			props: ["revealable", "chooseFileLabel", "noFileLabel", "cardLogos"],
		},
	],
	Table: [
		{ name: "Lo esencial", props: ["title", "count", "description", "size"] },
		{ name: "Columnas y filas", props: ["columns", "defaultSort", "rows", "selection", "striped"] },
		{ name: "Acciones, pie y vacío", props: ["actions", "footer", "empty"] },
	],
	NumberInput: [
		{ name: "Lo esencial", props: ["label", "size", "orientation"] },
		{ name: "Valor", props: ["min", "max", "step", "formatOptions"] },
		AYUDA_Y_VALIDACION,
		{ name: "Estado", props: ["disabled"] },
	],
	Select: [
		{ name: "Lo esencial", props: ["label", "placeholder", "options", "size", "type", "searchable"] },
		AYUDA_Y_VALIDACION,
		{ name: "Icono y estado", props: ["icon", "disabled"] },
	],
	Autocomplete: [
		{ name: "Lo esencial", props: ["label", "type", "placeholder", "size"] },
		AYUDA_Y_VALIDACION,
		{ name: "Sugerencias", props: ["options", "filter", "loading"] },
		{ name: "Icono y estado", props: ["icon", "disabled"] },
	],
	MultiSelect: [
		{
			name: "Lo esencial",
			props: ["label", "options", "defaultValue", "placeholder", "display", "size"],
		},
		AYUDA_Y_VALIDACION,
		{ name: "Estado", props: ["disabled"] },
	],
	InlineCTA: [
		{ name: "Lo esencial", props: ["type", "title", "description", "actions"] },
		{ name: "Icono e imagen", props: ["icon", "image"] },
		{ name: "Formulario de correo", props: ["emailLabel", "emailPlaceholder", "submitLabel"] },
		{ name: "Contenido de cada tipo", props: ["plan", "features", "payment", "file"] },
	],
};
