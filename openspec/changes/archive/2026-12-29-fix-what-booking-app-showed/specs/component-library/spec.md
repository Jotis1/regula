## ADDED Requirements

### Requirement: Un grupo de opciones sin nada elegido
A `RadioGroup` SHALL llegarse con el tabulador cuando su `value` no es el de ninguna opción.

#### Scenario: Valor vacío
- **WHEN** `RadioGroup` recibe `value=""` y se pulsa el tabulador desde el control anterior
- **THEN** el foco entra en la primera opción que se puede elegir, y no hay ninguna elegida

#### Scenario: Dos grupos con un solo valor
- **WHEN** dos `RadioGroup` comparten el valor y la opción elegida es del segundo
- **THEN** se llega a los dos con el tabulador

### Requirement: El error de un grupo de opciones se ve
`RadioGroup` con `error` SHALL marcar en rojo el borde de sus opciones sin elegir, en la lista y en tarjetas, lleve texto el error o no.

#### Scenario: Error sin texto en tarjetas
- **WHEN** `RadioGroup` recibe `appearance="card"` y `error={true}`
- **THEN** las tarjetas llevan el borde de error

### Requirement: La búsqueda de FilterBar, desde la app
`FilterBar` SHALL aceptar `searchValue`, el texto del buscador controlado por la app. En una barra estrecha, el buscador SHALL ocupar todo el ancho de su fila.

#### Scenario: Quitar los filtros
- **WHEN** la app pasa `searchValue=""` después de una búsqueda
- **THEN** el buscador se queda vacío

#### Scenario: En un móvil
- **WHEN** la barra mide 328 px y lleva vistas, buscador y un nodo en `extra`
- **THEN** el buscador mide lo que su fila, menos lo que ocupen sus vecinos

### Requirement: Autocomplete enseña su error como Input
`Autocomplete` con `error` SHALL llevar el icono de alerta al final del campo. Mientras carga, SHALL verse el de carga.

#### Scenario: Los dos en un formulario
- **WHEN** un `Input` y un `Autocomplete` con `error` están juntos
- **THEN** los dos llevan el icono de alerta

### Requirement: Footer se alinea con la página
Los márgenes laterales de `Footer` SHALL ser los de `Container`: 16 px, y 32 px desde 1024 px. `Footer` mide su propio ancho, sin la barra de desplazamiento.

#### Scenario: Una tablet
- **WHEN** la página mide 768 px
- **THEN** el contenido de `Footer` y el de `Container` empiezan en el mismo sitio

### Requirement: La pista de un grupo de campos
La pista de `FieldGroup` SHALL ir entre el título y los campos. Su error SHALL ir debajo de los campos, sin quitar la pista, y los dos SHALL describir al grupo.

#### Scenario: Pista y error
- **WHEN** `FieldGroup` recibe `hint` y un `error` con texto
- **THEN** la pista está debajo del título, el error debajo del último campo, y el lector de pantalla lee los dos

### Requirement: Días que no se pueden elegir
`DatePicker` SHALL aceptar `unavailable`, una función que recibe un día y dice si no se puede elegir. Ese día SHALL verse tachado y anunciarse como no disponible. Escrito en el campo, SHALL dar un error propio, que se puede traducir. Un rango no SHALL contener ninguno.

#### Scenario: Cerrado los lunes
- **WHEN** `unavailable` devuelve `true` los lunes y se pulsa un lunes
- **THEN** no se elige

#### Scenario: Escribir un día cerrado
- **WHEN** se escribe la fecha de un lunes y se sale del campo
- **THEN** el campo dice que ese día no está disponible y `onApply` no recibe esa fecha

### Requirement: Horas completas y horas de cada día
`times` SHALL admitir, además de textos, objetos con `time`, `disabled` y `note`. SHALL admitir también una función que recibe el día que se está eligiendo y devuelve la lista. Una hora con `disabled` SHALL verse con su nota y no poder elegirse.

#### Scenario: Una hora completa
- **WHEN** `times` trae `{ time: "14:30", disabled: true, note: "Completa" }`
- **THEN** se ve «14:30» con «Completa» y no se puede elegir

#### Scenario: Cambiar de día
- **WHEN** hay una hora elegida y se pulsa un día en el que no está libre
- **THEN** la hora se quita y Aplicar espera a que se elija otra
