import { SkipLink } from "@jotis-me/react";
import { RegulaNext } from "@jotis-me/react/next";
import { ThemeScript } from "@jotis-me/react/theme";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Ejemplo Next - jotis.me" };

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		// `ThemeScript` changes the class of <html> before React hydrates
		<html lang="es" suppressHydrationWarning>
			<head>
				<ThemeScript storageKey="ejemplo-theme" />
			</head>
			<body className="p-8">
				<RegulaNext>
					<SkipLink />
					{children}
				</RegulaNext>
			</body>
		</html>
	);
}
