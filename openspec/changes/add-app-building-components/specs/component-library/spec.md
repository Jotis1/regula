## ADDED Requirements

### Requirement: Cola de avisos
La librería SHALL exportar `ToastProvider` y `useToast`. `show(props)` SHALL añadir una `Notification` a una región fija abajo a la derecha y devolver su id. `dismiss(id)` SHALL quitarla, y también se quita cuando ella misma se cierra. Como mucho SHALL haber 5 a la vez: al añadir el sexto, sale el más antiguo. `useToast` fuera del proveedor SHALL lanzar un error que lo nombre.

#### Scenario: Aviso tras una acción
- **WHEN** un botón dentro de `ToastProvider` llama a `show({ title: "Guardado" })`
- **THEN** aparece una `Notification` «Guardado» en la región, y se va sola a los 6 s

#### Scenario: Demasiados avisos
- **WHEN** se llama a `show` seis veces seguidas
- **THEN** la región tiene 5 avisos y falta el primero

#### Scenario: Sin proveedor
- **WHEN** un componente llama a `useToast` fuera de `ToastProvider`
- **THEN** lanza un error que dice que falta `ToastProvider`

### Requirement: Valor copiable
La librería SHALL exportar `CopyValue`, que muestra un valor y, a su lado, un botón solo icono. Ese botón SHALL copiar `value` con `useCopy`, cambiar su icono a un check durante un momento y llevar como nombre accesible el texto de `labels.copy` («Copiar» por defecto). Lo que se ve SHALL ser `children` o, sin ellos, el propio `value`.

#### Scenario: Copiar un IBAN
- **WHEN** se pulsa el botón de `<CopyValue value="ES91 2100 0418 4502 0005 1332" />`
- **THEN** el portapapeles tiene ese IBAN y el botón muestra el check

### Requirement: Contenedor de página
La librería SHALL exportar `Container`, que centra su contenido con ancho máximo `container-max-width-desktop`, padding horizontal `container-padding-mobile` y `container-padding-desktop` desde `lg` (1024 px). `as` SHALL elegir la etiqueta, que por defecto es `div`.

#### Scenario: Página en un móvil
- **WHEN** se pinta un `Container` en una pantalla de 360 px
- **THEN** su contenido empieza a 16 px del borde

#### Scenario: Página en escritorio ancho
- **WHEN** se pinta en una pantalla de 1600 px
- **THEN** el contenedor mide 1280 px, está centrado y tiene 32 px de padding a cada lado

### Requirement: Nombre del disparador del menú
`Dropdown` SHALL aceptar `triggerLabel`, el nombre accesible del disparador por defecto, sin cambiar su texto visible. El menú, que React Aria nombra a partir de su disparador, SHALL anunciarse con ese mismo nombre. Con `trigger` propio SHALL ignorarse.

#### Scenario: Acciones de una fila
- **WHEN** una fila pinta `<Dropdown label="Acciones" triggerLabel="Acciones de Ana García" items={...} />`
- **THEN** el botón se ve como «Acciones», y tanto el botón como el menú abierto se anuncian como «Acciones de Ana García»

### Requirement: Tabla con muchas columnas
La ficha de `Table` SHALL enseñar cómo encajar muchas columnas juntando dos datos en una celda de texto con `{ title, subtitle }`, con un ejemplo de código.

#### Scenario: Ocho columnas
- **WHEN** alguien busca en la ficha de `Table` qué hacer cuando no caben las columnas
- **THEN** encuentra la sección «Muchas columnas» y su ejemplo
