"use client";

import { Dropdown } from "@jotis-me/react";

export function Ir() {
	return <Dropdown label="Ir a" items={[{ label: "Estáticos", href: "/" }]} />;
}
