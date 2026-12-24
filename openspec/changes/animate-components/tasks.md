# Tasks

## 1. Base común

- [ ] 1.1 Reunir en un archivo interno las duraciones, la curva y las clases de entrada y salida, con su variante sin movimiento (D1). Verificación: `Slideout` inferior lo usa y su e2e pasa
- [ ] 1.2 Escribir la ayuda del e2e que registra cada fotograma y detecta saltos (D9). Verificación: falla con los tres saltos de la primera maqueta, reproducidos en una página de prueba

## 2. Al pulsar

- [ ] 2.1 Hundir `Button`, `ButtonUtility` y `CloseButton` con la zona ampliada (D2). Verificación: clic a 1 px de cada borde en los tres navegadores, en todos los tamaños y con 320 y 640 px de ancho
- [ ] 2.2 Hueco del indicador de `Button` (D3). Verificación: ancho continuo al cargar y al terminar, y HTML igual al de ahora sin `loading`

## 3. Al elegir

- [ ] 3.1 Indicador deslizante en `Tabs`, con pestañas y con enlaces, y en `ButtonGroup` (D6). Verificación: los seis tipos, dos tamaños y dos orientaciones, interrumpir a mitad, cambiar el ancho y HTML de servidor con la opción ya marcada
- [ ] 3.2 Tirador de `Toggle` (D4). Verificación: dos tamaños y dos variantes, con ratón y con toque
- [ ] 3.3 Marcas de `Checkbox`, `Radio`, `RadioGroup` y `MultiSelect` (D5). Verificación: sin restos al desmarcar, y pasa `choice-shift.spec.ts`

## 4. Al abrir y cerrar

- [ ] 4.1 Medir cuándo vuelven el foco, el desplazamiento y los clics al cerrar una capa de React Aria con salida. Verificación: queda escrito en `design.md`, con la solución si el foco espera
- [ ] 4.2 Entrada y salida de `Modal` y `Slideout`, con el último contenido (D7). Verificación: los tres escenarios de la spec, Escape, clic fuera y dos capas a la vez
- [ ] 4.3 Entrada y salida de todos los paneles flotantes. Verificación: hacia abajo y hacia arriba, elección con teclado sin esperar y los e2e que ya tienen
- [ ] 4.4 `Accordion` con alto animado e icono. Verificación: respuestas cortas y largas, `single`, y foco fuera de las cerradas
- [ ] 4.5 `Disclosure` y submenús de `SidebarNav`, con botón y nativos. Verificación: abrir y cerrar en los tres navegadores, sin JavaScript, y quietos al cargar
- [ ] 4.6 `CommandMenu` y `Tooltip`. Verificación: escribir justo después de Ctrl+K, y pasar de un `Tooltip` a otro
- [ ] 4.7 Avisos de `ToastProvider`. Verificación: cerrar uno del medio, seis seguidos y cierre automático

## 5. Al cambiar un dato

- [ ] 5.1 Barra y arco con transición y su número (D8). Verificación: de 0 a 100, al revés, y las dos piezas en una página de servidor
- [ ] 5.2 Crear y exportar `AnimatedNumber`. Verificación: tests de formato, interrupción, lector y movimiento reducido
- [ ] 5.3 Usarlo en los ejemplos de Next.js y de Astro. Verificación: los dos construyen y sus e2e pasan

## 6. Web y normas

- [ ] 6.1 Escribir la ficha y el ejemplo de `AnimatedNumber`, y añadir a las demás lo que cambia, incluido cómo ver la salida de un `Modal`. Verificación: páginas en claro, oscuro y 360 px
- [ ] 6.2 Renovar las capturas que cambien, revisadas una a una. Verificación: `visual.spec.ts`

## 7. Comprobación conjunta

- [ ] 7.1 Pasar el e2e de movimiento en todos los componentes, tamaños y variantes, también con movimiento reducido. Verificación: Chromium, Firefox y WebKit
- [ ] 7.2 Medir el peso de cada componente y los fotogramas de un `Accordion` largo. Verificación: `check:size`, `check:weight`, 50 fotogramas por segundo como mínimo y los datos en la PR
- [ ] 7.3 Escribir el changeset `minor`, con lo que puede afectar a los tests de una app. Verificación: `bunx changeset status`
- [ ] 7.4 Pasar lint, tipos, tests, `check:dev`, `check:ci` y la construcción completa. Verificación: todo en verde

## Workflow follow-up

- Probar la vista previa de la PR en un móvil real, sobre todo el botón a todo el ancho (D2) y el `Toggle`, y con un lector de pantalla.
- Archivar el cambio en la misma PR.
- Publicar la versión, con permiso aparte.
