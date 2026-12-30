// Isla de la página de prueba en 21:9 (`/visual/stream-scene-wide/`): los cuatro tipos de StreamScene con
// `width={2580}` y `scale={4/3}`, que miden 3440×1440, una debajo de otra. La cuenta atrás va en pausa para que la
// captura no cambie de un segundo a otro.
import { StreamScene, type StreamSceneType } from "@jotis-me/react";

const SCENES: { type: StreamSceneType; seconds?: number; countdownLabel?: string; next?: string }[] = [
	{ type: "starting", seconds: 300, countdownLabel: "Para empezar" },
	{ type: "brb", seconds: 480, countdownLabel: "Vuelvo en" },
	{ type: "ending", next: "Próximo directo: jueves, 20:00" },
	{ type: "offline", next: "Lunes, miércoles y viernes - 20:00" },
];

export function StreamSceneWideTest() {
	return (
		<div className="flex flex-col">
			{SCENES.map((scene) => (
				<div key={scene.type} data-scene={scene.type}>
					<StreamScene {...scene} paused width={2580} scale={4 / 3} />
				</div>
			))}
		</div>
	);
}
