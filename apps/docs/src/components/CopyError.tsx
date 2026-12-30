// The «no se ha podido copiar» notice: an error `Notification`, at the bottom right, that stays until it is closed. No
// joke in it: something has gone wrong.
import { Notification } from "@jotis-me/react";

export function CopyError({ onClose }: { onClose: () => void }) {
	return (
		<div className="fixed right-4 bottom-4 left-4 z-60 flex justify-end" data-copy-error>
			<Notification
				color="error"
				title="No se ha podido copiar"
				description="El navegador no ha dejado usar el portapapeles. Selecciona el texto y cópialo a mano."
				autoClose={false}
				onClose={onClose}
				className="w-full max-w-100"
			/>
		</div>
	);
}
