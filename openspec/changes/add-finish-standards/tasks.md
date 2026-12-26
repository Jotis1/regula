# Tasks

## 1. Normas

- [x] 1.1 Las siete normas en `layout`, `iconography`, `typography` y `color`, con sus ejemplos visuales. Verificar con los tests de la web y mirando cada ejemplo en claro y en oscuro

## 2. Componentes

- [x] 2.1 `LAY-006`: repasar las cajas con 8 px de padding o menos que envuelven otra pieza con radio, y corregir las que no cumplan. Verificar con una lista de cada una y su cuenta:
  - Cambian: `Dropdown` y `ContextMenu`, `Select`, `MultiSelect` y las horas de `DatePicker` (opciones de 6 a 6 px del borde: 12), `CommandMenu` (opciones de 8 a 8 px: 16), la barra flotante pequeña de `TextEditor` (6 y 4: 10, queda en 8) y la grande no (6 y 8: 14, queda en 12), y el submenú del móvil de `MarketingNav` (8 y 8: 16)
  - Ya cumplían: `Tabs` (6 y 4: 8), el enlace de `Message` (6 y 4: 8) y `ScreenMockup` (28 y 4: 32)
- [x] 2.2 `ICN-007`: repasar los iconos asimétricos («play», flechas, enviar) y los botones con icono y texto. Se mueven 1 px los «play» que van dentro de un círculo (`VideoPlayer` y el audio de `Message`); los demás no tienen un círculo o una caja que los delate, y los botones reparten igual el espacio con texto e icono
- [x] 2.3 `TYP-005`: cifras tabulares en `Table`, `MetricCard`, `PricingCard` y en los demás componentes que enseñan el dato de una cifra: así lo decidió el dueño del repo, para no llevar excepciones. Verificar con un test de `Table`
- [x] 2.4 `TYP-006`: `text-balance` en los titulares de los componentes y `text-pretty` en su texto de apoyo
- [x] 2.5 `COL-010`: borde fino en las fotos, sin tocar logos, iconos ni maquetas
- [x] 2.6 `MultiSelect` y `TagInput` envían un campo por valor. Verificar con un formulario real: valor con coma, sin valores y desactivado. Poner al día sus fichas, la de `Select` y la de `Textarea`

## 3. Repo

- [x] 3.1 `jumps` admite la duración y la prueba de las casillas da 60 ms. Verificar en Firefox a 30 imágenes por segundo, y que un salto de verdad sigue fallando
- [x] 3.2 Borrar las ramas de la lista, comprobando antes que cada una sigue sin trabajo fuera de `main`, y apuntar sus commits en la PR

## 4. Cierre

- [x] 4.1 Página con el antes y el después de cada componente que cambia de aspecto, para que la revise el dueño del repo
- [ ] 4.2 Capturas aprobadas al día, changeset menor, todas las comprobaciones en verde, y archivar el cambio en la misma PR
