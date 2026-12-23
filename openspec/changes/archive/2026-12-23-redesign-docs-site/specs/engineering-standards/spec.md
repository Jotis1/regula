# Spec Delta

## MODIFIED Requirements

### Requirement: Áreas de diseño
Las normas de diseño SHALL ser áreas de Normas, al mismo nivel que las demás: Contenido, Color, Tipografía, Espaciado, Sombras y estados, Iconografía, Fondos, Marca, Documentos y PDF, y Componentes. SHALL llevar los mismos campos que cualquier norma. Una regla que ya está en otra área SHALL NOT repetirse. Un tipo de componente SHALL NOT tener un área propia: sus normas van en Componentes.

#### Scenario: Una acción principal
- **WHEN** se busca cuántos botones primarios admite una vista
- **THEN** la norma `CMP-001`, con nivel DEBE, dice que uno como mucho

#### Scenario: Regla que ya existía
- **WHEN** se busca en el área de color el contraste mínimo del texto
- **THEN** no hay una norma nueva, porque lo fija `ACC-005`

#### Scenario: Normas del directo
- **WHEN** un programa descarga `/standards.json`
- **THEN** no hay un área `stream`, y las normas de lo que sale en un directo están en el área `components`

## ADDED Requirements

### Requirement: Normas del directo en Componentes
Las cinco normas de lo que sale en un directo SHALL estar en el área de componentes con los IDs `CMP-010` a `CMP-014`, con el mismo nivel, enunciado, ejemplos y dibujos que tenían. Los IDs `STM-001` a `STM-005` SHALL NOT volver a usarse. Toda norma o texto de la guía que citaba un ID `STM` SHALL citar el nuevo.

#### Scenario: Animaciones de un directo
- **WHEN** se pide la norma `CMP-012`
- **THEN** dice que en un directo solo se anima lo que aparece o se va, lo mismo que decía `STM-003`

#### Scenario: ID retirado
- **WHEN** se pide la norma `STM-003`
- **THEN** no existe, y ninguna norma de la guía la cita

### Requirement: Movimiento al presentar el producto
`STA-003` SHALL seguir prohibiendo el movimiento de adorno y SHALL permitir, donde se presenta el producto (una portada, una página de presentación, una demo o un onboarding), componentes reales de muestra que se usan solos, con cuatro condiciones: no se desplazan, con movimiento reducido nada cambia solo, la muestra no recibe el foco ni se anuncia, y no compite con la acción principal. En una pantalla de trabajo SHALL NOT valer.

#### Scenario: Portada con componentes que se usan solos
- **WHEN** una portada enseña un interruptor de muestra que un puntero enciende y apaga, y lo deja quieto con movimiento reducido
- **THEN** cumple `STA-003`

#### Scenario: Demo en un onboarding
- **WHEN** el primer paso de un onboarding enseña cómo se filtra una tabla con una muestra que se usa sola
- **THEN** cumple `STA-003`

#### Scenario: Pantalla de trabajo
- **WHEN** la lista de gastos de una app lleva tarjetas que cambian solas
- **THEN** incumple `STA-003`

#### Scenario: Adorno que se desplaza
- **WHEN** una portada lleva componentes que cruzan la pantalla de un lado a otro
- **THEN** incumple `STA-003`
