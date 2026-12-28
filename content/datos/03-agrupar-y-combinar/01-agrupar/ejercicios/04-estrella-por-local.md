---
title: El producto estrella de cada local
difficulty: dificil
minutes: 15
tags:
  - groupby
  - sort_values
  - drop_duplicates
summary: Encuentra el producto con más unidades vendidas en cada local.
hints:
  - Primero suma las unidades por local y producto, y convierte el resultado en tabla con reset_index().
  - text: Ordena por local y, dentro de cada local, por unidades de mayor a menor. La primera fila de cada local es su producto estrella.
    after: 2
  - text: drop_duplicates(subset=["local"]) conserva justo esa primera fila de cada local.
    after: 3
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
    out: |2
          local  producto  unidades
      0  Centro       pan        27
      1   Norte       pan         8
      2     Sur  hallulla        10
  - files:
      ventas.csv: |
        fecha,local,categoria,producto,unidades,precio
        2026-04-06,Plaza,bebidas,té,3,1990
        2026-04-06,Plaza,abarrotes,arroz,4,1390
        2026-04-07,Puerto,abarrotes,arroz,10,1390
        2026-04-07,Plaza,bebidas,té,1,1990
        2026-04-08,Puerto,bebidas,jugo,5,1490
    hidden: true
    out: |2
          local producto  unidades
      0   Plaza    arroz         4
      1  Puerto    arroz        10
check: tokens
---

Con `ventas.csv`, muestra para cada local el producto del que vendió más unidades, sumando todas sus ventas, y cuántas unidades fueron. Si dos productos empatan, gana el que va primero en orden alfabético. Ordena por local y numera desde 0.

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
    local  producto  unidades
0  Centro       pan        27
1   Norte       pan         8
2     Sur  hallulla        10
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
por_producto = ventas.groupby(["local", "producto"])["unidades"].sum().reset_index()
ordenado = por_producto.sort_values(["local", "unidades"], ascending=[True, False])
estrellas = ordenado.drop_duplicates(subset=["local"]).reset_index(drop=True)
print(estrellas)
```

<!-- explicacion -->
El pan del local Centro aparece en dos ventas: por eso primero se suma por local y producto, y recién después se busca el mayor. Ordenar y quedarse con la primera fila de cada grupo es una técnica que sirve para cualquier "el mejor de cada grupo".

<!-- pasos -->
1. Agrupa por local y por producto, y suma las unidades de cada pareja.
2. Devuelve los grupos a columnas.
3. Ordena por local y, dentro de cada uno, de más a menos unidades.
4. Quédate con la primera fila de cada local.
5. Vuelve a numerar desde 0.

<!-- ojo -->
Si dos productos empatan, gana el que va primero en el alfabeto, y no el que se vendió antes.

<!-- pregunta -->
```quiz
question: Un local vendió 4 panes, 6 quesos y después 5 panes más. ¿Cuál es su producto estrella?
options:
  - El queso
  - El pan
  - Empatan
answer: 1
explain: El pan suma 9 unidades entre sus dos ventas.
```
