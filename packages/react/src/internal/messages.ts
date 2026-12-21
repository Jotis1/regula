import { es, type Messages } from "../messages/es.js";

/** For Server Components, which cannot read `RegulaMessages`: `labels` on top of `es`. */
export const messagesOf = (labels?: Partial<Messages>): Messages => (labels ? { ...es, ...labels } : es);
