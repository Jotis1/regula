# Diseño

## D1. `Card` es solo la caja

| Prop | Qué hace |
| --- | --- |
| `children` | El contenido, con relleno |
| `header` | Va encima y sin relleno: para `CardHeader`, que ya trae el suyo |
| `size` | `md` (por defecto): relleno de 24 y `radius-2xl`. `sm`: relleno de 16 y `radius-xl`, para las que van en fila o en una columna |
| `as` | `div` (por defecto), `li`, `article` o `section` |
| `className` y los atributos nativos | Pasan a la raíz: el tablero necesita `draggable`, `id` y `tabIndex` |

- Fondo `bg-primary` y borde `border-secondary`, sin sombra: está en la página, no encima (`STA-001`). Los dos radios son los de `LAY-004` y el relleno de 24 es el de `LAY-002`.
- Sin `onClick` ni `href`: para una tarjeta que lleva a un sitio está `LinkCard`.
- La ficha dice primero cuándo no va: si basta el espacio para separar (`LAY-007`), sobra la caja, y una tarjeta no va dentro de otra.
- La receta del tablero pasa a usarla.

## D2. El buscador

Se busca en este orden, y cada paso solo corre si el anterior no ha encontrado nada en su grupo. Así lo que ya funciona no cambia.

1. Tal como se ha escrito, como hoy.
2. En singular: cada palabra sin su `s` o su `es` final.
3. Lo que tenga más palabras, como hoy.

Los alias pasan a un campo propio (`keywords`). Una palabra o frase entera de los alias va detrás de las coincidencias en el nombre y delante de las de la descripción.

Alias nuevos, en `COMPONENT_KEYWORDS`:

| Búsqueda | Componente |
| --- | --- |
| `kpi`, `stat card` | `MetricCard` |
| `search bar` | `FilterBar`, `CommandMenu` |
| `delete confirmation`, `confirm dialog` | `Modal` |
| `side panel` | `Slideout` |
| `user menu` | `Dropdown` |
| `surface`, `box`, `panel`, `caja` | `Card` |
| `layout` | `Container` |
| `login form` | `Input`, `SocialButton` |

`stack` sigue sin resultado: Regula no lo tiene y se hace con Tailwind. Devolver algo parecido engañaría.

## D3. `alwaysLoad`

`"alwaysLoad": true` en la entrada de `regula` del `.mcp.json`. Es una opción documentada de Claude Code, y vale para servidores remotos. Los clientes que no la conocen deberían ignorarla: se comprueba con uno antes de ponerla en la norma.

La documentación no aclara si el arranque espera al servidor. Se mide con el servidor accesible y sin red. Si sin red el arranque se queda parado, no se recomienda.

## D4. El hook

Un solo archivo, `.claude/hooks/regula-first.mjs`, sin dependencias, para dos momentos:

- **Después de una herramienta de Regula** (`mcp__regula__.*`), haya ido bien o mal, deja una marca con el identificador de la sesión en la carpeta temporal. Que cuente también si falla evita que un MCP caído pare el trabajo.
- **Antes de `Write`**, si el archivo no existe, acaba en `.tsx`, `.jsx`, `.astro` o `.vue` y no es un test, mira la marca. Si no está, lo para, deja la marca y dice qué hacer: `search` o `get_guide`. Así para una sola vez por sesión.

No para los retoques: editar lo que ya existe no pasa por aquí. Si el propio hook falla, deja pasar.

Es un recordatorio, no una barrera. Un agente puede crear el archivo desde la terminal, y consultar no es hacer caso.

Dos cosas no están documentadas y se prueban antes de darlo para copiar: si un subagente comparte identificador con la sesión principal, y si el identificador sigue igual al compactar. Si un subagente no lo comparte, el hook no se aplica a los subagentes.

## D5. OpenSpec

En `openspec/config.yaml`:

```yaml
rules:
    design:
        - If the change touches the UI, say which Regula recipe, standards and components you looked up, which ones you use, and why nothing fits for each piece you build yourself
```

`AGT-013` pasa a pedirlo en la propuesta. La PR solo lo repite si cambió al programar.

## Riesgos

- **Que todo acabe en tarjetas.** La ficha lo frena, pero no lo impide. Se mira en las próximas apps de prueba.
- **Que el hook moleste.** Solo salta una vez por sesión y al crear. Si aun así estorba, se quita de `settings.json` sin tocar nada más.

## Medido el 2026-12-30

Con Claude Code 2.1.358 en Windows, en modo no interactivo (`claude -p`) y con Haiku. Una medida por caso.

| Qué | Resultado |
| --- | --- |
| Contexto que ocupa `alwaysLoad` | 2.465 tokens más por sesión (de 42.689 a 45.154) |
| Arranque con el servidor accesible | Igual con y sin `alwaysLoad`: 4,7 s |
| Servidor que rechaza la conexión | Arranca y responde sin esperar: 2,5 s |
| Servidor que no contesta | 19 s, con y sin `alwaysLoad`: la espera no la pone la opción |
| Subagente | Mismo `session_id` que la sesión principal, con su `agent_id` aparte: la marca vale para los dos |
| Tras `/compact` y al retomar la sesión | Mismo `session_id` |

- **El hook se aplica también a los subagentes.** Si la sesión principal ya ha consultado Regula, un subagente pasa sin consultar.
- **Con el servidor caído, el agente se quedaba encerrado.** Sus herramientas no existen en la sesión, así que ni una llamada fallida dejaba marca. Por eso el hook la deja también al parar. Repetido el caso, avisa una vez, lo dice y crea el archivo.
- **Otro cliente ignora `alwaysLoad`:** el inspector oficial de MCP (2.21.0) lee ese mismo `.mcp.json` y lista las nueve herramientas.
- **Falta por comprobar:** el arranque de una sesión interactiva con el servidor sin contestar.
