---
title: Ventas con nombre
difficulty: facil
minutes: 8
tags:
  - merge
summary: Une las ventas con el catálogo y calcula el total de cada venta.
hints:
  - ventas.merge(productos, on="codigo") agrega a cada venta las columnas de su producto.
  - text: Después del merge ya tienes unidades y precio en la misma fila para calcular el total.
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-03-02,P01,12
        2026-03-02,P02,5
        2026-03-03,P03,2
        2026-03-03,P01,8
        2026-03-04,P05,3
        2026-03-04,P04,4
      productos.csv: |
        codigo,nombre,categoria,precio
        P01,pan,panadería,1200
        P02,leche,lácteos,990
        P03,queso,lácteos,4590
        P04,café,bebidas,3990
    out: |2
              fecha nombre  unidades  total
      0  2026-03-02    pan        12  14400
      1  2026-03-02  leche         5   4950
      2  2026-03-03  queso         2   9180
      3  2026-03-03    pan         8   9600
      4  2026-03-04   café         4  15960
      Total vendido: 54090
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-04-01,P04,1
        2026-04-01,P04,2
      productos.csv: |
        codigo,nombre,categoria,precio
        P01,pan,panadería,1200
        P02,leche,lácteos,990
        P03,queso,lácteos,4590
        P04,café,bebidas,3990
    hidden: true
    out: |2
              fecha nombre  unidades  total
      0  2026-04-01   café         1   3990
      1  2026-04-01   café         2   7980
      Total vendido: 11970
check: tokens
---

`ventas.csv` dice qué código de producto se vendió y cuántas unidades, y `productos.csv` es el catálogo con el nombre y el precio de cada código. Une las dos tablas, conservando solo las ventas de productos que están en el catálogo, y muestra la fecha, el nombre, las unidades y el total de cada venta. Después muestra el total vendido.

```csv file=ventas.csv
fecha,codigo,unidades
2026-03-02,P01,12
2026-03-02,P02,5
2026-03-03,P03,2
2026-03-03,P01,8
2026-03-04,P05,3
2026-03-04,P04,4
```

```csv file=productos.csv
codigo,nombre,categoria,precio
P01,pan,panadería,1200
P02,leche,lácteos,990
P03,queso,lácteos,4590
P04,café,bebidas,3990
```

Con esos archivos, la salida es:

```output
        fecha nombre  unidades  total
0  2026-03-02    pan        12  14400
1  2026-03-02  leche         5   4950
2  2026-03-03  queso         2   9180
3  2026-03-03    pan         8   9600
4  2026-03-04   café         4  15960
Total vendido: 54090
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")
completa = ventas.merge(productos, on="codigo")
completa["total"] = completa["unidades"] * completa["precio"]
print(completa[["fecha", "nombre", "unidades", "total"]])
print("Total vendido:", completa["total"].sum())
```

<!-- explicacion -->
El `merge` por defecto es `inner`, así que la venta de `P05` queda fuera. Las filas se renumeran: el resultado de un `merge` es una tabla nueva, con su propio índice.

<!-- pasos -->
1. Une las ventas con el catálogo, usando la columna que tienen en común.
2. Crea la columna del total: unidades por precio.
3. Muestra las cuatro columnas que se piden.
4. Suma la columna del total.

<!-- ojo -->
El código no se muestra: en su lugar va el nombre.

<!-- pregunta -->
```quiz
question: Se vende un código que no está en el catálogo. ¿Qué pasa con esa venta?
options:
  - Sale con precio 0
  - No aparece
  - Sale con el nombre vacío
answer: 1
explain: Se conservan solo las ventas de productos que están en el catálogo.
```
