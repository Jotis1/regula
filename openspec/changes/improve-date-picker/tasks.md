# Tasks

## 1. Componente

- [x] 1.1 Escribir las funciones que ponen los separadores, leen la fecha y la hora y las validan. Verificación: tests con los casos de la spec, años bisiestos, `en-US` y texto que no es una fecha
- [x] 1.2 Poner los desplegables de mes y año en el calendario, con una fecha y con un rango. Verificación: tests de `DatePicker`, con y sin `min` y `max`
- [x] 1.3 Convertir el disparador de una fecha en campo, con `label`, `labelAside`, `required`, `hint`, `error`, `size`, `min`, `max`, `name`, `disabled` y `time`. Verificación: tests del componente, también del HTML de servidor
- [x] 1.4 Convertir en campos las cajas del panel. Verificación: tests de rango, fin anterior al inicio, `inline` y modal
- [x] 1.5 Añadir los textos al catálogo `es` y el changeset `minor` que avisa del cambio de aspecto. Verificación: `check:size` y `bunx changeset status`

## 2. Guía

- [x] 2.1 Actualizar la ficha, los ejemplos y el ejemplo interactivo de `DatePicker`, y enlazarlo desde la ficha de `Input`. Verificación: tests de `apps/docs`, y la página en claro, oscuro y móvil
- [x] 2.2 Pasar a `DatePicker` las fechas de los ejemplos de `Modal` y `Slideout`. Verificación: ningún ejemplo de composición usa `type="date"` ni `datetime-local`
- [x] 2.3 Renovar las capturas que cambien, revisadas una a una. Verificación: `visual.spec.ts`

## 3. Comprobación conjunta

- [x] 3.1 Escribir un e2e de `DatePicker`: teclear, corregir, pegar, fecha imposible, hora, mes y año, rango escrito y envío. Verificación: pasa en Chromium, Firefox y WebKit
- [x] 3.2 Pasar lint, tipos, tests, `check:dev`, peso, accesibilidad, ejemplos y artefacto. Verificación: todo en verde

## Workflow follow-up

- Probar el campo en un móvil real con la vista previa de la PR, antes de fusionar.
- Archivar este cambio y `fix-astro-example-flaky-test` en la misma PR.
- Publicar la versión y actualizar el artefacto de Claude Design, cada cosa con su permiso.
