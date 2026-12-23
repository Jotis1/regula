# Design

## Context

El motivo está en `proposal.md`. Condiciona el diseño el requisito «Área de agentes: alcance»: lo que ya fija otra norma se cita en Agentes y no se repite, y pone OpenSpec como ejemplo.

## Goals / Non-Goals

**Goals:**
- Que quien lea solo `PRO-001` sepa los cinco pasos y qué se los salta.
- Que un agente sepa, con una sola norma, cuándo puede empezar a escribir código.

**Non-Goals:**
- Comprobarlo en el CI: el CI no ve la conversación ni sabe si un arreglo cambia el comportamiento.
- Obligar a guardar por escrito la exploración.

## Decisions

### D1. Los pasos en Proceso y la espera en Agentes
`PRO-001` define los pasos, que valen también para una persona. `AGT-014` dice solo lo propio del agente: esperar la aprobación. Ponerlo todo en Agentes repetiría `PRO-001` o dejaría fuera a las personas.

### D2. `PRO-001` se amplía y conserva su identificador
No se crea otra norma de proceso: serían dos sobre lo mismo. El título pasa a «Un cambio de código pasa por cinco pasos: explorar, proponer, revisar, aplicar y archivar».

### D3. Un fallo nunca es trivial
Un fallo es que el código haga algo distinto de lo que debe. Arreglarlo cambia el comportamiento, así que no entraba en la excepción de «una línea», pero se prestaba a dudas. Una errata en un texto sigue siendo trivial, aunque se vea en la interfaz.

La propuesta crece con el cambio: para un fallo pequeño bastan unas líneas en cada artefacto.

### D4. Qué puede hacer el agente mientras explora
Leer, medir y reproducir. Un script para medir va en una carpeta temporal o se borra al acabar. Prohibir también eso dejaría la exploración en opiniones.

### D5. La aprobación queda escrita en la PR
La PR nombra el cambio de OpenSpec y quién lo aprobó. Sin esa línea, quien revisa no puede comprobar la norma, porque la aprobación se da en una conversación. Es lo mismo que ya hace `AGT-007` con el permiso para fusionar.

### D6. Archivar, en la misma PR o en la siguiente
Hoy se hacen las dos cosas y las dos dejan el cambio cerrado. La norma pide archivar después de aplicar y no dice en qué PR.

## Risks / Trade-offs

- [Un fallo urgente en producción espera a la propuesta] → Lo primero es volver a la versión anterior, que no toca código. El arreglo sigue los pasos con una propuesta corta.
- [Más pasos para arreglos pequeños] → Las excepciones siguen y la propuesta se ajusta al tamaño del cambio.
- [La norma depende de que el agente la lea] → `AGENTS.md` nombra los pasos, y ese archivo se carga siempre.
