// Test page of the form fields: what only a browser can tell. See e2e/cross-browser/fields.spec.ts.
import {
	Button,
	Input,
	MultiSelect,
	RadioGroup,
	Slider,
	TagInput,
	VerificationCodeInput,
} from "@jotis-me/react";
import { useState } from "react";

export function FieldsTest() {
	const [code, setCode] = useState("123456");
	const [sent, setSent] = useState(0);
	return (
		<form
			className="flex w-[360px] flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				setSent(sent + 1);
			}}
		>
			<VerificationCodeInput label="Código" size="sm" value={code} onChange={setCode} />
			<Input label="Tarjeta" type="card" defaultValue="4111222233334444" />
			<TagInput label="Temas" />
			<MultiSelect
				label="Equipo"
				required
				name="equipo"
				placeholder="Elige a alguien"
				options={["Arthur", "Ford"]}
			/>
			<RadioGroup
				label="Turno"
				name="turno"
				required
				options={[
					{ value: "m", label: "Mañana" },
					{ value: "t", label: "Tarde" },
				]}
			/>
			<Slider aria-label="Volumen" name="volumen" formatValue={(v) => `${v} %`} />
			<Button type="submit">Enviar</Button>
			<output>Enviado {sent}</output>
		</form>
	);
}
