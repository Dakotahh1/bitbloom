---
title: Ventas sin catálogo
difficulty: media
minutes: 10
tags:
  - merge
  - how
  - isna
summary: Usa un merge con how="left" para encontrar los códigos vendidos que no están en el catálogo.
hints:
  - Con how="left" se conservan todas las ventas, y las que no tienen producto quedan con NaN en nombre.
  - text: Filtra esas filas con isna(), saca sus códigos sin repetir con unique() y ordénalos con sorted().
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
    out: |
      Ventas sin producto: 1
      Códigos: ['P05']
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-04-01,P09,1
        2026-04-01,P01,2
        2026-04-02,P07,4
        2026-04-02,P09,3
      productos.csv: |
        codigo,nombre,categoria,precio
        P01,pan,panadería,1200
        P02,leche,lácteos,990
        P03,queso,lácteos,4590
        P04,café,bebidas,3990
    hidden: true
    out: |
      Ventas sin producto: 3
      Códigos: ['P07', 'P09']
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-04-03,P02,1
      productos.csv: |
        codigo,nombre,categoria,precio
        P01,pan,panadería,1200
        P02,leche,lácteos,990
        P03,queso,lácteos,4590
        P04,café,bebidas,3990
    hidden: true
    out: |
      Todas las ventas tienen producto
---

Algunas ventas de `ventas.csv` tienen códigos que no están en `productos.csv`. Muestra cuántas ventas son y la lista ordenada de esos códigos, sin repetir. Si todas las ventas tienen producto, muestra `Todas las ventas tienen producto`.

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
Ventas sin producto: 1
Códigos: ['P05']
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
completa = ventas.merge(productos, on="codigo", how="left")
sin_producto = completa[completa["nombre"].isna()]

if len(sin_producto) == 0:
    print("Todas las ventas tienen producto")
else:
    print("Ventas sin producto:", len(sin_producto))
    print("Códigos:", sorted(sin_producto["codigo"].unique()))
```

<!-- explicacion -->
Con `how="left"` ninguna venta se pierde, y la columna `nombre` vacía marca las que no encontraron pareja. Es el control que conviene hacer antes de confiar en un `inner`, que las habría descartado sin avisar.

<!-- pasos -->
1. Une las ventas con el catálogo, pero sin perder ninguna venta.
2. Las que no tienen pareja quedan con el nombre vacío. Quédate con esas.
3. Si no hay ninguna, muestra que todas tienen producto.
4. Si hay, muestra cuántas son y sus códigos, sin repetir y ordenados.

<!-- ojo -->
Los códigos van ordenados, y no como se fueron vendiendo.

<!-- pregunta -->
```quiz
question: Hay dos ventas de P05 y una de P09, y ninguno está en el catálogo. ¿Cuántas ventas sin producto se muestran?
options:
  - "2"
  - "3"
  - "1"
answer: 1
explain: Son tres ventas, de dos códigos distintos.
```
