## MODIFIED Requirements

### Requirement: Componentes reales en el artefacto
El bundle del artefacto SHALL ser `@jotis-me/react` compilado como un único script clásico que lee React de `window.React` y expone los componentes en `window.Jotis` con los mismos nombres y props que el paquete. Un enlace con `javascript:` no SHALL ejecutarse, igual que en las apps.

#### Scenario: Mismo componente que en las apps
- **WHEN** una vista previa del artefacto pinta `Jotis.Button` con `hierarchy="secondary"` y `size="lg"`
- **THEN** se ve igual que el mismo botón en la web, en claro y en oscuro

#### Scenario: Vista previa con utilidades propias
- **WHEN** una vista previa del artefacto monta un ejemplo de `Jotis.previews` que usa utilidades que no aparecen en el paquete (por ejemplo, la rejilla del ejemplo de AppIcon)
- **THEN** esas utilidades están en la hoja y la vista previa coincide con la captura aprobada del componente

#### Scenario: React del artefacto
- **WHEN** se carga el bundle en una página con React 18 UMD
- **THEN** cada componente del catálogo se monta sin errores en consola

#### Scenario: Tema oscuro del artefacto
- **WHEN** una vista previa pone `data-theme="dark"` en la raíz
- **THEN** los componentes toman los valores oscuros de los tokens, igual que con `.dark-mode` en las apps

#### Scenario: Enlace que ejecuta código
- **WHEN** un diseño pasa a `Jotis.Button` un `href` que empieza por `javascript:`
- **THEN** al pulsarlo no se ejecuta nada
