// Test page of the buttons: what only a browser can tell (focus, hover and a narrow box). See e2e/cross-browser/actions.spec.ts.
import { Button, ButtonGroup, CloseButton, Input, SocialButton } from "@jotis-me/react";
import { Star01 } from "@untitledui/icons";
import { useState } from "react";

export function ActionsTest() {
	const [loading, setLoading] = useState(false);
	const [sent, setSent] = useState(0);
	return (
		<div className="flex flex-col items-start gap-4">
			<form
				className="flex flex-wrap gap-2"
				onSubmit={(event) => {
					event.preventDefault();
					setSent(sent + 1);
					setLoading(true);
				}}
			>
				<Input aria-label="Concepto" />
				<Button type="submit" loading={loading}>
					Guardar
				</Button>
				<output>Enviado {sent}</output>
			</form>
			<Button hierarchy="tertiary" onClick={() => setLoading(false)}>
				Terminar
			</Button>
			<Button hierarchy="secondary" href="/start/" disabled>
				Enlace desactivado
			</Button>
			<CloseButton disabled />
			<SocialButton provider="apple" logo={<Star01 />} />
			<SocialButton provider="google" loading={loading} logo={<Star01 />} />
			<div data-narrow="" className="w-[260px]">
				<ButtonGroup
					aria-label="Periodo"
					defaultValue="12 meses"
					items={["12 meses", "30 días", "7 días", "24 horas", "Hoy"].map((label) => ({
						value: label,
						label,
					}))}
				/>
			</div>
		</div>
	);
}
