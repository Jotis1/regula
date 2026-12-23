# Spec Delta

## MODIFIED Requirements

### Requirement: Área de CI: checks obligatorios
El área de CI SHALL tener el prefijo `INT` y fijar, con nivel DEBE y para todos los proyectos:
- que un workflow con checks obligatorios no se filtra por rutas ni por ramas: los jobs se saltan por dentro, con `if:`;
- que solo se saltan jobs cuando todo lo cambiado está en una lista explícita de rutas que ninguna comprobación lee, y nunca en la rama principal;
- que el único check obligatorio es un job puerta con `if: always()`, que falla si algún job del que depende falló o se canceló.

#### Scenario: Filtro de rutas en el workflow
- **WHEN** se mira el ejemplo que no cumple la norma de los filtros
- **THEN** enseña un workflow con `on.pull_request.paths-ignore`, y la norma explica que entonces el check obligatorio queda en «Pending» y bloquea la PR

#### Scenario: Cambio fuera de la lista
- **WHEN** se lee la norma de la lista de rutas
- **THEN** dice que basta un archivo fuera de la lista para que corran todos los jobs, y que la config del CI y de Turbo nunca está en ella

#### Scenario: Dependencia fallida
- **WHEN** se lee el porqué de la norma del job puerta
- **THEN** explica que un job saltado porque falló el job del que depende cuenta como verde, y que la puerta lo impide mirando el resultado de cada job

#### Scenario: Push a la rama principal
- **WHEN** se lee la norma de la lista de rutas
- **THEN** dice que en la rama principal corren todos los jobs, porque de ahí se publica

### Requirement: Área de CI: caché y despliegues
El área de CI SHALL fijar:
- con nivel DEBE, que los `outputs` de una tarea de Turbo incluyen todo lo que lee un paso posterior o el despliegue, y su `env`, las variables que cambian la salida;
- con nivel DEBERÍA, que el CI usa la caché remota de Turbo, con el token solo en los jobs que corren sobre la rama principal;
- con nivel DEBERÍA y para las apps, que el despliegue se salta si la app no cambia, con `turbo query affected` y no con `turbo-ignore`.

#### Scenario: Salida que no se guarda
- **WHEN** se mira el ejemplo que no cumple la norma de los `outputs`
- **THEN** enseña una tarea `build` sin la carpeta que publica el adaptador de Vercel, y el porqué cuenta que un acierto de caché publica entonces un despliegue vacío

#### Scenario: Despliegue condicionado
- **WHEN** se mira el ejemplo que cumple la norma de los despliegues
- **THEN** enseña un `vercel.json` con `ignoreCommand` que llama a `turbo query affected --packages` con el nombre de la app y `--exit-code`, terminado en `|| exit 1`

#### Scenario: Token en una PR
- **WHEN** se lee el porqué de la norma de la caché remota
- **THEN** explica que una PR ejecuta código sin revisar, y que con el token podría escribir en la caché que usan los demás

### Requirement: OWASP A03: cadena de suministro
`SEC-013` SHALL fijar con nivel DEBE, para todos los proyectos, que las dependencias salen del registro de npm, nunca de una URL de Git ni de un tarball, tampoco en `overrides` ni en el lockfile, y que un script de terceros que se carga de otro origen lleva `integrity`. Su porqué SHALL nombrar `SEC-001`, `SEC-002`, `SEC-005`, `SEC-007` y `VER-006`.

#### Scenario: Dependencia de Git
- **WHEN** un `package.json` declara `"lib": "github:org/lib"`
- **THEN** incumple la norma
