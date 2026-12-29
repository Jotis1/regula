// Vista previa de CalendarView: mes, semana y día, y la semana y el día en 375 px. Va en su propio fichero para que las
// páginas que comparten `data.tsx` no carguen el desplegable de vistas.

import {
	AvatarLabel,
	Button,
	type CalendarEvent,
	CalendarView,
	EventDetail,
	type EventDetailSection,
} from "@jotis-me/react";
import { CheckCircle, Plus, Send01, Ticket01, VideoRecorder } from "@untitledui/icons";
import { useState } from "react";
import { PARTS } from "../../../lib/event-parts";
import { PHOTOS } from "../photos";
import { stack } from "./actions";

const at = (day: number, h: number, m = 0) => new Date(2027, 0, day, h, m);
// Viernes 8 de enero de 2027 a las 14:20, como el Figma
const today = at(8, 14, 20);

const events: CalendarEvent[] = [
	{ date: at(4, 9), title: "Reunión de lunes", duration: 30 },
	{ date: at(4, 11), title: "Planificación", color: "blue", duration: 60 },
	{ date: at(5, 10), title: "Uno a uno con Trillian", color: "pink", duration: 60 },
	{ date: at(5, 15, 30), title: "Ponerse al día", color: "purple", duration: 90 },
	{ date: at(6, 9), title: "Trabajo a fondo", color: "blue", duration: 120 },
	{ date: at(6, 10, 30), title: "Revisión de diseño", color: "indigo", duration: 60 },
	{ date: at(6, 13, 30), title: "Plan de SEO", color: "indigo", duration: 60 },
	{ date: at(6, 15), title: "Evento del barrio", color: "warning", duration: 120 },
	{ date: at(7, 12), title: "Comida con Ford", color: "success", duration: 60 },
	{ date: at(8, 9), title: "Reunión de viernes", duration: 30 },
	{ date: at(8, 10), title: "Arthur x Ford", color: "indigo", duration: 90 },
	{ date: at(8, 13, 30), title: "Demo del producto", color: "indigo", duration: 120 },
	{ date: at(9, 11), title: "Inspección de la casa", color: "orange", duration: 30 },
	{ date: at(10, 13, 30), title: "Fiesta de compromiso", color: "purple", duration: 90 },
];

const add = (
	<Button iconLeading={Plus} size="md">
		Nuevo evento
	</Button>
);

const parts = (label: string) => PARTS.find((p) => p.label === label)?.value as EventDetailSection[];
const nothing = () => {};

/** Pressing an event opens it inside, and pressing a day opens its list. */
function WithDetail() {
	const month = events.map((event, id) => ({
		...event,
		id,
		time: event.date.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" }),
	}));
	const [open, setOpen] = useState<CalendarEvent>();
	const close = () => setOpen(undefined);
	return (
		<CalendarView
			today={today}
			events={month}
			onSelectEvent={setOpen}
			selectedEvent={open?.id}
			onAddEvent={nothing}
			onCloseDetail={close}
			detail={
				open ? (
					<EventDetail
						icon={VideoRecorder}
						color={open.color}
						title={open.title}
						time={open.time}
						date={open.date.toLocaleDateString("es", { day: "numeric", month: "long" })}
						onEdit={nothing}
						onDelete={nothing}
						onClose={close}
						sections={parts("Una reunión")}
					/>
				) : undefined
			}
		/>
	);
}

export function EventDetailExample() {
	const card = "w-90 max-w-full rounded-xl bg-primary shadow-xs ring-1 ring-secondary ring-inset";
	const buttons = { onEdit: nothing, onDelete: nothing, onClose: nothing };
	return (
		<div className="flex flex-wrap items-start gap-6">
			<EventDetail
				{...buttons}
				className={card}
				icon={VideoRecorder}
				color="indigo"
				title="Revisión de diseño"
				time="09:30"
				endTime="10:30"
				date="Jueves, 10 de diciembre"
				actions={<Button iconLeading={VideoRecorder}>Unirse a la videollamada</Button>}
				sections={parts("Una reunión")}
			/>
			<EventDetail
				{...buttons}
				className={card}
				icon={Send01}
				color="blue"
				title="Vuelo a Lisboa"
				date="Martes, 15 de diciembre"
				sections={parts("Un vuelo")}
			/>
			<EventDetail
				{...buttons}
				className={card}
				icon={Ticket01}
				color="pink"
				title="Concierto en el puerto"
				time="21:00"
				endTime="23:30"
				date="Jueves, 17 de diciembre"
				place="Sala del Tajo"
				media={
					<img
						src={PHOTOS[0]?.src}
						alt="El puerto al amanecer"
						className="aspect-video w-full rounded-xl object-cover"
					/>
				}
				sections={parts("Un plan")}
			/>
			<EventDetail
				{...buttons}
				className={card}
				icon={CheckCircle}
				color="orange"
				title="Publicar la web"
				time="11:00"
				date="Martes, 29 de diciembre"
				sections={parts("Una entrega")}
			/>
			<EventDetail className={card} title="Cumpleaños de Trillian" date="Lunes, 21 de diciembre" />
		</div>
	);
}

export function CalendarViewExample() {
	return (
		<div className={stack}>
			<CalendarView
				today={new Date(2026, 9, 29)}
				subtitle="Pagos y recordatorios"
				events={[
					{ date: new Date(2026, 9, 1), title: "Alquiler", time: "650 €", color: "brand" },
					{ date: new Date(2026, 9, 5), title: "Electricidad", color: "gray" },
					{ date: new Date(2026, 9, 15), title: "Seguro coche", color: "indigo" },
					{ date: new Date(2026, 9, 15), title: "Gimnasio", color: "success" },
					{ date: new Date(2026, 9, 15), title: "Netflix", color: "purple" },
					{ date: new Date(2026, 9, 15), title: "Spotify", color: "success" },
					{ date: new Date(2026, 9, 29), title: "Revisión semanal", time: "18:00", color: "blue" },
				]}
			/>
			<CalendarView today={today} defaultView="week" hours={[8, 18]} events={events} actions={add} />
			<CalendarView
				today={today}
				defaultView="day"
				hours={[8, 18]}
				events={events}
				actions={add}
				aside={
					<EventDetail
						title="Demo del producto"
						headingLevel={4}
						time="13:30"
						endTime="15:30"
						date="Viernes, 8 de enero"
						sections={[
							{
								name: "Notas",
								content: (
									<p className="m-0">Presentación del panel nuevo y turno de preguntas.</p>
								),
							},
							{
								name: "Personas",
								content: <AvatarLabel size="sm" name="Arthur Dent" initials="AD" />,
							},
						]}
					/>
				}
			/>
			<div id="with-detail">
				<WithDetail />
			</div>
			<div className="flex flex-wrap items-start gap-6">
				<div style={{ width: 375, maxWidth: "100%" }}>
					<CalendarView today={today} defaultView="week" hours={[8, 18]} events={events} />
				</div>
				<div style={{ width: 375, maxWidth: "100%" }}>
					<CalendarView today={today} defaultView="day" hours={[8, 18]} events={events} />
				</div>
			</div>
		</div>
	);
}
