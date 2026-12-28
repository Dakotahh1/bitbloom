---
title: Resumen por categoría
difficulty: media
minutes: 10
tags:
  - agg
  - groupby
summary: Arma un resumen con varias columnas por categoría usando la agregación con nombre.
hints:
  - La agregación con nombre se escribe agg(ventas=("total", "count"), ...).
  - text: Ordena el resumen con sort_values("monto", ascending=False).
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
    out: |2
                 ventas  unidades  monto
      categoria
      panadería       4        45  57000
      lácteos         5        26  38880
      bebidas         3        12  32880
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
                 ventas  unidades  monto
      categoria
      abarrotes       2        14  19460
      bebidas         3         9  15410
check: tokens
---

Con `ventas.csv`, arma un resumen por categoría con tres columnas: `ventas` (cuántas ventas hubo), `unidades` (las unidades vendidas) y `monto` (la suma de unidades por precio). Muéstralo ordenado del mayor monto al menor.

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
           ventas  unidades  monto
categoria
panadería       4        45  57000
lácteos         5        26  38880
bebidas         3        12  32880
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
resumen = ventas.groupby("categoria").agg(
    ventas=("total", "count"),
    unidades=("unidades", "sum"),
    monto=("total", "sum"),
)
print(resumen.sort_values("monto", ascending=False))
```

<!-- explicacion -->
Cada argumento de `agg` dice qué columna resumir, con qué cuenta y cómo se llama el resultado. Sin la agregación con nombre tendrías que hacer tres `groupby` y juntarlos.

<!-- pasos -->
1. Agrupa por categoría.
2. Pide tres resúmenes con nombre: cuántas ventas hubo, la suma de unidades y la suma del total.
3. Ordena la tabla que resulta por el monto, de mayor a menor.

<!-- ojo -->
Las columnas llevan los nombres y el orden que dice el enunciado.

<!-- pregunta -->
```quiz
question: "En una categoría hubo dos ventas: 4 cafés y 6 jugos. ¿Qué va en «ventas» y en «unidades»?"
options:
  - "2 y 10"
  - "10 y 2"
  - "2 y 2"
answer: 0
explain: Son dos filas, que suman 10 unidades.
```
