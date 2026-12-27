## ADDED Requirements

### Requirement: Opciones desactivadas y enlaces en un menú
Una opción de `Dropdown` SHALL admitir `disabled` y `href`. La desactivada no SHALL poder elegirse. Con `href`, SHALL ser un enlace a esa dirección.

#### Scenario: Desactivada
- **WHEN** un menú tiene «Archivar» desactivada y se pulsa
- **THEN** no se llama a su `onSelect`, y se anuncia como desactivada

#### Scenario: Enlace
- **WHEN** una opción lleva `href="/ajustes"` y se elige con Enter
- **THEN** el navegador va a `/ajustes`

### Requirement: Buscar comandos por palabras
`CommandMenu` SHALL enseñar los comandos que contienen todas las palabras escritas, en cualquier orden, sin distinguir acentos ni mayúsculas.

#### Scenario: Otro orden
- **WHEN** existe «Abrir proyecto» con la descripción «de Iter» y se escribe «iter proyecto»
- **THEN** sale ese comando

#### Scenario: Una palabra que no está
- **WHEN** se escribe «iter factura»
- **THEN** ese comando no sale

### Requirement: El atajo que enseña el menú de comandos
`CommandMenu` SHALL enseñar junto al buscador el texto de `shortcut`. Sin la prop SHALL enseñar «⌘K», y con un texto vacío, nada.

#### Scenario: Windows
- **WHEN** se pasa `shortcut="Ctrl K"`
- **THEN** junto al buscador se lee «Ctrl K»

### Requirement: Carpetas abiertas desde la app
`TreeView` SHALL admitir `open`, con los ids de las carpetas abiertas, y avisar en `onOpenChange` con la lista nueva. Sin `open`, el árbol SHALL llevar la cuenta por su lado, como hasta ahora.

#### Scenario: Abrir desde fuera
- **WHEN** la app añade el id de una carpeta cerrada a `open`
- **THEN** la carpeta se abre

#### Scenario: Avisar
- **WHEN** la persona cierra una carpeta
- **THEN** `onOpenChange` recibe la lista sin su id, y la carpeta solo se cierra si la app cambia `open`

### Requirement: Cerrar sesión solo si hace algo
La ficha del usuario de `SidebarNav` SHALL llevar el botón de cerrar sesión solo cuando se pasa `onLogout`.

#### Scenario: Sin acción
- **WHEN** se pinta `user` sin `onLogout`
- **THEN** se ve la ficha, sin botón
