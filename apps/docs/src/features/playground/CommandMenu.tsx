// CommandMenu en el ejemplo interactivo (un fichero por componente: design D4). It is painted open inside the canvas: its code
// does not say so, because in an app it covers the page.
import { CommandMenu, type CommandMenuProps } from "@jotis-me/react";

export function Component(props: CommandMenuProps) {
	return <CommandMenu contained autoFocus={false} {...props} />;
}
