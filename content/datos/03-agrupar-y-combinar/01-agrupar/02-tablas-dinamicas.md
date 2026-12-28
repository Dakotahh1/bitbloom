---
title: Tablas dinámicas
minutes: 14
---

`groupby` con dos columnas muestra los grupos uno debajo del otro. Para comparar, muchas veces es más claro una tabla de doble entrada: un grupo en las filas y el otro en las columnas, como las tablas dinámicas de una planilla de cálculo.

```csv file=ventas.csv
fecha,local,categoria,producto,unidades,precio
2026-03-02,Centro,panadería,pan,12,1200
2026-03-02,Centro,lácteos,leche,5,990
2026-03-02,Norte,panadería,pan,8,1200
2026-03-03,Norte,lácteos,queso,2,4590
2026-03-03,Centro,lácteos,queso,3,4590
2026-03-03,Sur,panadería,hallulla,10,1500
2026-03-04,Norte,lácteos,leche,7,990
2026-03-04,Centro,panadería,pan,15,1200
2026-03-04,Norte,bebidas,café,4,3990
2026-03-05,Sur,bebidas,jugo,6,1490
2026-03-05,Sur,lácteos,yogur,9,450
2026-03-05,Centro,bebidas,café,2,3990
```

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
tabla = pd.pivot_table(
    ventas,
    values="total",
    index="local",
    columns="categoria",
    aggfunc="sum",
    fill_value=0,
)
print(tabla)
```

| Parámetro | Qué indica |
| --- | --- |
| `values` | la columna que se resume |
| `index` | lo que va en las filas |
| `columns` | lo que va en las columnas |
| `aggfunc` | la cuenta: `"sum"`, `"mean"`, `"count"`... |
| `fill_value` | qué poner en las combinaciones que no existen; si no lo das, quedan como `NaN` |

> [!WARNING]
> Si no indicas `aggfunc`, `pivot_table` calcula el **promedio**, no la suma. Es un error fácil de cometer y difícil de notar, porque la tabla se ve igual de razonable.

Con `margins=True` se agregan una fila y una columna con los totales, y `margins_name` les pone nombre:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
tabla = pd.pivot_table(ventas, values="unidades", index="local", columns="categoria",
                       aggfunc="sum", fill_value=0, margins=True, margins_name="Total")
print(tabla)
```

```pip
idea: "Antes de escribirla, dibújala en un papel: qué va en las filas, qué en las columnas y qué número en cada cruce."
question: Quieres las notas promedio de cada carrera, con un año en cada columna. ¿Qué va en index?
options:
  - La carrera
  - El año
  - La nota
answer: 0
explain: En index van las filas. El año va en columns, y la nota, en values.
```

## Contar combinaciones: crosstab

Cuando solo quieres saber cuántas veces aparece cada combinación, `pd.crosstab(filas, columnas)` arma la tabla de frecuencias, también llamada **tabla de contingencia**:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(pd.crosstab(ventas["local"], ventas["categoria"]))
print(pd.crosstab(ventas["local"], ventas["categoria"], normalize="index").round(2))
```

Con `normalize="index"`, cada fila suma 1: muestra qué proporción de las ventas de cada local corresponde a cada categoría. Con `normalize="columns"` son las columnas las que suman 1.

```pip
idea: Para comparar grupos de distinto tamaño, usa proporciones. Diez reclamos en un local chico pueden ser más graves que veinte en uno grande.
```

```quiz
question: pd.pivot_table(ventas, values="total", index="local") sin aggfunc, ¿qué calcula para cada local?
options:
  - El promedio de total
  - La suma de total
  - Cuántas ventas hay
answer: 0
explain: La cuenta por defecto de pivot_table es el promedio. Para sumar hay que pedir aggfunc="sum".
```
