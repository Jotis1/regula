// Puertos de las vistas previas de los componentes de formulario.

import {
	PaymentAmexMd,
	PaymentDiscoverMd,
	PaymentMaestroMd,
	PaymentMastercardMd,
	PaymentVisaMd,
} from "@jotis-me/assets/payments";
import {
	Autocomplete,
	Avatar,
	Button,
	Checkbox,
	DatePicker,
	type DateRange,
	FeaturedIcon,
	FieldGroup,
	FileUpload,
	Input,
	MessageInput,
	MultiSelect,
	NumberInput,
	Radio,
	RadioGroup,
	Select,
	Slider,
	TagInput,
	Textarea,
	TextEditor,
	Toggle,
	VerificationCodeInput,
} from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import { Copy01, CurrencyEuro, Globe01, Mail01, SearchLg, Star01, Users01, Zap } from "@untitledui/icons";
import { useState } from "react";
import { row, stack } from "./actions";

export function InputExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
			<Input
				label="Correo"
				required
				iconLeading={Mail01}
				placeholder="tu@jotis.me"
				hint="Solo lo usamos para avisos."
			/>
			<Input label="Importe" placeholder="0,00" iconTrailing={CurrencyEuro} />
			<Input
				label="Correo"
				iconLeading={Mail01}
				defaultValue="mal@correo"
				error="Introduce un correo válido."
			/>
			<Input label="Usuario" disabled defaultValue="jotis" />
			<Input label="Buscar" size="sm" iconLeading={SearchLg} placeholder="sm" />
			<Input label="Nombre" size="lg" placeholder="lg" />
			<Input label="Web" prefix="https://" placeholder="jotis.me" />
			<Input
				label="Teléfono"
				placeholder="612 345 678"
				leadingSelect={{ label: "Prefijo", options: ["+34", "+351", "+33"], defaultValue: "+34" }}
			/>
			<Input
				label="Importe"
				placeholder="1.000,00"
				trailingSelect={{ label: "Divisa", options: ["EUR", "USD", "GBP"], defaultValue: "EUR" }}
			/>
			<Input label="Contraseña" type="password" defaultValue="secreta1" hint="Al menos 8 caracteres." />
			<Input
				label="Número de tarjeta"
				type="card"
				defaultValue="4242424242424242"
				hint="Se agrupa de cuatro en cuatro."
				cardLogos={{
					visa: <PaymentVisaMd />,
					mastercard: <PaymentMastercardMd />,
					amex: <PaymentAmexMd />,
					maestro: <PaymentMaestroMd />,
					discover: <PaymentDiscoverMd />,
				}}
			/>
			<Input
				label="Web"
				defaultValue="www.jotis.me"
				trailingButton={{ label: "Copiar", icon: Copy01 }}
				hint="Botón pegado al campo."
			/>
			<Input
				label="Fecha del navegador"
				type="datetime-local"
				defaultValue="2028-04-16T10:30"
				hint="Para pedir una fecha, mejor DatePicker."
			/>
			<Input label="Subir archivo" type="file" hint="SVG, PNG, JPG o GIF (máx. 800x400px)." />
		</div>
	);
}

export function TextareaExample() {
	return (
		<div className="grid max-w-[720px] grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
			<Textarea label="Descripción" placeholder="Escribe una nota…" hint="Máximo 280 caracteres." />
			<Textarea
				label="Descripción (sm)"
				size="sm"
				placeholder="Escribe una nota…"
				hint="Máximo 280 caracteres."
			/>
			<TagInput
				multiline
				label="Etiquetas"
				defaultValue={["Diseño", "Marketing"]}
				hint="Dentro del campo."
			/>
			<TagInput
				multiline
				label="Etiquetas fuera"
				defaultValue={["Diseño", "Marketing"]}
				placement="outside"
				hint="Debajo del campo."
			/>
		</div>
	);
}

const MEMBERS = [
	{ value: "arthur", label: "Arthur Dent", supporting: "@arthur", avatar: {} },
	{ value: "ford", label: "Ford Prefect", supporting: "@ford", avatar: {} },
	{ value: "trillian", label: "Trillian", supporting: "@trillian", avatar: {} },
	{ value: "zaphod", label: "Zaphod Beeblebrox", supporting: "@zaphod", avatar: {} },
	{ value: "marvin", label: "Marvin", supporting: "@marvin", avatar: {} },
	{ value: "slartibartfast", label: "Slartibartfast", supporting: "@slartibartfast", avatar: {} },
];

