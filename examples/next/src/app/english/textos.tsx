"use client";

import { en, RegulaMessages } from "@jotis-me/react";
import type { ReactNode } from "react";

// The catalogue has functions: it cannot come from a Server Component, so it is put here
export function Textos({ children }: { children: ReactNode }) {
	return <RegulaMessages messages={en}>{children}</RegulaMessages>;
}
