"use client";

import { useCallback } from "react";
import { copyText } from "../internal/copy.js";

/**
 * Returns `copy(texto, elemento)`: it copies the text to the clipboard and, if there is a `CopyTooltip` mounted, puts
 * its notice «Copiado» over that element (normally the pressed button: `event.currentTarget`). It returns whether it
 * could copy.
 */
export function useCopy(): (text: string, anchor: Element) => Promise<boolean> {
	return useCallback((text, anchor) => copyText(text, anchor), []);
}
