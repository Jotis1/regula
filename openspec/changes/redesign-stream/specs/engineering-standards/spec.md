## MODIFIED Requirements

### Requirement: Normas del directo en Componentes
Las cinco normas de lo que sale en un directo SHALL estar en el área de componentes con los IDs `CMP-010` a `CMP-014`. Los IDs `STM-001` a `STM-005` SHALL NOT volver a usarse. Toda norma o texto de la guía que citaba un ID `STM` SHALL citar el nuevo.

#### Scenario: Animaciones de un directo
- **WHEN** se pide la norma `CMP-012`
- **THEN** dice que en un directo solo se mueve lo que aparece, lo que se va y las cifras y barras que cambian de valor

#### Scenario: ID retirado
- **WHEN** se pide la norma `STM-003`
- **THEN** no existe, y ninguna norma de la guía la cita

## ADDED Requirements

### Requirement: Movimiento y logos en un directo
`CMP-012` SHALL decir que en un directo solo se mueve lo que aparece, lo que se va y lo que cambia de valor, y SHALL admitir los emotes animados del público, quietos con movimiento reducido. `CMP-013` SHALL decir que los logos de las plataformas van en blanco.

#### Scenario: Emote animado
- **WHEN** un chat enseña un emote animado y, con movimiento reducido, su versión quieta
- **THEN** cumple `CMP-012`

#### Scenario: Logo de plataforma
- **WHEN** una pieza del directo lleva el logo de YouTube en rojo
- **THEN** incumple `CMP-013`
