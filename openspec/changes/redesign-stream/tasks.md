# Tasks

Cada grupo lleva sus tests, sus fichas y sus commits.

## 1. Base

- [x] 1.1 Añadir los logos de plataforma en un archivo interno y el tipo `StreamPlatform` (D1). Verificación: un test compara los dibujos con los de `@jotis-me/assets`
- [x] 1.2 Ampliar los eventos a 18, con icono, etiqueta, texto y `currency`. Verificación: tests de los 18 en alerta y lista, de una moneda que no existe y de un tipo desconocido
- [x] 1.3 Cambiar `CMP-012` y `CMP-013`, con sus dibujos, y la cita de `STA-003` si hace falta. Verificación: `check:dev` y las páginas de las normas
- [x] 1.4 Comprobar en las guías de marca de Twitch y YouTube el uso del logo en blanco. Verificación: enlace a cada guía en `design.md`

## 2. Insignias

- [x] 2.1 Cambiar `kind` por `type`, añadir las 29 insignias y la imagen propia (D2, D4). Verificación: tests de cada una, de la imagen y de `constructor`; ningún `kind=` en el repo
- [x] 2.2 Ficha con las cuatro familias. Verificación: claro, oscuro y 360 px

## 3. Chat

- [x] 3.1 Tipos de mensaje, respuesta, primer mensaje y plataforma en `ChatLine`, con sus textos en el catálogo (D5). Verificación: tests de cada tipo, del texto eliminado fuera del HTML y de `onSelect`
- [x] 3.2 Emotes en `ChatBox` y `StreamPinnedMessage` (D6). Verificación: los cinco escenarios de la spec, y un mensaje de 500 palabras con 1.000 emotes sin pausa que se note
- [x] 3.3 `sevenTvEmotes`. Verificación: tests con una respuesta real guardada, recortada, y con respuestas rotas
- [x] 3.4 Tamaños de texto y entrada que sube (D8). Verificación: e2e fotograma a fotograma, sin saltos, y con movimiento reducido
- [x] 3.5 Ficha con dos plataformas, emotes y el aviso de privacidad de 7TV. Verificación: un e2e comprueba que la página no pide nada fuera

## 4. Alertas y eventos

- [x] 4.1 Tres tamaños de `StreamAlert` y la cifra que cuenta al entrar (D3, D7). Verificación: tests de cada límite (9 y 10 regalos, 999 y 1.000 bits, 49 y 50 euros) y e2e a 320 px
- [x] 4.2 `StreamEvents` con plataforma y los eventos grandes marcados, separados entre sí. Verificación: test y captura con dos grandes seguidos
- [x] 4.3 Fichas de los dos. Verificación: claro, oscuro y 360 px

## 5. Metas, votos, contadores y estado

- [x] 5.1 Cifras y barras que se mueven en los cuatro, con la receta de `AnimatedNumber` (D7). Verificación: e2e del cambio, interrumpido a la mitad y con movimiento reducido
- [x] 5.2 `icon` y `level` en `StreamGoal`, barras nuevas de `StreamPoll` y espectadores por plataforma en `StreamStatus`. Verificación: tests, contraste del texto sobre la barra a 0, 50 y 100 %, y fichas

## 6. Escenas y Slider

- [x] 6.1 `aside` y `facts` en `StreamScene` (D9). Verificación: a 1920 y a 2580 de ancho, y la escena de siempre sin cambios
- [x] 6.2 Quitar el hueco de más de `Slider` y el arreglo de la portada. Verificación: e2e que mide la caja

## 7. Comprobación conjunta

- [ ] 7.1 Revisar lo que ya usa Stream en la portada y en las maquetas de los ejemplos. Verificación: `home.spec.ts` y las páginas de muestra
- [ ] 7.2 Renovar las capturas que cambien, revisadas una a una. Verificación: `visual.spec.ts`
- [ ] 7.3 Medir el peso y escribir el changeset con el cambio que rompe. Verificación: `check:size`, `check:weight` y `bunx changeset status`
- [ ] 7.4 Pasar lint, tipos, tests, normas, construcción y Playwright completo. Verificación: todo en verde

## Workflow follow-up

- Enseñar los componentes reales en el servidor de desarrollo al terminar cada grupo.
- Archivar el cambio en la misma PR.
- Fusionar y publicar la 0.20.0, con permiso aparte.
