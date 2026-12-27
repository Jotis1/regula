// Test page of the dates, the colors and the editor: what only a browser can tell. See
// e2e/cross-browser/date-color-editor.spec.ts.
import { Button, ColorPicker, ColorPickerDropdown, DatePicker, TextEditor } from "@jotis-me/react";
import { useState } from "react";

const TODAY = new Date(2026, 9, 29);

export function DateColorEditorTest() {
	const [sent, setSent] = useState(0);
	const [html, setHtml] = useState("");
	return (
		<div className="flex max-w-160 flex-col gap-6">
			<form
				aria-label="Informe"
				className="flex flex-col items-start gap-4"
				onSubmit={(event) => {
					event.preventDefault();
					setSent(sent + 1);
				}}
			>
				<DatePicker
					range
					required
					label="Periodo"
					today={TODAY}
					presets={[
						{ label: "Este mes", start: new Date(2026, 9, 1), end: new Date(2026, 9, 31) },
						{ label: "Mes pasado", start: new Date(2026, 8, 1), end: new Date(2026, 8, 30) },
						{ label: "Este año", start: new Date(2026, 0, 1), end: new Date(2026, 11, 31) },
					]}
				/>
				<DatePicker
					range
					label="Comparar con"
					today={TODAY}
					defaultValue={{ start: new Date(2025, 9, 1), end: new Date(2025, 9, 31) }}
				/>
				<DatePicker
					label="Cita"
					today={TODAY}
					times={["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00"]}
				/>
				<Button type="submit">Enviar</Button>
				<output>Enviado {sent}</output>
			</form>
			<div className="w-60">
				<ColorPickerDropdown trigger="select" label="Color de la etiqueta" />
			</div>
			<div className="dark-mode bg-primary p-4">
				<ColorPicker type="swatch" defaultValue="#fde047" />
			</div>
			<TextEditor label="Notas" maxLength={20} onChange={setHtml} />
			<output aria-label="HTML">{html}</output>
			<TextEditor label="Con imágenes" toolbar="advanced" />
			<TextEditor label="Flotante" toolbar="floating" />
			{/* What to copy from: a paragraph with the format of another program */}
			<div id="source" contentEditable suppressContentEditableWarning>
				{/* color-fijo: the black text of another program */}
				<p style={{ color: "#000000", fontFamily: "Courier New", fontSize: 30 }}>
					Pegado <b>aquí</b>
				</p>
				<ul>
					<li>Uno</li>
				</ul>
			</div>
		</div>
	);
}
