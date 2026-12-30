// Test page of the notices with long texts: what only a browser can tell. See e2e/cross-browser/notices.spec.ts.
import {
	Alert,
	Avatar,
	Banner,
	Button,
	EmptyState,
	Modal,
	Notification,
	ProgressBar,
	ProgressCircle,
	Slideout,
	ToastProvider,
	useToast,
} from "@jotis-me/react";
import { type ReactNode, useRef, useState } from "react";

const FILE = "informe_de_ventas_del_tercer_trimestre_con_anexos_definitivo_v12.pdf";
const noop = () => {};
const LINKS = (
	<>
		<Button hierarchy="link-gray">Descartar este aviso ahora</Button>
		<Button hierarchy="link-color">Ver todos los cambios</Button>
	</>
);
const BUTTONS = (
	<>
		<Button size="sm" hierarchy="secondary">
			Más información sobre esto
		</Button>
		<Button size="sm">Actualizar ahora mismo</Button>
	</>
);
const PEOPLE = ["AB", "CD", "EF", "GH", "IJ", "KL"].map((i) => <Avatar key={i} initials={i} />);

/** Every one of them has to fit in its own box: the text, the buttons and the X. */
const CASES: Record<string, ReactNode> = {
	alert: <Alert title={FILE} description={FILE} actions={LINKS} onClose={noop} />,
	"alert-one-button": (
		<Alert
			title="Aviso"
			onClose={noop}
			actions={<Button hierarchy="link-color">Ver todos los cambios de la última versión</Button>}
		/>
	),
	notification: <Notification title={FILE} description={FILE} actions={LINKS} onClose={noop} />,
	message: (
		<Notification
			title="Arthur Dent te ha enviado un mensaje"
			time="Hace 2 minutos"
			avatar={{ initials: "AD" }}
			actions={LINKS}
			onClose={noop}
		/>
	),
	banner: <Banner title={FILE} description="Actualiza cuando puedas." actions={BUTTONS} onClose={noop} />,
	"banner-countdown": (
		<Banner
			title="Oferta"
			countdown={new Date(2030, 0, 2)}
			now={new Date(2030, 0, 1)}
			actions={BUTTONS}
			onClose={noop}
		/>
	),
	"banner-slim": <Banner slim title="Hay una versión nueva" actions={BUTTONS} onClose={noop} />,
	"banner-slim-long": (
		<Banner
			slim
			title="Hay una versión nueva con muchas cosas que contar y un texto bastante largo"
			onClose={noop}
		/>
	),
	"empty-title": <EmptyState title={FILE} description={FILE} actions={BUTTONS} />,
	"empty-row": <EmptyState size="lg" media="users-row" items={PEOPLE} title="Sin gente" />,
	"empty-radius": <EmptyState size="lg" media="users-radius" items={PEOPLE} title="Sin gente" />,
	"empty-integrations": <EmptyState size="lg" media="integrations" items={PEOPLE} title="Sin apps" />,
	"empty-file": <EmptyState size="lg" media="file" title="Sin archivos" />,
	"empty-folder": <EmptyState size="lg" media="folder" title="Sin carpetas" />,
	"bar-start": <ProgressBar value={0} valuePosition="top-floating" aria-label="Al principio" />,
	"bar-end": <ProgressBar value={100} valuePosition="bottom-floating" aria-label="Al final" />,
	circle: <ProgressCircle size="xs" value={40} label="Almacenamiento compartido usado" />,
};

function Queue() {
	const { show, update } = useToast();
	const [modal, setModal] = useState(false);
	const [panel, setPanel] = useState(false);
	const n = useRef(0);
	const upload = useRef("");
	return (
		<div className="flex flex-wrap gap-2">
			<Button
				onClick={() => {
					n.current += 1;
					show({ title: `Aviso ${n.current}`, autoClose: false });
				}}
			>
				Lanzar
			</Button>
			<Button
				onClick={() =>
					show({
						title: "Largo",
						description: "No se pudo. ".repeat(16),
						color: "error",
						actions: LINKS,
					})
				}
			>
				Lanzar largo
			</Button>
			<Button
				onClick={() => {
					upload.current = show({ title: "Subiendo", progress: 10 });
				}}
			>
				Subir
			</Button>
			<Button
				onClick={() => update(upload.current, { title: "Subido", progress: 100, autoClose: 400 })}
			>
				Acabar
			</Button>
			<Button aria-haspopup="dialog" onClick={() => setModal(true)}>
				Abrir modal
			</Button>
			<Button aria-haspopup="dialog" onClick={() => setPanel(true)}>
				Abrir panel
			</Button>
			<Slideout
				open={panel}
				title="Un panel"
				onClose={() => setPanel(false)}
				actions={
					<>
						<Button hierarchy="secondary" onClick={() => setPanel(false)}>
							Cancelar
						</Button>
						<Button onClick={() => show({ title: "Borrado", autoClose: false, actions: LINKS })}>
							Guardar cambios
						</Button>
					</>
				}
			/>
			<Modal
				open={modal}
				title="Un modal"
				onClose={() => setModal(false)}
				actions={
					<Button onClick={() => show({ title: "Guardado", autoClose: false })}>Guardar</Button>
				}
			/>
		</div>
	);
}

export function NoticesTest() {
	return (
		<ToastProvider>
			<main className="flex flex-col gap-6 bg-primary p-4 font-body text-secondary">
				<Queue />
				{Object.entries(CASES).map(([id, node]) => (
					<div key={id} data-case={id}>
						{node}
					</div>
				))}
			</main>
		</ToastProvider>
	);
}
