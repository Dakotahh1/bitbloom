---
title: Unidades por local y categoría
difficulty: media
minutes: 10
tags:
  - pivot_table
summary: Arma una tabla dinámica de unidades con totales por fila y columna.
hints:
  - pd.pivot_table con values="unidades", index="local" y columns="categoria".
  - text: Pide aggfunc="sum" y fill_value=0, y los totales con margins=True y margins_name="Total".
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
      categoria  bebidas  lácteos  panadería  Total
      local
      Centro           2        8         27     37
      Norte            4        9          8     21
      Sur              6        9         10     25
      Total           12       26         45     83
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
      categoria  abarrotes  bebidas  Total
      local
      Plaza              4        4      8
      Puerto            10        5     15
      Total             14        9     23
check: tokens
---

Con `ventas.csv`, arma una tabla con los locales en las filas, las categorías en las columnas y las unidades vendidas en cada cruce. Las combinaciones sin ventas deben mostrar 0, y la tabla debe terminar con una fila y una columna llamadas `Total`.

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
categoria  bebidas  lácteos  panadería  Total
local
Centro           2        8         27     37
Norte            4        9          8     21
Sur              6        9         10     25
Total           12       26         45     83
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
tabla = pd.pivot_table(
    ventas,
    values="unidades",
    index="local",
    columns="categoria",
    aggfunc="sum",
    fill_value=0,
    margins=True,
    margins_name="Total",
)
print(tabla)
```

<!-- explicacion -->
Sin `aggfunc="sum"`, la tabla mostraría el promedio de unidades por venta y no las unidades vendidas. Los totales de `margins` se calculan con la misma cuenta que la tabla.

<!-- pasos -->
1. Decide qué va en las filas, qué en las columnas y qué número en cada cruce.
2. La cuenta es una suma. Hay que pedirla, porque si no, sale el promedio.
3. Pide un 0 para las combinaciones sin ventas.
4. Agrega los totales, con el nombre que se pide.

<!-- ojo -->
En los cruces van unidades, y no pesos.

<!-- pregunta -->
```quiz
question: Un local vendió 8 panes y después 5 hallullas. ¿Qué va en su cruce con panadería?
options:
  - "6.5"
  - "13"
  - "2"
answer: 1
explain: Se suman las unidades de todas sus ventas de esa categoría.
```
