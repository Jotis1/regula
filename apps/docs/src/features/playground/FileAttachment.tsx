// FileAttachment in the interactive example (one file per component: design D4): the icon is a node, chosen from
// prepared options.
import { FileIcon } from "@untitledui/file-icons";
import type { Tweak } from "../../lib/playground";

export { FileAttachment as Component } from "@jotis-me/react";

const icon = (label: string, type: "pdf" | "jpg" | "xlsx") => ({
	label,
	value: <FileIcon type={type} />,
	code: `<FileIcon type="${type}" />`,
	imports: { "@untitledui/file-icons": ["FileIcon"] },
});

export const tweaks: Record<string, Tweak> = {
	name: { kind: "text" },
	detail: { kind: "text" },
	icon: {
		kind: "content",
		options: [icon("PDF", "pdf"), icon("Imagen", "jpg"), icon("Hoja de cálculo", "xlsx")],
	},
};
