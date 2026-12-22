# Spec Delta

## ADDED Requirements

### Requirement: Área de componentes: borrados y vacíos
El área de componentes SHALL fijar con nivel DEBE:
- que un botón va en rojo solo cuando borrar es la acción principal (`CMP-004`);
- que un estado vacío dice por qué lo está y qué hacer ahora, y que un fallo de carga no se presenta como un vacío (`CMP-005`).

#### Scenario: Borrar como opción secundaria
- **WHEN** una vista tiene «Guardar» como acción principal y también deja eliminar
- **THEN** `CMP-004` pide que «Eliminar» sea un botón `secondary` sin rojo

#### Scenario: Lista que no se ha podido cargar
- **WHEN** falla la petición de una lista y la pantalla dice que no hay elementos
- **THEN** incumple `CMP-005`

### Requirement: Área de componentes: cargas y avisos
El área de componentes SHALL fijar con nivel DEBE:
- que la carga se enseña con `Skeleton`, `Spinner` o `ProgressBar` según se conozca su forma y se pueda medir (`CMP-006`);
- que el resultado de una acción va en `Notification`, lo que hay que leer antes de seguir en `Alert` y lo que afecta a toda la app en `Banner` (`CMP-007`).

#### Scenario: Importación larga
- **WHEN** una importación tarda minutos y se sabe cuánto lleva
- **THEN** `CMP-006` pide `ProgressBar`

#### Scenario: Gasto guardado
- **WHEN** se busca dónde avisar de que un gasto se ha guardado
- **THEN** `CMP-007` dice que en una `Notification`

### Requirement: Área de componentes: elecciones y modales
El área de componentes SHALL fijar con nivel DEBERÍA:
- qué control lleva cada tipo de elección (`CMP-008`);
- que un modal se usa solo para una decisión o una tarea corta, y que el contenido largo va en `Slideout` o en una página (`CMP-009`).

#### Scenario: Ajuste con efecto inmediato
- **WHEN** se busca qué control enciende un ajuste sin botón de guardar
- **THEN** `CMP-008` dice que `Toggle`

### Requirement: Área de iconografía: significado y tamaño máximo
El área de iconografía SHALL fijar:
- con nivel DEBERÍA, que un icono acompaña al texto y va solo si se reconoce sin pensar o si falta sitio, con su nombre en un tooltip (`ICN-004`);
- con nivel DEBE, que cada acción lleva el icono que la gente ya conoce, y siempre el mismo (`ICN-005`);
- con nivel DEBE, que un icono de línea no pasa de 24 px y que, para darle presencia, va en `FeaturedIcon` (`ICN-006`).

#### Scenario: Icono grande en una bienvenida
- **WHEN** una pantalla pinta un icono de línea a 48 px
- **THEN** incumple `ICN-006`, que ofrece `FeaturedIcon`

### Requirement: Área de accesibilidad: tamaño al escribir
El área de accesibilidad SHALL fijar con nivel DEBE que, en pantallas táctiles, lo que se escribe o se elige en un campo mide al menos 16 px (`ACC-009`). SHALL decir que los campos de `@jotis-me/react` ya lo cumplen.

#### Scenario: Campo propio a 14 px
- **WHEN** una app pinta un `input` propio con `text-sm` también en el móvil
- **THEN** incumple `ACC-009`

### Requirement: La página 404 como error
La norma `CNT-006` SHALL decir que la página 404 también cuenta qué ha pasado y ofrece por dónde seguir.

#### Scenario: Página 404 sin salida
- **WHEN** una app enseña «Error 404» y nada más
- **THEN** incumple `CNT-006`
