// ContextMenu en el ejemplo interactivo (un fichero por componente: design D4). Its menu starts open: closed, there is nothing
// to see until the right button is pressed.
import { ContextMenu, type ContextMenuProps } from "@jotis-me/react";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

export function Component(props: ContextMenuProps) {
	return <ContextMenu defaultOpen {...props} />;
}

const option = (label: string, value: object[]): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			option("Navegador", [
				{ icon: "ArrowLeft", label: "Atrás" },
				{ icon: "RefreshCw01", label: "Recargar", shortcut: "⌘R" },
				{ divider: true },
				{ icon: "Edit02", label: "Editar página" },
				{ icon: "Star01", label: "Añadir a favoritos" },
			]),
			option("Edición", [
				{ label: "Cortar", shortcut: "⌘X" },
				{ label: "Copiar", shortcut: "⌘C" },
				{ label: "Pegar", shortcut: "⌘V", disabled: true },
				{ divider: true },
				{ icon: "Trash01", label: "Eliminar", danger: true },
			]),
			option("Con submenú", [
				{ icon: "Download01", label: "Descargar" },
				{
					icon: "Send01",
					label: "Compartir",
					items: [{ label: "Por correo" }, { label: "Copiar enlace" }],
				},
				{ icon: "Trash01", label: "Eliminar", danger: true },
			]),
		],
	},
};