export function SelectExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
			<div className="flex flex-col gap-6">
				<Select
					label="Categoría"
					placeholder="Elige una"
					options={["Hogar", "Transporte", "Ocio", "Suscripciones"]}
				/>
				<Select
					label="Estado"
					defaultValue="activo"
					options={[
						{ value: "activo", label: "Activo", dot: "success" },
						{ value: "pausa", label: "En pausa", dot: "warning" },
						{ value: "baja", label: "De baja", dot: "error" },
					]}
				/>
				<Select
					label="País"
					icon={Globe01}
					defaultValue="es"
					options={[
						{ value: "es", label: "España", supporting: "+34" },
						{ value: "pt", label: "Portugal", supporting: "+351" },
					]}
				/>
				<Select
					label="Categoría"
					placeholder="Elige una"
					options={["Hogar", "Ocio"]}
					error="Elige una categoría."
				/>
			</div>
			<Select label="Responsable" required defaultValue="arthur" options={MEMBERS} defaultOpen />
			<Select
				label="Ciudad"
				searchable
				placeholder="Buscar ciudad"
				hint="Escribe para filtrar la lista."
				options={["Madrid", "Valencia", "Sevilla", "Barcelona", "Bilbao"]}
			/>
			<MultiSelect
				variant="tags"
				label="Equipo"
				defaultValue={["arthur", "ford", "trillian"]}
				options={MEMBERS}
			/>
		</div>
	);
}

export function CheckboxExample() {
	return (
		<div className={stack}>
			<Checkbox label="Recordarme" hint="Mantener la sesión 30 días." defaultChecked />
			<Checkbox label="Selección parcial" indeterminate />
			<Checkbox label="Opción md" size="md" />
			<Checkbox label="Deshabilitado" disabled />
		</div>
	);
}

export function RadioExample() {
	return (
		<div className={row}>
			<Radio name="r" label="Seleccionado" checked readOnly />
			<Radio name="r" label="Sin seleccionar" size="md" />
		</div>
	);
}

export function RadioGroupExample() {
	return (
		<div className="flex flex-col gap-6">
			<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
				<RadioGroup
					label="Avisos"
					required
					hint="Puedes cambiarlo cuando quieras."
					defaultValue="email"
					options={[
						{ value: "email", label: "Por correo" },
						{ value: "app", label: "En la app" },
					]}
				/>
				<RadioGroup
					label="Entrega"
					required
					error="Elige cómo recibirlo."
					options={[
						{ value: "home", label: "A domicilio" },
						{ value: "shop", label: "En tienda" },
					]}
				/>
				<RadioGroup
					label="Idioma"
					disabled
					defaultValue="es"
					options={[
						{ value: "es", label: "Español" },
						{ value: "en", label: "Inglés" },
					]}
				/>
			</div>
			<RadioGroup
				defaultValue="m"
				aria-label="Frecuencia"
				options={[
					{ value: "d", label: "Diario" },
					{ value: "m", label: "Mensual", hint: "Resumen el día 1." },
					{ value: "n", label: "Nunca" },
				]}
			/>
			<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
				<RadioGroup
					variant="card"
					aria-label="Plan"
					defaultValue="equipo"
					options={[
						{
							value: "basico",
							label: "Básico",
							supporting: "10 €/mes",
							hint: "Hasta 10 personas.",
							media: <FeaturedIcon icon={Zap} variant="modern" color="gray" size="sm" />,
						},
						{
							value: "equipo",
							label: "Equipo",
							supporting: "20 €/mes",
							hint: "Hasta 20 personas.",
							media: <FeaturedIcon icon={Users01} variant="modern" color="gray" size="sm" />,
						},
					]}
				/>
				<RadioGroup
					variant="card"
					indicator="checkbox"
					aria-label="Responsable"
					defaultValue="arthur"
					options={[
						{
							value: "arthur",
							label: "Arthur Dent",
							supporting: "@arthur",
							hint: "Producto",
							media: <Avatar initials="AD" size="sm" alt="" />,
						},
						{
							value: "ford",
							label: "Ford Prefect",
							supporting: "@ford",
							hint: "Diseño",
							media: <Avatar initials="FP" size="sm" alt="" />,
						},
					]}
				/>
			</div>
			<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
				<RadioGroup
					variant="icon-simple"
					aria-label="Plan con icono"
					defaultValue="basico"
					options={[
						{
							value: "basico",
							label: "Básico",
							supporting: "10 €/mes",
							hint: "Hasta 10 personas.",
							icon: Star01,
						},
						{
							value: "pro",
							label: "Pro",
							supporting: "20 €/mes",
							hint: "Hasta 20 personas.",
							icon: Zap,
						},
					]}
				/>
				<RadioGroup
					variant="icon-simple"
					indicator="checkbox"
					aria-label="Responsable"
					defaultValue="arthur"
					options={[
						{
							value: "arthur",
							label: "Arthur Dent",
							supporting: "@arthur",
							hint: "Producto, Integraciones",
							avatar: { initials: "AD", alt: "" },
						},
						{
							value: "ford",
							label: "Ford Prefect",
							supporting: "@ford",
							hint: "Frontend, Pagos",
							avatar: { initials: "FP", alt: "" },
						},
					]}
				/>
				<RadioGroup
					variant="icon-simple"
					indicator="checkbox"
					aria-label="Método de pago"
					defaultValue="visa"
					options={[
						{
							value: "visa",
							label: "Visa terminada en 1234",
							hint: "Caduca 06/2028",
							paymentIcon: <PaymentVisaMd />,
						},
						{
							value: "mc",
							label: "Mastercard terminada en 1234",
							hint: "Caduca 08/2029",
							paymentIcon: <PaymentMastercardMd />,
						},
					]}
				/>
				<RadioGroup
					variant="icon-simple"
					size="md"
					aria-label="Plan md"
					defaultValue="pro"
					options={[
						{
							value: "basico",
							label: "Básico",
							supporting: "10 €/mes",
							hint: "Hasta 10 personas.",
							icon: Star01,
						},
						{
							value: "pro",
							label: "Pro",
							supporting: "20 €/mes",
							hint: "Hasta 20 personas.",
							icon: Zap,
						},
					]}
				/>
			</div>
		</div>
	);
}

