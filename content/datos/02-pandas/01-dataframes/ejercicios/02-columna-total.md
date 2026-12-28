---
title: La columna total
difficulty: facil
minutes: 8
tags:
  - columnas
  - sum
summary: Crea una columna con el total de cada venta y súmala.
hints:
  - Una columna nueva se crea asignando, por ejemplo ventas["total"] = ...
  - text: Para mostrar solo dos columnas, pide una lista de nombres con corchetes dobles.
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
    out: |2
        producto  total
      0      pan  14400
      1    leche   4950
      2      pan   9600
      3    queso   9180
      4    queso  13770
      5    leche   6930
      6      pan  18000
      7     café  15960
      Venta total: 92790
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-05-10,Sur,té,3,1990
        2026-05-11,Sur,azúcar,2,1350
    hidden: true
    out: |2
        producto  total
      0       té   5970
      1   azúcar   2700
      Venta total: 8670
check: tokens
---

Agrega a la tabla de `ventas.csv` una columna `total`, con las unidades por el precio de cada fila. Muestra las columnas `producto` y `total`, y después la venta total.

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
  producto  total
0      pan  14400
1    leche   4950
2      pan   9600
3    queso   9180
4    queso  13770
5    leche   6930
6      pan  18000
7     café  15960
Venta total: 92790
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
print(ventas[["producto", "total"]])
print("Venta total:", ventas["total"].sum())
```

<!-- explicacion -->
La multiplicación de dos columnas se hace fila por fila, como con los arreglos de NumPy. La comprobación compara las palabras y los números de la salida, así que no importa si tu tabla queda alineada con otros espacios.

<!-- pasos -->
1. Multiplica la columna de unidades por la del precio, completas.
2. Guarda el resultado en la tabla como una columna nueva, con el nombre que se pide.
3. Muestra solo dos columnas, con una lista de nombres.
4. Suma la columna nueva para tener la venta total.

<!-- ojo -->
Se muestran solo el producto y el total, aunque la tabla tenga más columnas.

<!-- pregunta -->
```quiz
question: Si el pan de la primera fila costara $1000, ¿cuánto sería su total?
options:
  - "1012"
  - "12000"
  - "14400"
answer: 1
explain: Son 12 unidades por $1000.
```
