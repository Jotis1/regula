## ADDED Requirements

### Requirement: Elegir el tema
`@jotis-me/react/theme` SHALL ofrecer `ThemeScript`, que pone el tema antes del primer pintado, y `useTheme`, que dice y cambia la elección entre `system`, `light` y `dark`. La elección SHALL recordarse. Sin elección, el tema SHALL seguir al sistema, también si cambia con la página abierta.

#### Scenario: Volver con el oscuro elegido
- **WHEN** alguien que eligió el oscuro abre la página con el sistema en claro
- **THEN** el primer pintado ya es oscuro

#### Scenario: Volver al sistema
- **WHEN** alguien elige `system`
- **THEN** se borra lo guardado y el tema es el del sistema

#### Scenario: Almacenamiento bloqueado
- **WHEN** el navegador no deja guardar datos
- **THEN** el tema cambia igual en esa página y nada falla

#### Scenario: Política de seguridad
- **WHEN** una app pasa `nonce` a `ThemeScript`
- **THEN** el script lo lleva
