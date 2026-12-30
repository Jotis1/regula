// The English texts of the package, in a file of their own: only a page in English downloads them.
import { en, RegulaMessages } from "@jotis-me/react";
import type { ReactNode } from "react";

export const English = ({ children }: { children: ReactNode }) => (
	<RegulaMessages messages={en}>{children}</RegulaMessages>
);
