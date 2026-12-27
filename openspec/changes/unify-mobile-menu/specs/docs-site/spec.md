# Web de Regula

## MODIFIED Requirements

### Requirement: Menú móvil
En pantallas estrechas la web SHALL sustituir la navegación lateral y las secciones de la cabecera por el menú móvil de `HeaderNav`, con las cuatro secciones y lo que cada una lleva en su lateral. El menú SHALL atrapar el foco y cerrarse con Escape. La búsqueda y el tema SHALL estar solo en la barra. En el escritorio, la cabecera no SHALL cargar más JavaScript por ello.

#### Scenario: Abrir y cerrar
- **WHEN** a 390px de ancho se abre el menú y se pulsa Escape
- **THEN** el menú se cierra y el foco vuelve al botón que lo abrió

#### Scenario: Llegar al historial de cambios
- **WHEN** a 390 px, en la página de `Button`, se abre el menú, se pulsa «Empezar» y después «Historial de cambios»
- **THEN** se abre `/changelog/`

#### Scenario: Llegar a un componente
- **WHEN** a 390 px, en la portada, se abre el menú y se despliegan «Componentes» y «Acciones»
- **THEN** `Button` es un enlace a su página

### Requirement: Tema claro y oscuro
La web SHALL ofrecer en la cabecera, en todos los anchos, un selector de tema con tres opciones: Sistema, Claro y Oscuro. Claro y Oscuro aplican o quitan `dark-mode` en toda la página y se recuerdan entre visitas; Sistema borra la elección guardada y sigue la preferencia del sistema, también si cambia con la página abierta. La primera vez la web SHALL usar la del sistema, sin parpadeo del tema equivocado al cargar.

#### Scenario: Recordar tema
- **WHEN** el usuario elige oscuro y recarga la página
- **THEN** la página carga directamente en oscuro

#### Scenario: Volver al sistema
- **WHEN** el usuario elige "Sistema" en la cabecera a 390 px, con el sistema en oscuro
- **THEN** la página pasa a oscuro y deja de recordar una elección propia

#### Scenario: Volver al sistema en escritorio
- **WHEN** en escritorio, con oscuro elegido y el sistema en claro, el usuario abre el selector de la cabecera y elige "Sistema"
- **THEN** la página pasa a claro, deja de recordar una elección propia y, si el sistema cambia a oscuro sin recargar, la página pasa a oscuro

#### Scenario: El selector dice lo elegido
- **WHEN** el usuario abre el selector de la cabecera
- **THEN** ve Sistema, Claro y Oscuro con la opción actual marcada, y el botón que lo abre muestra el icono y el nombre de esa opción (pantalla y «Sistema», sol y «Claro», luna y «Oscuro») desde la primera pintura, y tiene un nombre accesible que dice el tema elegido

#### Scenario: Mismo estado en los dos selectores
- **WHEN** el usuario elige "Claro" en la cabecera de escritorio y después estrecha la ventana a 390px
- **THEN** el selector de la barra móvil tiene "Claro" elegido
