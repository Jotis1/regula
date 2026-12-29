// EventDetail en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { Button } from "@jotis-me/react";
import { VideoRecorder } from "@untitledui/icons";
import puerto from "../../assets/photos/puerto.webp?url";
import { PARTS } from "../../lib/event-parts";
import type { Tweak } from "../../lib/playground";

export { EventDetail as Component } from "@jotis-me/react";

const handler = (label: string): Tweak => ({
	kind: "content",
	options: [{ label, value: () => {}, code: "() => {}" }],
});

export const tweaks: Record<string, Tweak> = {
	sections: { kind: "content", options: PARTS },
	media: {
		kind: "content",
		options: [
			{
				label: "Una foto",
				value: (
					<img
						src={puerto}
						alt="El puerto"
						className="aspect-video w-full rounded-xl object-cover"
					/>
				),
				code: '<img src="/fotos/puerto.webp" alt="El puerto" className="aspect-video w-full rounded-xl object-cover" />',
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Unirse",
				value: <Button iconLeading={VideoRecorder}>Unirse a la videollamada</Button>,
				code: "<Button iconLeading={VideoRecorder}>Unirse a la videollamada</Button>",
				imports: { "@jotis-me/react": ["Button"], "@untitledui/icons": ["VideoRecorder"] },
			},
		],
	},
	onEdit: handler("Con editar"),
	onDelete: handler("Con eliminar"),
	onClose: handler("Con cerrar"),
};
