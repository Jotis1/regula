// Button and bottom sheet for the test page `visual/slideout-bottom` (e2e at 390 px). Opening needs state, so it is a
// client island.
import { Button, Slideout } from "@jotis-me/react";
import { useState } from "react";

export function SlideoutBottomTest() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button aria-haspopup="dialog" onClick={() => setOpen(true)}>
				Ver detalle
			</Button>
			<Slideout
				open={open}
				side="bottom"
				title="Alquiler"
				description="Movimiento del 1 de octubre"
				onClose={() => setOpen(false)}
				actions={<Button>Guardar</Button>}
			>
				<p className="m-0 text-sm text-secondary">Importe 650,00 €</p>
			</Slideout>
		</>
	);
}
