// SkipLink en el ejemplo interactivo (un fichero por componente: design D4). It is always in sight here: in a page it only
// shows up with the keyboard, and its code says that one.
import { SkipLink, type SkipLinkProps } from "@jotis-me/react";

export function Component(props: SkipLinkProps) {
	return <SkipLink className="static" {...props} />;
}
