## ADDED Requirements

### Requirement: Terminal
La librería SHALL ofrecer `Terminal`, una ventana de consola para enseñar una sesión, sin entrada de texto. SHALL seguir el tema de la página y SHALL pintar como texto plano todo lo que recibe. Con `cwd` y `branch`, SHALL ponerlos delante de cada comando.

#### Scenario: Una sesión en texto plano
- **WHEN** `lines` es `"$ bun add x\nInstalando\n✓ Listo"`
- **THEN** se ve un comando, una salida y una línea de éxito, cada una con su aspecto

#### Scenario: Texto que parece HTML
- **WHEN** una línea contiene `<img onerror=alert(1)>`
- **THEN** se lee tal cual

### Requirement: Cambios y tareas en Terminal
`Terminal` SHALL pintar entre sus líneas un cambio de código, con su archivo, sus líneas añadidas y quitadas y el recuento de ambas, y una tarea, con su estado y lo que ha tardado. Ni el cambio ni el estado SHALL depender solo del color.

#### Scenario: Un cambio de dos líneas
- **WHEN** un cambio quita una línea y añade dos
- **THEN** la cabecera dice el archivo y `+2 -1`, y un lector de pantalla distingue las añadidas de las quitadas

#### Scenario: Una tarea que acaba
- **WHEN** una tarea pasa de en marcha a hecha
- **THEN** su icono deja de girar y su texto de estado cambia

### Requirement: Copiar y plegar en Terminal
El botón de copiar de `Terminal` SHALL copiar solo los comandos, sin su marca ni la salida. Con `maxLines`, una salida más larga SHALL quedar plegada, con un botón que dice cuántas líneas faltan.

#### Scenario: Copiar dos comandos con su salida
- **WHEN** se pulsa copiar
- **THEN** el portapapeles tiene los dos comandos, uno por línea

### Requirement: Terminal que se escribe sola
Con `typing`, `Terminal` SHALL escribir su contenido una vez, cuando está a la vista, y `paused` SHALL detenerla. Por partes, `step` SHALL decir hasta cuál se ve. La altura SHALL NOT cambiar mientras se escribe. Con movimiento reducido, todo SHALL verse desde el principio.

#### Scenario: Pausar
- **WHEN** `paused` se activa a mitad de un comando
- **THEN** se queda ahí, y sigue desde ese punto al quitarlo

#### Scenario: Lector de pantalla
- **WHEN** un lector de pantalla recorre la terminal mientras se escribe
- **THEN** encuentra el texto completo
