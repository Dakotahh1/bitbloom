---
title: Resumen de ventas
difficulty: facil
minutes: 6
tags:
  - read_csv
  - nunique
summary: Lee un CSV y cuenta filas, productos distintos y unidades.
hints:
  - len(ventas) entrega la cantidad de filas.
  - text: Para los productos distintos usa nunique() sobre la columna producto, y para las unidades, sum().
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-03-02,Centro,pan,12,1200
        2026-03-02,Centro,leche,5,990
        2026-03-02,Norte,pan,8,1200
        2026-03-03,Norte,queso,2,4590
        2026-03-03,Centro,queso,3,4590
        2026-03-04,Norte,leche,7,990
        2026-03-04,Centro,pan,15,1200
        2026-03-04,Norte,café,4,3990
    out: |
      Filas: 8
      Productos distintos: 4
      Unidades: 56
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-05-10,Sur,té,3,1990
        2026-05-10,Sur,té,1,1990
        2026-05-11,Sur,té,6,1990
    out: |
      Filas: 3
      Productos distintos: 1
      Unidades: 10
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
    hidden: true
    out: |
      Filas: 0
      Productos distintos: 0
      Unidades: 0
---

El archivo `ventas.csv` tiene una fila por cada venta de una cadena de almacenes. Muestra cuántas filas tiene, cuántos productos distintos aparecen y cuántas unidades se vendieron en total.

```csv file=ventas.csv
fecha,local,producto,unidades,precio
2026-03-02,Centro,pan,12,1200
2026-03-02,Centro,leche,5,990
2026-03-02,Norte,pan,8,1200
2026-03-03,Norte,queso,2,4590
2026-03-03,Centro,queso,3,4590
2026-03-04,Norte,leche,7,990
2026-03-04,Centro,pan,15,1200
2026-03-04,Norte,café,4,3990
```

Con ese archivo, la salida es:

```output
Filas: 8
Productos distintos: 4
Unidades: 56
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
print("Filas:", len(ventas))
print("Productos distintos:", ventas["producto"].nunique())
print("Unidades:", ventas["unidades"].sum())
```

<!-- explicacion -->
Cada pregunta es una línea: `len` cuenta las filas, `nunique` los valores distintos y `sum` suma la columna. El caso oculto es un archivo con encabezado y sin ventas: los tres conteos dan 0 sin que tengas que revisar nada aparte.

<!-- pasos -->
1. Cada fila es una venta: cuenta las filas de la tabla.
2. Cuenta cuántos valores distintos tiene la columna del producto.
3. Suma la columna de las unidades.

<!-- ojo -->
En «Unidades» va una suma, y no cuántas ventas hubo.

<!-- pregunta -->
```quiz
question: Hay 3 ventas de pan y 2 de leche. ¿Cuántos productos distintos son?
options:
  - "5"
  - "2"
  - "3"
answer: 1
explain: Pan y leche. Que se repitan no cambia la cuenta.
```