export function ToggleExample() {
	return (
		<div className={stack}>
			<Toggle label="Notificaciones" hint="Recibe un aviso al vencer un pago." defaultChecked />
			<Toggle label="Modo compacto" size="md" />
			<Toggle label="Deshabilitado" disabled />
			<div className="flex flex-wrap items-center gap-6">
				<Toggle variant="slim" label="Fino" />
				<Toggle variant="slim" label="Fino" defaultChecked />
				<Toggle variant="slim" size="md" label="Fino md" />
				<Toggle variant="slim" size="md" label="Fino md" defaultChecked />
			</div>
		</div>
	);
}

export function SliderExample() {
	const percent = (v: number) => `${v}%`;
	return (
		<div className="flex max-w-[360px] flex-col gap-8">
			<div className="pt-3">
				<Slider defaultValue={40} aria-label="Presupuesto" />
			</div>
			<Slider defaultValue={40} aria-label="Volumen" valuePosition="bottom" format={percent} />
			<Slider defaultValue={40} aria-label="Brillo" valuePosition="top-floating" format={percent} />
			<Slider
				range
				defaultValue={[25, 50]}
				aria-label="Precio"
				valuePosition="bottom"
				format={percent}
			/>
			<Slider
				range
				defaultValue={[25, 50]}
				aria-label="Rango"
				valuePosition="top-floating"
				format={percent}
			/>
			<Slider
				disabled
				defaultValue={40}
				aria-label="Desactivado"
				valuePosition="bottom"
				format={percent}
			/>
		</div>
	);
}

export function FileUploadExample() {
	return (
		<div className="max-w-[512px]">
			<FileUpload
				accept=".csv,.md"
				multiple
				hint="CSV o Markdown (máx. 10 MB)"
				files={[
					{ name: "extracto-octubre.csv", size: 204800, progress: 100, status: "complete" },
					{ name: "notas-reunion.md", size: 12800, progress: 40 },
					{
						name: "foto-ticket.heic",
						size: 3355443,
						status: "error",
						error: "Formato no admitido",
					},
				]}
				onRemove={() => {}}
			/>
			<FileUpload
				className="mt-8"
				accept=".pdf,.mp4,.fig"
				hint="PDF, MP4 o Figma (máx. 50 MB)"
				progressVariant="fill"
				files={[
					{
						name: "requisitos.pdf",
						size: 204800,
						progress: 100,
						status: "complete",
						icon: <FileIcon type="pdf" />,
					},
					{
						name: "grabacion-panel.mp4",
						size: 16_000_000,
						progress: 40,
						icon: <FileIcon type="mp4" />,
					},
					{
						name: "prototipo-final.fig",
						size: 4_200_000,
						progress: 80,
						icon: <FileIcon type="fig" />,
					},
				]}
				onRemove={() => {}}
			/>
		</div>
	);
}

const HORAS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30"];
const HORAS_CON_COMPLETA = HORAS.map((time) =>
	time === "11:00" ? { time, disabled: true, note: "Completa" } : time,
);
const cerradoLosLunes = (day: Date) => day.getDay() === 1;

