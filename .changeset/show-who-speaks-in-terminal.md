---
"@jotis-me/react": minor
---

`Terminal` dice quién habla en una sesión con un agente.

- **Terminal:** lo que se pide va en una banda, lo que dice el agente va en el color del texto, y `agentIcon` pone un icono en lugar del punto. Un lector de pantalla lee «Tú» y «Agente».
- **Líneas con palabras:** cada línea puede decir qué es, como `{ command }`, `{ error }`, `{ question, answer }`, `{ ask }` o `{ agent }`. `{ content }` pinta algo tuyo. Los textos con signos siguen valiendo.
