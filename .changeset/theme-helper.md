---
"@jotis-me/react": minor
---

Nueva entrada `@jotis-me/react/theme` para elegir entre claro, oscuro y el del sistema, que cada app se hacía a mano.

- `ThemeScript`: va en el `<head>` y pone el tema antes de pintar, sin parpadeo. Admite `nonce`.
- `useTheme`: dice el tema elegido y lo cambia. Lo recuerda y sigue al sistema y a las demás pestañas.
- `themeScript`: el texto del script, para permitirlo por su hash.
