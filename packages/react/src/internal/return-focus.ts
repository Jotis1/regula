"use client";

import { type RefObject, useEffect, useRef } from "react";

/**
 * Devuelve el foco a quien abrió la capa en cuanto empieza a cerrarse. React Aria lo hace al desmontarla, cuando acaba la
 * salida: para entonces, la persona puede estar ya en otra cosa.
 */
export function useReturnFocus(panel: RefObject<HTMLElement | null>, open: boolean) {
	const opener = useRef<Element | null>(null);
	const wasOpen = useRef(false);
	if (open !== wasOpen.current) {
		wasOpen.current = open;
		// Se mira al pintar: después, el foco ya está dentro de la capa
		if (open && typeof document !== "undefined") opener.current = document.activeElement;
	}
	useEffect(() => {
		if (open || !panel.current?.contains(document.activeElement)) return;
		const to = opener.current as HTMLElement | null;
		// Safari no enfoca un botón al pulsarlo con el ratón: no hay a quién volver, y el foco se suelta
		if (!to || to === document.body) (document.activeElement as HTMLElement).blur();
		// Si quien la abrió ya no está (una opción de un menú), React Aria busca a quién devolvérselo
		else if (to.isConnected) to.focus?.({ preventScroll: true });
	}, [open, panel]);
}
