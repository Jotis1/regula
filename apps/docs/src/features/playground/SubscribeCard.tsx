// SubscribeCard en el ejemplo interactivo: un fichero por componente para que cada pagina cargue solo el suyo (design D4).
import { Checkbox, SubscribeCard, type SubscribeCardProps } from "@jotis-me/react";
import { useEffect, useRef } from "react";
import type { Tweak } from "../../lib/playground";
import { node } from "./lib/options";

const wait = () => new Promise((done) => setTimeout(done, 1000));
const SENT = () => wait();
const FAILED = () => wait().then(() => Promise.reject(new Error("Sin conexión")));

/** The answer is only seen after sending: choosing one fills the form in and sends it. */
export function Component(props: SubscribeCardProps) {
	const { onSubscribe } = props;
	const box = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const form = box.current?.querySelector("form");
		const email = form?.querySelector<HTMLInputElement>("input[type=email]");
		if (!onSubscribe || !form || !email) return;
		email.value = "arthur@jotis.me";
		const consent = form.querySelector<HTMLInputElement>("input[type=checkbox]");
		if (consent && !consent.checked) consent.click();
		form.requestSubmit();
	}, [onSubscribe]);
	return (
		<div ref={box} className="mx-auto w-full max-w-96">
			<SubscribeCard
				key={onSubscribe === FAILED ? "failed" : onSubscribe ? "sent" : "still"}
				{...props}
			/>
		</div>
	);
}

export const tweaks: Record<string, Tweak> = {
	onSubscribe: {
		kind: "content",
		options: [
			{ label: "Se envía bien", value: SENT, code: "async (email) => console.log(email)" },
			{
				label: "Falla el envío",
				value: FAILED,
				code: 'async () => Promise.reject(new Error("Sin red"))',
			},
		],
	},
	children: {
		kind: "content",
		options: [
			node(
				"Casilla de permiso",
				<Checkbox name="permiso" required label="Quiero recibir el boletín" />,
				'<Checkbox name="permiso" required label="Quiero recibir el boletín" />',
				["Checkbox"],
			),
		],
	},
};
