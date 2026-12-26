# Design

## Decisions

### D1. Sugerir, nunca cambiar

El campo no toca lo escrito sin permiso. Puede que «gmai.com» sea de verdad el dominio de alguien, así que se ofrece y la persona decide. La sugerencia no es un error: no va en rojo y no impide enviar.

### D2. `Autocomplete`

Se hace sobre el `ComboBox` de React Aria, como el `Select` con buscador, pero admite texto libre. Props: las de `Input`, más `options`, `value`, `onChange(texto)`, `onSelect(opción)` y `loading`. Con sugerencias de un servidor, la app cambia `options` según lo escrito y pone `filter={false}`; el campo no pide nada. La búsqueda no distingue mayúsculas ni tildes. Si no hay sugerencias, no se abre ninguna lista vacía.

### D3. Con `type="email"`

- Tras la arroba salen los dominios que encajan: con «ana@gm», «ana@gmail.com».
- Al salir del campo, si el dominio se parece mucho a uno conocido sin serlo, debajo sale la pregunta con un botón que lo corrige.
- «Se parece mucho» es a dos letras de distancia, o a una en los dominios cortos.
- La lista de dominios trae los habituales y se cambia con `domains`, por ejemplo para poner antes el de la empresa.

### D4. Por qué no en `Input`

`Input` está en todas partes y es ligero. La lista de sugerencias pesa bastante más y no debe pagarla quien no la usa.

### D5. La norma

`CMP-016` pide, por este orden: dar a elegir cuando las opciones se conocen, sugerir cuando no, aceptar el dato se escriba como se escriba y decir los límites antes. Va con nivel DEBERÍA porque depende del campo. `CNT-006` sigue diciendo cómo se escribe un error cuando ya ha ocurrido.

## Risks

- Preguntar por un dominio que está bien molesta. Mitigación: los dominios reales parecidos, como `mail.com` y `gmx.com`, están en la lista de conocidos, y la pregunta sale una vez por valor.
