# Proposal

## Why

La auditoría del 2026-12-23 encontró seis fallos en los componentes. El peor está publicado desde la 0.16.0: si en `DatePicker` se cambia solo la hora escribiendo, el campo vuelve a la anterior sin avisar.

## What Changes

- `DatePicker`: cambiar solo la hora en el campo se aplica y avisa con `onApply`.
- `VerificationCodeInput`: pegar un código entero lo reparte desde la primera casilla, esté donde esté el foco, y avisa con `onComplete` aunque ya hubiera otro completo. Hoy no avisa, y con el foco en la última casilla solo cambia esa cifra.
- `MultiSelect`, `TagInput` y `VerificationCodeInput`: desactivados no se envían con el formulario, como cualquier campo nativo.
- `FileUpload`: desactivado no deja quitar archivos, y el tamaño se escribe en el idioma del catálogo.
- `ChatBox` y `StreamPinnedMessage`: un mensaje con mucha puntuación tras un enlace ya no puede frenar la pantalla.

Fuera de este cambio:

- El eje de las gráficas, que va en su cambio completo.
- Las cifras de las piezas de Stream, que no leen el catálogo y siguen en español.
- `CodeSnippet` con código ajeno de más de 50.000 caracteres: tarda menos de un segundo y ninguna app lo enseña hoy.
- Las etiquetas y opciones con comas en su valor, que se envían mezcladas: arreglarlo cambia el formato de envío y pide su propia decisión.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: hora escrita en `DatePicker`, pegado del código de verificación, campos desactivados, idioma de `FileUpload` y coste de los enlaces del chat.

## Impact

- Código: siete archivos de `packages/react/src`, con sus tests.
- API: `formatBytes` admite el idioma como segundo argumento opcional. Nada se quita.
- Las apps que contaban con recibir el valor de un campo desactivado dejan de recibirlo. El changeset lo dice.
- Versión: parche de los tres paquetes, la 0.16.2.
