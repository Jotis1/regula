// MessageInput en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// Each button only shows with its function: here it has all of them, as an app would.
import { Dropdown, MessageInput, type MessageInputProps, Tag } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

const nothing = () => {};

export function Component(props: MessageInputProps) {
	return (
		<MessageInput
			onAttach={nothing}
			onVoice={nothing}
			onEmoji={nothing}
			onShortcuts={nothing}
			{...props}
		/>
	);
}

export const tweaks: Record<string, Tweak> = {
	defaultValue: {
		kind: "content",
		options: [prepared("Un borrador", "Busca un hotel en Oporto para el puente de diciembre.")],
	},
	attachments: {
		kind: "content",
		options: [
			{
				label: "Un archivo",
				value: <Tag>presupuesto.pdf</Tag>,
				code: "<Tag>presupuesto.pdf</Tag>",
				imports: ["Tag"],
			},
		],
	},
	toolbar: {
		kind: "content",
		options: [
			{
				label: "Elegir la respuesta",
				value: <Dropdown label="Rápido" items={[{ label: "Rápido" }, { label: "Con detalle" }]} />,
				code: '<Dropdown label="Rápido" items={[{ label: "Rápido" }, { label: "Con detalle" }]} />',
				imports: ["Dropdown"],
			},
		],
	},
};
