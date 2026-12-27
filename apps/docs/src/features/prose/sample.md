## Cómo cerramos octubre

El mes acaba con **1.284,50 €** de gasto, un poco menos que [septiembre](/). Casi todo se va en tres cosas:

1. El alquiler y los suministros.
2. La compra de cada semana.
3. El tren:
    - ida y vuelta los lunes,
    - y un viaje a Bilbao.

> Lo que se apunta el mismo día no hay que buscarlo en marzo.

### Repetir la cuenta

Pulsa <kbd>Ctrl K</kbd>, busca `octubre` y copia la consulta:

```sql
select sum(importe) from gastos;
```

| Categoría | Gasto |
| --- | --- |
| Hogar | 742,00 € |
| Comida | 318,40 € |
| Transporte | 224,10 € |

---

Las cifras salen de las cuentas conectadas y se actualizan cada noche.
