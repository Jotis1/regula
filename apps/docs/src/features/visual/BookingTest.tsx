// Test page of what an app of bookings showed. See e2e/cross-browser/booking.spec.ts.
import {
	Autocomplete,
	Button,
	Checkbox,
	Container,
	DatePicker,
	FieldGroup,
	FilterBar,
	Footer,
	Input,
	RadioGroup,
} from "@jotis-me/react";
import { useState } from "react";

const TODAY = new Date(2026, 9, 29);
const LUNCH = [
	{ value: "13:30", label: "13:30", disabled: true },
	{ value: "14:30", label: "14:30" },
];
const DINNER = [
	{ value: "20:30", label: "20:30" },
	{ value: "21:30", label: "21:30" },
];
const VIEWS = [
	{ value: "hoy", label: "Hoy" },
	{ value: "semana", label: "Semana" },
	{ value: "todas", label: "Todas" },
];

const mondays = (day: Date) => day.getDay() === 1;
/** On Saturdays 14:30 is taken, and on Sundays there is no dinner. */
const times = (day: Date | null) => [
	"13:30",
	day?.getDay() === 6 ? { time: "14:30", disabled: true, note: "Completa" } : "14:30",
	...(day?.getDay() === 0 ? [] : ["20:30", "21:30"]),
];

function Search({ name, width }: { name: string; width?: number }) {
	const [query, setQuery] = useState("");
	return (
		<div data-bar={name} className="max-w-full" style={{ width }}>
			<FilterBar
				segments={VIEWS}
				defaultSegment="hoy"
				searchValue={query}
				onSearch={setQuery}
				extra={
					<Button hierarchy="secondary" size="sm" onClick={() => setQuery("")}>
						Quitar filtros
					</Button>
				}
			/>
		</div>
	);
}

export function BookingTest() {
	const [time, setTime] = useState("");
	const [applied, setApplied] = useState("");
	return (
		<div className="bg-primary font-body">
			<Container as="main" className="flex flex-col gap-8 py-6">
				<h1 data-edge="page" className="m-0 text-xl font-semibold text-primary">
					Lo que enseñó la app de reservas
				</h1>
				<div data-times={time} className="flex max-w-100 flex-col gap-4">
					<Button>Antes</Button>
					<RadioGroup label="Comida" options={LUNCH} value={time} onChange={setTime} />
					<RadioGroup
						label="Cena"
						appearance="card"
						options={DINNER}
						value={time}
						onChange={setTime}
					/>
					<Button>Después</Button>
				</div>
				<div data-errors="" className="flex max-w-100 flex-col gap-4">
					<RadioGroup label="En lista" options={DINNER} defaultValue="20:30" error />
					<RadioGroup
						label="En tarjetas"
						appearance="card"
						options={DINNER}
						defaultValue="20:30"
						error
					/>
					<Input label="Nombre" error="Escribe tu nombre." />
					<Autocomplete label="Correo" type="email" error="Escribe tu correo." />
				</div>
				<div className="max-w-100">
					<FieldGroup label="Alergias" hint="Las de cualquiera de la mesa." error="Elige alguna.">
						<Checkbox label="Gluten" />
						<Input label="Otras" />
					</FieldGroup>
				</div>
				<Search name="narrow" width={328} />
				<Search name="wide" />
				{/* It has no width of its own here: it is as wide as what it holds */}
				<div className="flex">
					<Search name="row" />
				</div>
				<div data-applied={applied} className="flex flex-col items-start gap-6">
					<DatePicker
						label="Día de la reserva"
						presentation="modal"
						today={TODAY}
						unavailable={mondays}
						times={times}
						onApply={({ start, time }) => setApplied(`${start?.getDate() ?? ""} ${time ?? ""}`)}
					/>
					<DatePicker
						inline
						today={TODAY}
						unavailable={mondays}
						times={times}
						labels={{ dialog: "Mesa" }}
					/>
					<DatePicker
						inline
						range
						today={TODAY}
						unavailable={mondays}
						labels={{ dialog: "Vacaciones" }}
					/>
					<DatePicker
						label="Día en desplegable"
						today={TODAY}
						unavailable={mondays}
						labels={{ pickDate: "Abrir desplegable" }}
					/>
				</div>
			</Container>
			<Footer
				type="small-01"
				brand={
					<span data-edge="footer" className="text-primary">
						La Lonja
					</span>
				}
				copyright="© 2026 La Lonja"
			/>
		</div>
	);
}
