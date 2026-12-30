// The «no se ha podido copiar» notice: an error `Notification`, at the bottom right, that stays until it is closed. No
// joke in it: something has gone wrong.
import { Notification } from "@jotis-me/react";
import type { CopyTexts } from "../lib/i18n/es/copy";

export function CopyError({ texts, onClose }: { texts: CopyTexts; onClose: () => void }) {
	return (
		<div className="fixed right-4 bottom-4 left-4 z-60 flex justify-end" data-copy-error>
			<Notification
				color="error"
				title={texts.title}
				description={texts.description}
				autoClose={false}
				onClose={onClose}
				className="w-full max-w-100"
			/>
		</div>
	);
}
