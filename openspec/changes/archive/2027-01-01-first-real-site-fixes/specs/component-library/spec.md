## ADDED Requirements

### Requirement: Ancho propio en una columna centrada
Ningún componente SHALL quedarse sin ancho porque su padre no lo estire. Los que se adaptan a su propio ancho SHALL ocupar todo el disponible, salvo que `className` diga otro.

#### Scenario: Pie en una columna centrada
- **WHEN** se pinta `Footer` en un padre de 800 px con `flex flex-col items-center`
- **THEN** mide 800 px de ancho

#### Scenario: Ancho pedido
- **WHEN** se pinta `BlogPostCard` con `className="w-80"` en ese padre
- **THEN** mide 320 px

### Requirement: Pie sin raya suelta
`Footer` SHALL NOT pintar la franja de abajo, ni su raya, si no tiene nada que poner en ella.

#### Scenario: Sin derechos ni enlaces legales
- **WHEN** se pinta `Footer` con `variant="centered"` y sin `copyright`, `legal` ni `social`
- **THEN** no hay raya ni hueco debajo de los enlaces

### Requirement: Captura en el marco de navegador
`BrowserFrame` SHALL admitir una captura con `src`, `srcDark`, `alt` y `loading`, como los demás marcos. SHALL enseñarla a todo el ancho y sin deformarla.

#### Scenario: Una captura para cada tema
- **WHEN** un `BrowserFrame` lleva `src` y `srcDark` y la página está en oscuro
- **THEN** se ve la oscura, con su proporción

#### Scenario: Con un alto fijo
- **WHEN** además lleva `height` y la captura es más alta
- **THEN** se ve desde arriba y se recorta por abajo

### Requirement: Marco de navegador sin dirección
`BrowserFrame` sin `url` SHALL enseñar la barra vacía y no SHALL inventar una dirección.

#### Scenario: Muestra inventada
- **WHEN** se pinta `BrowserFrame` sin `url`
- **THEN** la barra no lleva texto ni candado
