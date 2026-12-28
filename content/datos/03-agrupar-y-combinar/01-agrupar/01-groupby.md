---
title: Agrupar con groupby
minutes: 18
---

Muchas preguntas de análisis tienen la forma "¿cuánto por cada...?": cuánto vendió cada local, cuál es el promedio de cada carrera, cuántos reclamos hubo cada mes. En pandas, todas se responden con `groupby`.

Los ejemplos de esta lección usan las ventas de una semana de una cadena de almacenes:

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
print(ventas.groupby("local")["total"].sum())
```

`groupby` trabaja en tres pasos, que se conocen como **dividir, aplicar y combinar**:

1. **Divide** la tabla en grupos, uno por cada valor distinto de `local`.
2. **Aplica** una cuenta a cada grupo: aquí, sumar la columna `total`.
3. **Combina** los resultados en una Series nueva, con los grupos como índice.

El resultado queda ordenado por el nombre del grupo. Para ver primero el que más vendió, agrega `.sort_values(ascending=False)`.

```pip
idea: "Se lee como una frase: por cada local, toma el total y súmalo. Primero el grupo, después la columna y al final la cuenta."
question: ¿Cómo pides el promedio de unidades de cada producto?
options:
  - ventas.groupby("unidades")["producto"].mean()
  - ventas.groupby("producto")["unidades"].mean()
  - ventas["producto"].mean()
answer: 1
explain: El grupo es el producto, y lo que se promedia son las unidades.
```

## Las cuentas más usadas

| Cuenta | Entrega, por grupo |
| --- | --- |
| `sum()`, `mean()`, `median()` | la suma, el promedio y la mediana |
| `min()`, `max()` | el menor y el mayor |
| `count()` | cuántos datos hay, sin contar los faltantes |
| `size()` | cuántas filas tiene, con o sin faltantes |
| `nunique()` | cuántos valores distintos hay |

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas.groupby("categoria")["unidades"].mean().round(1))
print(ventas.groupby("local").size())
print(ventas.groupby("local")["producto"].nunique())
```

## Varias cuentas a la vez: agg

`agg` recibe una lista de cuentas y entrega una columna por cada una:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
print(ventas.groupby("local")["total"].agg(["sum", "mean", "count"]))
```

Para elegir el nombre de cada columna del resultado, se usa la **agregación con nombre**: cada argumento es `nombre=("columna", "cuenta")`. Así puedes resumir columnas distintas en una sola tabla:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
resumen = ventas.groupby("local").agg(
    ventas=("total", "count"),
    unidades=("unidades", "sum"),
    monto=("total", "sum"),
)
print(resumen.sort_values("monto", ascending=False))
```

## Agrupar por dos columnas

Con una lista de columnas, cada grupo es una combinación de valores:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
print(ventas.groupby(["local", "categoria"])["total"].sum())
```

El resultado tiene un índice de dos niveles. Para seguir trabajando con él (filtrarlo, ordenarlo, graficarlo), casi siempre conviene devolver los grupos a columnas con `reset_index()`:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
tabla = ventas.groupby(["local", "categoria"])["total"].sum().reset_index()
print(tabla[tabla["total"] > 10000])
```

```pip
idea: Después de agrupar, el grupo queda en el índice y deja de ser una columna. Con reset_index() la recuperas.
question: Hay 3 locales, y cada uno vendió de 3 categorías. ¿Cuántas filas salen al agrupar por las dos?
options:
  - "3"
  - "6"
  - "9"
answer: 2
explain: Una por cada combinación que existe.
```

```quiz
question: ¿Qué entrega ventas.groupby("local")["total"].sum()?
options:
  - Una Series con un total por local
  - El total de todas las ventas
  - La tabla completa ordenada por local
  - Un DataFrame con una fila por venta
answer: 0
explain: groupby divide por local, sum suma cada grupo y el resultado es una Series cuyo índice son los locales.
```
