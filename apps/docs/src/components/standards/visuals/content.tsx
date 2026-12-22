import { Alert, Button, EmptyState, Input } from "@jotis-me/react";
import { Inbox01, Plus } from "@untitledui/icons";

export const content = {
	"informal-address": () => (
		<Alert color="warning" title="Tienes cambios sin guardar" description="Guárdalos antes de salir." />
	),
	"formal-address": () => (
		<Alert
			color="warning"
			title="Existen modificaciones pendientes de almacenamiento"
			description="Se ruega al usuario que proceda a su guardado con anterioridad al abandono de la página."
		/>
	),
	"close-voice": () => <EmptyState icon={Inbox01} title="Aún no hay gastos" description="Qué calma." />,
	"cold-voice": () => <EmptyState title="No se encontraron resultados." />,
	"joke-when-saved": () => (
		<Alert color="success" title="Guardado" description="Ya no se te va a olvidar." />
	),
	"serious-payment-error": () => (
		<Alert
			color="error"
			title="No se ha podido cobrar"
			description="La tarjeta ha caducado. Añade otra para seguir."
		/>
	),
	"joke-in-payment-error": () => (
		<Alert
			color="error"
			title="Tu tarjeta se ha ido de vacaciones"
			description="Igual que tu dinero. Prueba con otra."
		/>
	),
	"button-verbs": () => (
		<>
			<Button hierarchy="secondary">Guardar</Button>
			<Button hierarchy="secondary">Eliminar gasto</Button>
			<Button hierarchy="secondary">Exportar</Button>
		</>
	),
	"button-accept": () => <Button hierarchy="secondary">Aceptar</Button>,
	"sentence-case": () => (
		<Button hierarchy="secondary" iconLeading={Plus}>
			Nuevo movimiento
		</Button>
	),
	"title-case": () => (
		<Button hierarchy="secondary" iconLeading={Plus}>
			Nuevo Movimiento
		</Button>
	),
	"error-with-fix": () => (
		<div className="w-full max-w-[300px]">
			<Input
				label="Correo"
				defaultValue="hola@pecunia"
				error="Ese correo no parece un correo. Revísalo."
			/>
		</div>
	),
	"error-code": () => (
		<div className="w-full max-w-[300px]">
			<Input label="Correo" defaultValue="hola@pecunia" error="Error 422" />
		</div>
	),
	"plain-notice": () => (
		<Alert color="success" title="Gasto guardado" description="Ya cuenta en el total de octubre." />
	),
	"shouting-notice": () => (
		<Alert color="success" title="¡¡Gasto guardado!! 🎉" description="¡Ya cuenta en el total! 🚀" />
	),
};
