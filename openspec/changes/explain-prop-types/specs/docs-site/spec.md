## ADDED Requirements

### Requirement: Tipos de las props explicados
La página de un componente SHALL explicar cada tipo del paquete que usan sus props, y los que usan esos tipos: sus campos, con su tipo, si son obligatorios y qué son. SHALL salir del código, y el nombre del tipo en la tabla de props SHALL enlazar a su explicación. Si no usa ninguno, el apartado no SHALL salir.

#### Scenario: Las líneas de Terminal
- **WHEN** se abre la página de `Terminal`
- **THEN** `TerminalItem` enlaza a lo que admite, y `TerminalTask` enseña `task`, `state` y `time` con su descripción

#### Scenario: Un tipo que se contiene
- **WHEN** se abre la página de `TreeView`
- **THEN** `TreeItem` sale una sola vez

#### Scenario: Sin tipos propios
- **WHEN** ninguna prop de un componente usa un tipo del paquete con campos
- **THEN** la página no tiene el apartado «Tipos»

### Requirement: Datos fuera del componente en los fragmentos
En los fragmentos de código y en el del ejemplo interactivo, una lista o un objeto que ocupa varias líneas y tiene un tipo del paquete SHALL ir en una constante con ese tipo, fuera del componente. Los fragmentos SHALL compilar.

#### Scenario: Las columnas de una tabla
- **WHEN** se mira el fragmento de Next.js de `Table`
- **THEN** importa `type TableColumn`, declara las columnas en una constante y se las pasa al componente
