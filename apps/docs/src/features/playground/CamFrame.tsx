// CamFrame en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// Live, OBS puts the camera below: here, a photo stands in for it. The code shows only the frame.
import { CamFrame, type CamFrameProps } from "@jotis-me/react";
import camera from "../../assets/photos/camara.webp?url";

export function Component(props: CamFrameProps) {
	return (
		<CamFrame {...props}>
			<img src={camera} alt="" className="absolute inset-0 size-full object-cover" />
		</CamFrame>
	);
}
