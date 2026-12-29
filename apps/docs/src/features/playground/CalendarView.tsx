// CalendarView en el ejemplo interactivo (un fichero por componente: design D4): las fechas son objetos `Date`, que no
// viajan como JSON, así que se eligen entre opciones preparadas.
import { Button, type CalendarEvent, CalendarView, DataList, EventDetail } from "@jotis-me/react";
import { type ComponentProps, useState } from "react";
import { prepared, type Tweak } from "../../lib/playground";

/** The code of the copy: what `Component` does here. */
const DETAIL = `<EventDetail
	title="Revisar facturas"
	time="12:00"
	date="Jueves, 29 de octubre"
	onClose={() => setOpen(undefined)}
/>`;

/**
 * The arrows and the list of views work from the chosen view, and the first hour only counts when it is mounted. With
 * `detail`, pressing an event opens it.
 */
export function Component({ view, detail, ...props }: ComponentProps<typeof CalendarView>) {
	const events = props.events?.map((event, id) => ({ ...event, id }));
	const [open, setOpen] = useState<CalendarEvent | undefined>(events?.[5]);
	const close = () => setOpen(undefined);
	const live = detail
		? {
				events,
				onSelectEvent: setOpen,
				selectedEvent: open?.id,
				onCloseDetail: close,
				detail: open ? (
					<EventDetail
						title={open.title}
						time={open.date.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })}
						date={open.date.toLocaleDateString("es", { day: "numeric", month: "long" })}
						onClose={close}
					/>
				) : undefined,
			}
		: {};
	return (
		<CalendarView
			key={`${view} ${props.today} ${props.startHour} ${props.hours}`}
			{...props}
			{...live}
			{...(view ? { defaultView: view, onViewChange: () => {} } : {})}
		/>
	);
}

const at = (day: number, hour = 0, minute = 0) => new Date(2026, 9, day, hour, minute);

export const tweaks: Record<string, Tweak> = {
	events: {
		kind: "content",
		options: [
			{
				label: "Octubre",
				value: [
					{ date: at(5, 10), title: "Reunión de equipo", color: "brand" },
					{ date: at(15, 9, 30), title: "Seguro del coche", color: "warning" },
					{ date: at(27, 12), title: "Dentista", color: "error" },
					{ date: at(29, 9), title: "Desayuno con Ford", color: "brand" },
					{ date: at(29, 10, 30), title: "Llamar al banco", color: "warning", duration: 30 },
					{ date: at(29, 12), title: "Revisar facturas", color: "gray", duration: 90 },
					{ date: at(29, 17), title: "Cierre del mes", color: "success", duration: 90 },
				],
				code: [
					"[",
					'\t{ date: new Date(2026, 9, 5, 10), title: "Reunión de equipo", color: "brand" },',
					'\t{ date: new Date(2026, 9, 15, 9, 30), title: "Seguro del coche", color: "warning" },',
					'\t{ date: new Date(2026, 9, 27, 12), title: "Dentista", color: "error" },',
					'\t{ date: new Date(2026, 9, 29, 9), title: "Desayuno con Ford", color: "brand" },',
					'\t{ date: new Date(2026, 9, 29, 10, 30), title: "Llamar al banco", color: "warning", duration: 30 },',
					'\t{ date: new Date(2026, 9, 29, 12), title: "Revisar facturas", color: "gray", duration: 90 },',
					'\t{ date: new Date(2026, 9, 29, 17), title: "Cierre del mes", color: "success", duration: 90 },',
					"]",
				].join("\n"),
			},
		],
	},
	today: {
		kind: "content",
		options: [
			{
				label: "29 de octubre a las 11:15",
				value: at(29, 11, 15),
				code: "new Date(2026, 9, 29, 11, 15)",
			},
			{ label: "5 de octubre a las 9:00", value: at(5, 9), code: "new Date(2026, 9, 5, 9)" },
		],
	},
	hours: {
		kind: "content",
		options: [prepared("De 8 a 20", [8, 20]), prepared("De 9 a 15", [9, 15])],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Nuevo evento",
				value: <Button>Nuevo evento</Button>,
				code: "<Button>Nuevo evento</Button>",
				imports: ["Button"],
			},
		],
	},
	detail: {
		kind: "content",
		options: [{ label: "El evento que se pulsa", value: true, code: DETAIL, imports: ["EventDetail"] }],
	},
	onAddEvent: {
		kind: "content",
		options: [{ label: "Con añadir", value: () => {}, code: "(date) => create(date)" }],
	},
	aside: {
		kind: "content",
		options: [
			{
				label: "Detalle de un evento",
				value: (
					<div className="p-5">
						<DataList
							layout="stacked"
							items={[
								{ label: "Evento", value: "Revisar facturas" },
								{ label: "Hora", value: "12:00 a 13:30" },
								{ label: "Con", value: "Ford Prefect" },
							]}
						/>
					</div>
				),
				code: [
					'<div className="p-5">',
					"\t<DataList",
					'\t\tlayout="stacked"',
					"\t\titems={[",
					'\t\t\t{ label: "Evento", value: "Revisar facturas" },',
					'\t\t\t{ label: "Hora", value: "12:00 a 13:30" },',
					'\t\t\t{ label: "Con", value: "Ford Prefect" },',
					"\t\t]}",
					"\t/>",
					"</div>",
				].join("\n"),
				imports: ["DataList"],
			},
		],
	},
};
