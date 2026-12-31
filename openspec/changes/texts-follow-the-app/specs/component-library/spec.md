# Spec Delta

## ADDED Requirements

### Requirement: Ningún texto fuera del proveedor
Un test SHALL fallar si un componente escribe un texto propio que no sale del proveedor. Las frases de los eventos de `StreamAlert` y `StreamEvents` SHALL seguir en su propio catálogo, que se pasa con `labels`.

#### Scenario: Componente nuevo con un texto fijo
- **WHEN** alguien añade un componente que toma un texto del catálogo `es` sin pasar por el proveedor
- **THEN** los tests fallan y nombran el componente

#### Scenario: Eventos en inglés
- **WHEN** se pinta `StreamEvents` con `labels={streamEventsEn}` dentro de un `RegulaMessages` con el catálogo `en`
- **THEN** su título, sus frases y sus cifras salen en inglés

## MODIFIED Requirements

### Requirement: Proveedor de textos
La librería SHALL exportar `RegulaMessages`, que recibe un catálogo entero o una parte (`MessagesOverride`) y lo aplica a todos los componentes que tiene debajo, sobre el catálogo `es`, también a los que pinta un Server Component. Sin proveedor, los componentes SHALL hablar en español. Las fechas y los números que escriben los componentes SHALL seguir el `locale` del catálogo.

#### Scenario: Otro idioma para toda la app
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={{ close: "Close" }}>` y pinta un `Modal`
- **THEN** el botón de cerrar del modal se llama «Close»

#### Scenario: Página de servidor
- **WHEN** en Next, un layout pone el catálogo `en` y una página de servidor pinta `SocialButton`, `Spinner` y `Breadcrumbs`
- **THEN** el HTML que llega del servidor ya trae sus textos y sus nombres accesibles en inglés, y no hay avisos de hidratación

#### Scenario: Fechas en el idioma del catálogo
- **WHEN** se pinta un `CalendarView` dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el mes se escribe en inglés

#### Scenario: Tamaño de archivo en el idioma del catálogo
- **WHEN** se pinta un `FileUpload` con un archivo de 1.536 bytes dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el tamaño se escribe `1.5 KB` y no `1,5 KB`

### Requirement: Textos de cada componente sustituibles
Todo texto propio de un componente SHALL poder cambiarse en él, con `labels` o con su prop, y lo que llegue por ahí SHALL mandar sobre el proveedor y sobre el catálogo `es`, también en un Server Component.

#### Scenario: Un caso suelto
- **WHEN** dentro de un `RegulaMessages` en inglés se pinta `<Pagination labels={{ previous: "Atrás" }} />`
- **THEN** el botón de la página anterior dice «Atrás» y el resto, lo del proveedor

#### Scenario: Server Component
- **WHEN** un Server Component de Next pinta `<Spinner labels={{ loading: "Loading…" }} />`
- **THEN** su texto accesible es «Loading…»

### Requirement: Cifras del directo en otro idioma
Los componentes de Stream que escriben cifras o importes SHALL admitir `locale` y SHALL escribirlos con su formato. Sin `locale`, SHALL usar el del `RegulaMessages` más cercano y, si no hay, `es-ES`, sea cual sea el idioma del navegador o del servidor. Una cifra dentro de una frase SHALL llevar el mismo formato que las demás.

#### Scenario: Raid en inglés
- **WHEN** se pinta `StreamAlert` con un raid de 1284 personas y `locale="en-GB"`
- **THEN** se lee «1,284»

#### Scenario: Sin idioma
- **WHEN** se pinta el mismo sin `locale` en un navegador en inglés
- **THEN** se lee «1.284»

#### Scenario: Cifra dentro de una frase
- **WHEN** se pinta `StreamGoal` con 1000 por conseguir dentro de un `RegulaMessages` con el catálogo `en`
- **THEN** la frase sale entera en inglés y la cifra se escribe «1,000»
