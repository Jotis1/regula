import type { KeyboardEvent } from "react";

/** Whether a key belongs to a word that is still being composed, as in Japanese. Safari ends the word before its Enter: 229. */
export const isComposing = (e: KeyboardEvent) => e.nativeEvent.isComposing || e.keyCode === 229;