export function DatePickerExample() {
	return (
		<div className="flex flex-col items-start gap-6">
			<div className="grid w-full max-w-160 gap-4 sm:grid-cols-2">
				<DatePicker
					label="Fecha de nacimiento"
					name="nacimiento"
					hint="Escribe solo los números."
					min={new Date(1900, 0, 1)}
					max={new Date(2026, 9, 29)}
					today={new Date(2026, 9, 29)}
				/>
				<DatePicker
					label="Empieza"
					name="empieza"
					time
					today={new Date(2026, 9, 29)}
					defaultValue={{ start: new Date(2026, 9, 29, 10, 30) }}
				/>
			</div>
			<DatePickerRango />
			<FiltroPorFechas />
			<DatePicker
				inline
				today={new Date(2026, 9, 29)}
				unavailable={cerradoLosLunes}
				times={HORAS_CON_COMPLETA}
				defaultValue={{ start: new Date(2026, 9, 15), time: "10:30" }}
				labels={{ dialog: "Selector de fecha y hora" }}
			/>
			<DatePicker
				presentation="modal"
				today={new Date(2026, 9, 29)}
				times={HORAS}
				label="Cita (modal)"
			/>
		</div>
	);
}

/** The app rules the range: a button outside takes it away. */
function FiltroPorFechas() {
	const [periodo, setPeriodo] = useState<DateRange>({
		start: new Date(2026, 9, 6),
		end: new Date(2026, 9, 17),
	});
	return (
		<div className="flex flex-wrap items-end gap-3">
			<DatePicker
				range
				label="Periodo"
				today={new Date(2026, 9, 29)}
				value={periodo}
				onApply={setPeriodo}
			/>
			<Button
				hierarchy="tertiary"
				size="sm"
				disabled={!periodo.start}
				onClick={() => setPeriodo({ start: null, end: null })}
			>
				Quitar filtros
			</Button>
		</div>
	);
}

function DatePickerRango() {
	return (
		<DatePicker
			range
			inline
			today={new Date(2026, 9, 29)}
			defaultValue={{ start: new Date(2026, 9, 6), end: new Date(2026, 9, 17) }}
			presets={[
				{ label: "Hoy", start: new Date(2026, 9, 29) },
				{ label: "Últimos 7 días", start: new Date(2026, 9, 22), end: new Date(2026, 9, 29) },
				{ label: "Este mes", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) },
				{ label: "Mes pasado", start: new Date(2026, 8, 1), end: new Date(2026, 8, 30) },
				{ label: "Este año", start: new Date(2026, 0, 1), end: new Date(2026, 11, 31) },
			]}
		/>
	);
}

export function TextEditorExample() {
	const text =
		"<p>Revisar el <b>seguro del coche</b> antes del 15.</p><p>Comparar <i>dos ofertas</i> y llamar al banco.</p>";
	return (
		<div className="grid max-w-[1040px] grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-x-8 gap-y-10">
			<TextEditor
				label="Notas"
				maxLength={500}
				defaultValue="<p>Revisar el <b>seguro del coche</b> antes del 15.</p><ul><li>Comparar dos ofertas</li><li>Llamar al banco</li></ul>"
			/>
			<TextEditor label="Simple" toolbar="simple" size="sm" maxLength={500} defaultValue={text} />
			<TextEditor
				className="col-span-full"
				label="Avanzada"
				toolbar="advanced"
				maxLength={500}
				defaultValue={text}
				onGenerate={() => {}}
			/>
			<TextEditor
				label="Flotante"
				toolbar="floating"
				size="sm"
				hint="Selecciona texto para ver la barra."
				defaultValue={text}
			/>
		</div>
	);
}

export function MessageInputExample() {
	return (
		<div className="max-w-[560px]">
			<MessageInput placeholder="Pregunta a Regula…" onAttach={() => {}} onSend={() => {}} />
			<div className="mt-8 flex flex-col gap-6">
				<MessageInput variant="minimal" placeholder="Mensaje" onSend={() => {}} />
				<MessageInput
					variant="textarea"
					placeholder="Mensaje"
					onVoice={() => {}}
					onAttach={() => {}}
					onEmoji={() => {}}
					onSend={() => {}}
				/>
				<MessageInput
					variant="advanced"
					placeholder="Pregúntame lo que quieras…"
					onVoice={() => {}}
					onShortcuts={() => {}}
					onAttach={() => {}}
					onSend={() => {}}
					toolbar={
						<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary">
							Regula
						</span>
					}
				/>
			</div>
		</div>
	);
}

