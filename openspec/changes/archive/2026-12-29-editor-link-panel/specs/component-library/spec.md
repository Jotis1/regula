## ADDED Requirements

### Requirement: Panel de enlace del editor
En las barras con enlace, `TextEditor` SHALL pedir la dirección en un panel propio y no en una ventana del navegador. Sin nada seleccionado, SHALL pedir también el texto. Si la dirección no vale, SHALL decirlo y no SHALL cerrarse.

#### Scenario: Poner un enlace
- **WHEN** se selecciona una palabra, se pulsa Enlace, se escribe `jotis.me` y se pulsa Enter
- **THEN** la palabra enlaza a `https://jotis.me` y el cursor vuelve al texto

#### Scenario: Dirección que no vale
- **WHEN** se escribe `javascript:alert(1)` y se aplica
- **THEN** el panel sigue abierto con un error y el texto no cambia

### Requirement: Cambiar y quitar un enlace
Con el cursor dentro de un enlace, su botón SHALL salir marcado y el panel SHALL traer su dirección y un botón para quitarlo.

#### Scenario: Quitar
- **WHEN** el cursor está en medio de un enlace y se pulsa «Quitar enlace»
- **THEN** el texto entero se queda sin enlace

### Requirement: Panel de imagen del editor
`TextEditor` SHALL pedir la dirección de una imagen y su descripción en un panel, y SHALL guardar la descripción como `alt`.

#### Scenario: Imagen con descripción
- **WHEN** se pone una imagen con la descripción «Plano de la sala»
- **THEN** el HTML lleva `alt="Plano de la sala"`

### Requirement: Teclado de los paneles del editor
Con el foco en el texto y una barra con enlace, Ctrl+K o Cmd+K SHALL abrir el panel del enlace. Escape SHALL cerrarlo sin cambios y SHALL devolver la selección al texto.

#### Scenario: Arrepentirse
- **WHEN** hay una palabra seleccionada, se pulsa Ctrl+K y después Escape
- **THEN** el panel se cierra y la palabra sigue seleccionada
