---
title: Cuánto vendió cada local
difficulty: facil
minutes: 6
tags:
  - groupby
  - sum
summary: Suma las ventas de cada local y ordénalas de mayor a menor.
hints:
  - Crea la columna total y agrupa por local.
  - text: Después de sumar, ordena con sort_values(ascending=False).
    after: 2
tests:
  - files:
      ventas.csv: |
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
    out: |
      local
      Centro    59100
      Norte     41670
      Sur       27990
      Name: total, dtype: int64
  - files:
      ventas.csv: |
        fecha,local,categoria,producto,unidades,precio
        2026-04-06,Plaza,bebidas,té,3,1990
        2026-04-06,Plaza,abarrotes,arroz,4,1390
        2026-04-07,Puerto,abarrotes,arroz,10,1390
        2026-04-07,Plaza,bebidas,té,1,1990
        2026-04-08,Puerto,bebidas,jugo,5,1490
    hidden: true
    out: |
      local
      Puerto    21350
      Plaza     13520
      Name: total, dtype: int64
check: tokens
---

Con `ventas.csv`, muestra el total vendido por cada local (unidades por precio), del que más vendió al que menos.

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

Con ese archivo, la salida es:

```output
local
Centro    59100
Norte     41670
Sur       27990
Name: total, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
por_local = ventas.groupby("local")["total"].sum()
print(por_local.sort_values(ascending=False))
```

<!-- explicacion -->
`groupby("local")["total"].sum()` entrega una Series con un total por local, ordenada por nombre. Como es una Series, se ordena con `sort_values` sin indicar columna.

<!-- pasos -->
1. Crea la columna del total de cada venta.
2. Agrupa por local y suma esa columna.
3. Ordena el resultado de mayor a menor.

<!-- ojo -->
Se ordena por lo vendido, y no por el nombre del local.

<!-- pregunta -->
```quiz
question: Un local tuvo 5 ventas y otro, 3. ¿Cuál vendió más?
options:
  - El de 5
  - El de 3
  - Con eso no se puede saber
answer: 2
explain: Importa cuánto suman en pesos, y no cuántas ventas hubo.
```
