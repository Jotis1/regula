// CopyTooltip in the interactive example (one file per component: design D4): the button that is copied goes with it,
// because the component only paints the «Copiado» bubble next to the pressed element.
import { Button, CopyTooltip } from "@jotis-me/react";
import { Copy01 } from "@untitledui/icons";
import type { ComponentProps } from "react";

function CopyTooltipWithButton(props: ComponentProps<typeof CopyTooltip>) {
	return (
		<>
			<Button hierarchy="secondary" iconLeading={Copy01} data-copy="bun add @jotis-me/react">
				Copiar instalación
			</Button>
			<CopyTooltip {...props} />
		</>
	);
}

export { CopyTooltipWithButton as Component };
