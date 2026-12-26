## ADDED Requirements

### Requirement: Tamaño de los iconos en la navegación
`SidebarNav` y el panel móvil de `HeaderNav` SHALL pintar a 20 px el icono que va junto a un nombre. `SidebarNav` de tipo `slim`, donde va solo, SHALL pintarlo a 24 px. Las subsecciones SHALL empezar a la misma altura horizontal que el nombre de su sección.

#### Scenario: Fila con icono y nombre
- **WHEN** se pinta un `SidebarNav` con un elemento con icono
- **THEN** el icono mide 20 px y la fila, los mismos 40 px de alto que antes

#### Scenario: Navegación estrecha
- **WHEN** el tipo es `slim`
- **THEN** los iconos miden 24 px

#### Scenario: Subsecciones alineadas
- **WHEN** se despliega una sección con icono, en `SidebarNav` o en el panel móvil de `HeaderNav`
- **THEN** el texto de sus subsecciones empieza en el mismo punto que el nombre de la sección