export function NumberInputExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
			<NumberInput
				label="Invitados"
				required
				defaultValue={2}
				min={1}
				max={12}
				hint="Hasta 12 personas."
			/>
			<NumberInput label="Horas" orientation="vertical" defaultValue={1.5} step={0.5} min={0} />
			<NumberInput label="Noches" defaultValue={20} error="Como mucho, 14." />
			<NumberInput label="Plazas" disabled defaultValue={4} />
		</div>
	);
}

export function TagInputExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
			<TagInput
				label="Etiquetas"
				required
				defaultValue={["diseño", "código"]}
				hint="Enter o coma para añadir."
			/>
			<TagInput label="Temas" placement="outside" defaultValue={["finanzas", "hogar", "viajes"]} />
			<TagInput label="Palabras clave" error="Pon al menos una." />
			<TagInput label="Archivadas" disabled defaultValue={["2025"]} />
		</div>
	);
}

export function VerificationCodeInputExample() {
	return (
		<div className="flex flex-col gap-6">
			<VerificationCodeInput
				label="Código de verificación"
				defaultValue="482"
				hint="Te lo hemos enviado a tu@jotis.me."
			/>
			<VerificationCodeInput
				label="PIN"
				digits={4}
				size="sm"
				defaultValue="7351"
				error="Ese PIN no es."
			/>
		</div>
	);
}

const TEAMS = [
	{ value: "ing", label: "Ingeniería", supporting: "12 usuarios" },
	{ value: "dis", label: "Diseño", supporting: "10 usuarios" },
	{ value: "pro", label: "Producto", supporting: "6 usuarios" },
	{ value: "mkt", label: "Márketing", supporting: "8 usuarios" },
	{ value: "ven", label: "Ventas" },
	{ value: "cli", label: "Atención al cliente", supporting: "4 usuarios" },
	{ value: "ope", label: "Operaciones", supporting: "2 usuarios" },
];
// Suma los usuarios de los equipos elegidos para el apoyo del resumen, como el Figma («16 usuarios»).
const users = (selected: { supporting?: unknown }[]) =>
	`${selected.reduce((n, o) => n + (Number.parseInt(String(o.supporting ?? "0"), 10) || 0), 0)} usuarios`;

export function MultiSelectExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
			<div className="flex flex-col gap-6">
				<MultiSelect
					label="Equipos"
					required
					options={TEAMS}
					placeholder="Elige equipos"
					hint="Quién verá el informe."
				/>
				<MultiSelect
					label="Equipos"
					options={TEAMS}
					defaultValue={["ing", "dis"]}
					summarySupporting={users}
				/>
				<MultiSelect
					label="Equipos"
					options={TEAMS}
					placeholder="Elige equipos"
					error="Elige al menos uno."
				/>
			</div>
			<MultiSelect
				label="Equipos"
				options={TEAMS}
				defaultValue={["ing", "dis"]}
				summarySupporting={users}
				defaultOpen
			/>
		</div>
	);
}

const CITIES = ["Barcelona", "Bilbao", "Madrid", "Málaga", "Sevilla", "Valencia", "Zaragoza"];

export function AutocompleteExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
			<Autocomplete
				type="email"
				label="Correo"
				icon={Mail01}
				placeholder="tu@jotis.me"
				hint="Prueba con arthur@gm o arthur@gmai.com."
			/>
			<Autocomplete label="Ciudad" options={CITIES} placeholder="Madrid" hint="O escribe otra." />
			<Autocomplete label="Ciudad" options={CITIES} defaultValue="Mal" loading />
			<Autocomplete label="Ciudad" required options={CITIES} error="Di dónde vives." />
			<Autocomplete size="sm" label="Ciudad" options={CITIES} placeholder="Madrid" />
			<Autocomplete label="Ciudad" options={CITIES} defaultValue="Madrid" disabled />
		</div>
	);
}

export function FieldGroupExample() {
	const channels = (
		<>
			<Checkbox label="Correo" defaultChecked />
			<Checkbox label="Móvil" />
			<Checkbox label="Resumen semanal" />
		</>
	);
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
			<FieldGroup label="Avisos" hint="Puedes elegir varios.">
				{channels}
			</FieldGroup>
			<FieldGroup
				label="Avisos"
				hint="Por dónde te avisamos."
				variant="card"
				required
				error="Elige al menos uno."
			>
				{channels}
			</FieldGroup>
			<FieldGroup label="Dirección" variant="card">
				<Input label="Calle" placeholder="Calle Mayor, 1" />
			</FieldGroup>
			<FieldGroup label="Avisos" variant="card" disabled>
				{channels}
			</FieldGroup>
		</div>
	);
}
