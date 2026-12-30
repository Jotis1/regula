// Vista previa de Message: el de siempre y los nueve tipos del Figma, con reacciones, estado y panel de acciones.

// regula-ignore-all CNT-007: the reactions are what people leave in a chat
import { Message, type MessageReaction } from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import { Copy01, Edit02, RefreshCw01, Stars02 } from "@untitledui/icons";

const ford = { author: "Ford Prefect", avatar: { initials: "FP" }, online: true, time: "Viernes 14:20" };
const reacciones: MessageReaction[] = [
	{ emoji: "❤️", label: "Me encanta" },
	{ emoji: "👌", count: 2, label: "Perfecto", reacted: true },
];
const onReact = () => {};
const bloque = (clase: string) => <div className={`aspect-[4/3] w-full ${clase}`} />;

export function MessageExample() {
	return (
		<div className="flex flex-col gap-10">
			<div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 560 }}>
				<Message author="Regula" avatar={{ initials: "Re" }} time="Jueves 18:02">
					He encontrado tres aspiradoras escoba por debajo de 300 €. ¿Te las comparo por autonomía?
				</Message>
				<Message sent time="Jueves 18:03">
					Sí, y quita las que no tengan batería extraíble.
				</Message>
				<Message author="Regula" avatar={{ initials: "Re" }} type="typing" />
			</div>
			<div className="grid grid-cols-2 items-start max-sm:grid-cols-1 gap-x-8 gap-y-6">
				<Message type="message" {...ford} reactions={reacciones} onReact={onReact}>
					Hola, Arthur, ¿puedes revisar el último diseño?
				</Message>
				<Message
					type="message"
					sent
					time="Viernes 14:20"
					status="read"
					actions={[
						{ icon: Stars02, label: "Mejorar con IA" },
						{ icon: Edit02, label: "Editar" },
						{ icon: RefreshCw01, label: "Volver a generar" },
						{ icon: Copy01, label: "Copiar" },
					]}
				>
					Claro, hoy lo miro.
				</Message>
				<Message
					type="reply"
					sent
					time="Viernes 14:20"
					status="read"
					reply="Hola, Arthur, ¿puedes revisar el último diseño?"
					reactions={reacciones}
				>
					Claro, hoy lo miro.
				</Message>
				<Message
					type="file"
					{...ford}
					file={{ name: "Captura del diseño.jpg", size: "1,2 MB", icon: <FileIcon type="jpg" /> }}
					reactions={reacciones}
				/>
				<Message type="audio" {...ford} audio={{ duration: "00:28" }} reactions={reacciones} />
				<Message
					type="image"
					sent
					time="Viernes 14:20"
					status="unread"
					media={{ node: bloque("bg-utility-brand-200"), name: "Fondo.jpg", size: "128 KB" }}
				/>
				<Message
					type="video"
					{...ford}
					media={{ node: bloque("bg-utility-neutral-300") }}
					reactions={reacciones}
				/>
				<Message
					type="link-preview"
					{...ford}
					link={{ url: "https://regula.jotis.me", image: bloque("bg-utility-purple-200") }}
				/>
				<Message
					type="link"
					{...ford}
					link={{
						url: "https://regula.jotis.me",
						title: "Regula: el sistema de diseño de jotis.me",
						description: "Componentes, tokens e iconos.",
					}}
				/>
				<Message type="message" sent time="Viernes 14:21" status="failed" onRetry={() => {}}>
					¿Te va bien a las cinco?
				</Message>
				<Message type="typing" {...ford} />
			</div>
		</div>
	);
}
