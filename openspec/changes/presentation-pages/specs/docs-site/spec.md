## MODIFIED Requirements

### Requirement: Recetas por tipo de página
La web SHALL tener una receta para la portada de un producto, una web personal, un negocio local, una carta o catálogo, los precios y un panel. Cada una SHALL decir a qué viene quien entra, qué se ve primero, qué suele sobrar y con qué componentes se hace. SHALL presentarse como punto de partida y no como norma. Ninguna receta, de estas o de las de pantallas de trabajo, SHALL dictar en una lista el orden de la página ni repetir lo que ya dice una norma: la enlaza.

#### Scenario: Preparar una portada
- **WHEN** alguien abre la receta de portada de producto
- **THEN** encuentra las preguntas que hay que contestar antes de dibujar y enlaces a los componentes

#### Scenario: Borrar desde una lista
- **WHEN** alguien lee la receta de la lista de gestión
- **THEN** encuentra cómo se hace con Regula y un enlace a `CPS-015`, que dice cuándo se pregunta

#### Scenario: Preparar una web personal
- **WHEN** alguien abre la receta de web personal
- **THEN** encuentra cómo presentar proyectos, experiencia y formación, y con qué componentes

## ADDED Requirements

### Requirement: Con qué dar cuerpo a una portada
Las recetas de portada de producto y de web personal SHALL decir, además de qué suele sobrar, dos o tres formas buenas de presentar una lista de ideas, una experiencia o una cifra.

#### Scenario: Una lista de ideas sin muestra
- **WHEN** un agente tiene una lista de ideas y nada que enseñar de cada una
- **THEN** la receta le dice cómo presentarla sin dejarla en texto plano
