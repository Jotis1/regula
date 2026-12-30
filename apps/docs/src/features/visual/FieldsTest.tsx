// Test page of the form fields: what only a browser can tell. See e2e/cross-browser/fields.spec.ts.
import {
	Autocomplete,
	Button,
	Input,
	MultiSelect,
	NumberInput,
	RadioGroup,
	Select,
	Slider,
	TagInput,
	VerificationCodeInput,
} from "@jotis-me/react";
import { useState } from "react";

/** Three fields of React Aria, with an error that the app only takes away on sending again. */
function Booking() {
	const [sent, setSent] = useState(0);
	const error = sent === 1 ? "No hay sitio" : undefined;
	return (
		<form
			aria-label="Reserva"
			className="mt-6 flex w-[360px] max-w-full flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				setSent(sent + 1);
			}}
		>
			<Select label="Turno" required placeholder="Elige" options={["Comida", "Cena"]} error={error} />
			<Autocomplete label="Barrio" required options={["Centro"]} error={error} />
			<NumberInput label="Personas" required error={error} />
			<Button type="submit">Reservar</Button>
			<output>Reservado {sent}</output>
		</form>
	);
}

const LONG = "Departamento de Administración y Recursos Humanos";

/** Fields of every kind, emptied and sent, in a narrow screen too. The code 111111 is wrong. */
function Signup() {
	const [code, setCode] = useState("");
	const [sent, setSent] = useState("");
	return (
		<form
			aria-label="Alta"
			className="mt-6 flex w-[288px] flex-col gap-4"
			onSubmit={(event) => {
				event.preventDefault();
				setSent([...new FormData(event.currentTarget)].map(([k, v]) => `${k}=${v}`).join("&"));
			}}
		>
			<VerificationCodeInput
				label="Clave"
				size="sm"
				value={code}
				onChange={setCode}
				onComplete={(done) => {
					if (done === "111111") setCode("");
				}}
			/>
			<Select label="Sala" name="sala" options={["Uno", "Dos"]} defaultValue="Dos" />
			<Select searchable label="Zona" name="zona" options={["Norte", "Sur"]} defaultValue="Sur" />
			<MultiSelect display="tags" label="Áreas" name="area" options={[LONG]} defaultValue={[LONG]} />
			<Input
				label="Extensión"
				leadingSelect={{ label: "Departamento", name: "dep", options: [LONG, "IT"] }}
			/>
			<RadioGroup label="Pago" options={[{ value: "t", label: "Tarjeta" }]} defaultValue="t" />
			<TagInput label="Avisos" name="aviso" required defaultValue={[LONG]} />
			<Autocomplete label="Correo" type="email" />
			<NumberInput label="Precio" formatOptions={{ style: "currency", currency: "EUR" }} />
			<Button type="submit">Apuntarse</Button>
			<Button type="reset" hierarchy="secondary">
				Vaciar
			</Button>
			<output>{sent}</output>
		</form>
	);
}

export function FieldsTest() {
	const [code, setCode] = useState("123456");
	const [sent, setSent] = useState(0);
	// Drawn by the browser alone, as in a modal: a native select then has no first option of its own
	const [shown, setShown] = useState(false);
	return (
		<>
			<form
				className="flex w-[360px] max-w-full flex-col gap-4"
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
			<Booking />
			{shown ? <Signup /> : <Button onClick={() => setShown(true)}>Abrir el alta</Button>}
		</>
	);
}
