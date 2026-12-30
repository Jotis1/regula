// Island of the 21:9 test page (`/visual/stream-scene-wide/`): the four types of StreamScene with `width={2580}` and
// `scale={4/3}`, which measure 3440×1440, one below the other. The countdown is paused so that the screenshot does not
// change from one second to the next.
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
