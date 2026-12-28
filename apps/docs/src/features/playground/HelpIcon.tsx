// HelpIcon en el ejemplo interactivo (un fichero por componente: design D4). It is painted with its tooltip open: closed, only
// the icon is seen.
import { HelpIcon, type HelpIconProps } from "@jotis-me/react";

export function Component(props: HelpIconProps) {
	// Room for the bubble over and under the icon, also on a phone
	return (
		<div className="flex min-h-52 items-center">
			<HelpIcon open {...props} />
		</div>
	);
}
