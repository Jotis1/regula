## ADDED Requirements

### Requirement: Qué sentido es el bueno en una métrica
`MetricCard` SHALL aceptar `goodWhen`, `"up"` por defecto o `"down"`. El color del cambio, de su icono y de la mini gráfica SHALL ser el de éxito cuando la cifra va en ese sentido y el de error cuando va en el contrario. La flecha y el texto para el lector de pantalla SHALL decir siempre hacia dónde va la cifra.

#### Scenario: Un gasto que baja
- **WHEN** `MetricCard` recibe `trend="down"` y `goodWhen="down"`
- **THEN** el cambio sale en verde, con la flecha hacia abajo y el texto de que baja

#### Scenario: Sin decir nada
- **WHEN** `MetricCard` recibe `trend="down"` sin `goodWhen`
- **THEN** el cambio sale en rojo

### Requirement: Iniciales enteras en un grupo de avatares
En `AvatarGroup`, ningún avatar SHALL tapar las iniciales del anterior, en ningún tamaño.

#### Scenario: Dos letras anchas
- **WHEN** un grupo tiene avatares con las iniciales «MM» en cualquiera de los seis tamaños
- **THEN** las dos letras de cada uno se ven enteras

### Requirement: El marcador no tapa la leyenda
Con la leyenda arriba, la burbuja de `marker` SHALL quedar por debajo de ella en `LineChart` y `BarChart`.

#### Scenario: El marcador en el punto más alto
- **WHEN** una gráfica tiene `legend="top"` y un `marker` en su valor máximo
- **THEN** la burbuja y la leyenda no se tocan, a 320 px y a 1280 px

### Requirement: Las filas de un área de texto
El alto inicial de `Textarea` SHALL ser el de sus `rows`, sin un mínimo mayor.

#### Scenario: Dos filas
- **WHEN** `Textarea` recibe `rows={2}`
- **THEN** es más bajo que con `rows={3}`, y este más que con el valor por defecto

### Requirement: Una sola línea bajo la cabecera de página
Cuando `PageHeader` lleva dentro unas `Tabs` de tipo `underline` en horizontal, SHALL verse una sola línea.

#### Scenario: Cabecera con pestañas
- **WHEN** `PageHeader` recibe unas `Tabs` y `divider` no se pasa
- **THEN** se ve la línea de las pestañas y no la de la cabecera

### Requirement: La cuenta del menú lateral, a lo ancho
La tarjeta de `account` en `SidebarNav` SHALL medir de ancho lo mismo que el buscador.

#### Scenario: Buscador y cuenta
- **WHEN** `SidebarNav` lleva `search` y `account`, en el menú abierto y en el cajón del móvil
- **THEN** los dos empiezan y acaban en el mismo sitio

### Requirement: El botón de menú sale con su función
`CardHeader` y `MetricCard` SHALL pintar el botón de tres puntos cuando reciben `onMenu`. Un nodo en `menu` SHALL sustituirlo, y `menu={false}` SHALL esconderlo.

#### Scenario: Solo la función
- **WHEN** `CardHeader` recibe `onMenu` sin `menu`
- **THEN** sale el botón y al pulsarlo se llama a `onMenu`

### Requirement: Tres tamaños distintos en cada fondo
`BackgroundPattern` SHALL dibujar `sm`, `md` y `lg` con medidas distintas y crecientes en todos sus dibujos.

#### Scenario: Los puntos
- **WHEN** se compara `grid-dot` en `sm`, `md` y `lg`
- **THEN** los puntos están cada 24, 32 y 40 px
