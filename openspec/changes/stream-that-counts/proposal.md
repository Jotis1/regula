# Stream que no se queda parado

## Why

En el repaso del grupo Stream, una cuenta atrás se congela si el directo tiene un chat rápido, un Super Chat fijado pierde su importe y varios componentes enseñan «NaN» o una barra llena mientras llegan los datos. `StreamStatus` avisa a un lector de pantalla cada segundo, y un correo largo se sale del panel del canal.

## What Changes

**La cuenta atrás (`StreamCountdown` y `StreamScene`)**
- No se para aunque la página se repinte sin parar, y no se retrasa si la página se bloquea.
- En una página ya generada, se pone en hora al abrirla.
- `onEnd` avisa una vez al llegar a cero, para cambiar de escena.

**Datos que aún no están**
- `NowPlaying` sin duración no pinta la barra. Hoy la pinta llena.
- `StreamGoal` con la meta a cero no dice «Meta conseguida».
- Una cifra o un tiempo que no vale no sale como «NaN».
- Si una portada, una insignia o un emote no carga, queda su icono o su texto en lugar de la imagen rota.

**El chat (`ChatBox` y `StreamPinnedMessage`)**
- Un Super Chat fijado enseña su importe.
- Un nombre escrito de derecha a izquierda, o con caracteres que dan la vuelta al texto, no altera el resto de la línea.
- Un nombre muy largo se corta con puntos suspensivos.
- Con `onSelect`, se puede llegar a los mensajes que no caben: la lista se desplaza hasta el que tiene el foco.
- `translucent` se lee sobre cualquier fondo.
- `announce={false}` calla los avisos del chat en un lector de pantalla.

**Textos**
- `labels` en `StreamAlert` y `StreamEvents`, para un directo en otro idioma. Los textos pasan al catálogo del paquete.
- Corregidos «1 espectadores» y «1 bits».
- `currency` en `StreamGoal`: las cifras salen como dinero, «50,30 € / 100,00 €». Las dos con el mismo formato.

**Que quepa**
- Las palabras largas se parten en `ChannelPanel`, `StreamAlert`, `StreamPoll`, `StreamGoal` y `StreamScene`. En `CamFrame`, el papel se corta.
- `StreamStatus` se reparte en líneas en el móvil sin salirse de su borde.

**Otros**
- `StreamStatus` avisa al empezar o terminar el directo, no con cada espectador.
- En `StreamEvents`, un evento igual a otro anterior entra con su animación.

## Capabilities

### Modified Capabilities

- `component-library`: los componentes de la familia Stream.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe nada. `ChatBox` `translucent` queda más opaco.
- `apps/docs`: fichas, ejemplos, capturas y tests.

## Fuera de este cambio

- Una entrada propia, `@jotis-me/react/stream`. La instalación pesaría lo mismo y habría que cambiar todos los usos.
- Una moneda por plataforma en la meta.
- Que `ChannelBanner` se lea a 360 px: es un lienzo de 1920 px encogido. Lo dirá su ficha.
- Probar en OBS. Lo hace la persona dueña del repo en su prueba.
