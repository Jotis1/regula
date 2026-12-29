// The groups of four events, painted and written: the interactive example of EventDetail and its preview share them.
import { AvatarLabel, Checkbox } from "@jotis-me/react";
import { File04, Link01, Send01 } from "@untitledui/icons";
import type { ContentOption } from "./playground";

const file =
	"flex items-center gap-2 rounded-sm py-1 font-semibold text-secondary no-underline hover:underline";
const icon = "-ml-0.5 flex-none text-fg-quaternary";
const row = "flex items-center justify-between gap-3";
const route = `${row} rounded-xl bg-utility-blue-50 p-4`;
const hour = "block text-display-xs font-bold text-primary";
const strong = "block text-md font-semibold text-primary";

export const PARTS: ContentOption[] = [
	{
		label: "Una reunión",
		value: [
			{
				name: "Notas",
				content: <p className="m-0">Elegir una de las tres portadas y cerrar los colores.</p>,
			},
			{
				name: "Personas",
				label: "Van 2 de 3",
				content: (
					<>
						<div className={row}>
							<AvatarLabel size="sm" name="Arthur Dent" initials="AD" />
							<span className="text-tertiary">Organiza</span>
						</div>
						<AvatarLabel size="sm" name="Trillian Astra" initials="TA" />
						<div className={row}>
							<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
							<span className="text-tertiary">Sin responder</span>
						</div>
					</>
				),
			},
			{
				name: "Archivos",
				content: (
					<a href="#portada" className={file}>
						<File04 size={20} aria-hidden="true" className={icon} />
						Propuesta de portada
					</a>
				),
			},
		],
		code: `[
	{
		name: "Notas",
		content: <p className="m-0">Elegir una de las tres portadas y cerrar los colores.</p>,
	},
	{
		name: "Personas",
		label: "Van 2 de 3",
		content: (
			<>
				<div className="${row}">
					<AvatarLabel size="sm" name="Arthur Dent" initials="AD" />
					<span className="text-tertiary">Organiza</span>
				</div>
				<AvatarLabel size="sm" name="Trillian Astra" initials="TA" />
				<div className="${row}">
					<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
					<span className="text-tertiary">Sin responder</span>
				</div>
			</>
		),
	},
	{
		name: "Archivos",
		content: (
			<a href="#portada" className="${file}">
				<File04 size={20} aria-hidden="true" className="${icon}" />
				Propuesta de portada
			</a>
		),
	},
]`,
		imports: { "@jotis-me/react": ["AvatarLabel"], "@untitledui/icons": ["File04"] },
	},
	{
		label: "Un vuelo",
		value: [
			{
				name: "Trayecto",
				content: (
					<div className={route}>
						<p className="m-0">
							<strong className={hour}>07:40</strong> Madrid
						</p>
						<p className="m-0 flex flex-col items-center gap-1">
							<Send01 size={20} aria-hidden="true" className="text-utility-blue-600" />
							<span>1 h 20 min</span>
						</p>
						<p className="m-0 text-right">
							<strong className={hour}>08:00</strong> Lisboa
						</p>
					</div>
				),
			},
			{
				name: "Embarque",
				content: (
					<div className={row}>
						<p className="m-0">
							<strong className={strong}>Puerta J42</strong> Terminal 4
						</p>
						<p className="m-0 text-right">
							<strong className={strong}>Asiento 12A</strong> Vuelo HG 042
						</p>
					</div>
				),
			},
			{
				name: "Personas",
				content: (
					<>
						<AvatarLabel size="sm" name="Arthur Dent" initials="AD" />
						<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
					</>
				),
			},
		],
		code: `[
	{
		name: "Trayecto",
		content: (
			<div className="${route}">
				<p className="m-0">
					<strong className="${hour}">07:40</strong> Madrid
				</p>
				<p className="m-0 flex flex-col items-center gap-1">
					<Send01 size={20} aria-hidden="true" className="text-utility-blue-600" />
					<span>1 h 20 min</span>
				</p>
				<p className="m-0 text-right">
					<strong className="${hour}">08:00</strong> Lisboa
				</p>
			</div>
		),
	},
	{
		name: "Embarque",
		content: (
			<div className="${row}">
				<p className="m-0">
					<strong className="${strong}">Puerta J42</strong> Terminal 4
				</p>
				<p className="m-0 text-right">
					<strong className="${strong}">Asiento 12A</strong> Vuelo HG 042
				</p>
			</div>
		),
	},
	{
		name: "Personas",
		content: (
			<>
				<AvatarLabel size="sm" name="Arthur Dent" initials="AD" />
				<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
			</>
		),
	},
]`,
		imports: { "@jotis-me/react": ["AvatarLabel"], "@untitledui/icons": ["Send01"] },
	},
	{
		label: "Un plan",
		value: [
			{
				name: "Personas",
				content: (
					<>
						<AvatarLabel size="sm" name="Trillian Astra" initials="TA" />
						<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
					</>
				),
			},
			{
				name: "Enlaces",
				content: (
					<a href="#entradas" className={file}>
						<Link01 size={20} aria-hidden="true" className={icon} />
						Entradas
					</a>
				),
			},
		],
		code: `[
	{
		name: "Personas",
		content: (
			<>
				<AvatarLabel size="sm" name="Trillian Astra" initials="TA" />
				<AvatarLabel size="sm" name="Ford Prefect" initials="FP" />
			</>
		),
	},
	{
		name: "Enlaces",
		content: (
			<a href="#entradas" className="${file}">
				<Link01 size={20} aria-hidden="true" className="${icon}" />
				Entradas
			</a>
		),
	},
]`,
		imports: { "@jotis-me/react": ["AvatarLabel"], "@untitledui/icons": ["Link01"] },
	},
	{
		label: "Una entrega",
		value: [
			{
				name: "Tareas",
				label: "Falta 1 de 3",
				content: (
					<>
						<Checkbox label="Revisar los textos" defaultChecked />
						<Checkbox label="Probarla en el móvil" defaultChecked />
						<Checkbox label="Publicar" />
					</>
				),
			},
		],
		code: `[
	{
		name: "Tareas",
		label: "Falta 1 de 3",
		content: (
			<>
				<Checkbox label="Revisar los textos" defaultChecked />
				<Checkbox label="Probarla en el móvil" defaultChecked />
				<Checkbox label="Publicar" />
			</>
		),
	},
]`,
		imports: ["Checkbox"],
	},
];
