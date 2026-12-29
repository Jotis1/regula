## MODIFIED Requirements

### Requirement: Compatibilidad con Next.js
La librería SHALL funcionar en Next.js con App Router: los componentes sin estado SHALL poder renderizarse como Server Components y los interactivos SHALL declararse como componentes de cliente, sin errores de hidratación. Un enlace de un componente de servidor SHALL ser lo único de él que llega al navegador como JavaScript.

#### Scenario: Server Component
- **WHEN** una página de servidor de Next.js importa y pinta `Badge` y `PageHeader`
- **THEN** la página compila y se renderiza sin marcarla como cliente ni enviar JavaScript de esos componentes, salvo el de sus enlaces

#### Scenario: Componente interactivo en página de servidor
- **WHEN** una página de servidor pinta un `Modal` desde el paquete
- **THEN** compila sin error de "use client" y el modal funciona tras la hidratación sin avisos en consola

## ADDED Requirements

### Requirement: Enlaces del framework de la app
Todo enlace de Regula que navega por la app SHALL pintarse con el componente de enlace elegido en `RegulaLinks`, si hay uno por encima. Sin él, SHALL ser un `<a>`. SHALL conservar su aspecto, su nombre accesible y su foco.

#### Scenario: Pie en Next.js
- **WHEN** una app con `RegulaNext` pinta `Footer` desde un componente de servidor y se pulsa un enlace
- **THEN** cambia de página sin recargarla

#### Scenario: Menú
- **WHEN** se elige una opción con `href` en un `Dropdown` de esa app
- **THEN** cambia de página sin recargarla

#### Scenario: Sin elegir nada
- **WHEN** no hay `RegulaLinks` por encima
- **THEN** los enlaces son `<a>`, como hasta ahora

### Requirement: Enlaces a otra pestaña
Los enlaces que se pasan como datos SHALL admitir `target`. Con `_blank`, su nombre accesible SHALL decir que se abren en otra pestaña.

#### Scenario: Oferta en otra web
- **WHEN** un `JobPostCard` lleva `target="_blank"`
- **THEN** se abre en otra pestaña y un lector de pantalla lo dice

### Requirement: Imagen del framework
Un componente que recibe una imagen como nodo SHALL admitir la de Next.js y la de Astro, que SHALL llenar su hueco igual que un `<img>`.

#### Scenario: Imagen de Next.js
- **WHEN** un `BlogPostCard` recibe un `<Image>` de Next.js
- **THEN** llena el hueco y conserva su texto alternativo
