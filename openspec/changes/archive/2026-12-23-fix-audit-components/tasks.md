# Tasks

## 1. Fallos que pierden datos

- [x] 1.1 `DatePicker`: aplicar el cambio de solo la hora. Verificación: un test escribe otra hora, sale del campo y falla sin el arreglo; otro comprueba que salir sin cambios no llama a `onApply`
- [x] 1.2 `VerificationCodeInput`: el código entero se reparte desde la primera casilla y avisa siempre. Verificación: tests de pegar sobre otro completo con el foco en la última casilla, y de corregir una cifra sin aviso
- [x] 1.3 `disabled` en el campo oculto de `MultiSelect`, `TagInput` y `VerificationCodeInput`. Verificación: un test por componente con `FormData`

## 2. Subida de archivos y chat

- [x] 2.1 `FileUpload`: botón de quitar desactivado y tamaño en el idioma del catálogo. Verificación: tests, y captura en claro y oscuro
- [x] 2.2 `internal/links.ts`: recorte en una pasada. Verificación: los tests de enlaces pasan sin tocarlos, y uno nuevo con 100.000 caracteres acaba dentro de su límite

## 3. Comprobación conjunta

- [x] 3.1 Changeset de parche que nombre el cambio de los campos desactivados. Verificación: `check-changesets` pasa
- [x] 3.2 Pasar lint, tipos, tests, `check:dev`, `check:size`, accesibilidad y capturas aprobadas. Verificación: todo en verde

## Workflow follow-up

- Archivar el cambio cuando esté aplicado y aprobado.
- Cambio aparte para las gráficas, con el fallo de su eje.
