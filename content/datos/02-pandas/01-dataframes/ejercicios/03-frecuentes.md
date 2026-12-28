---
title: El producto más vendido
difficulty: media
minutes: 10
tags:
  - value_counts
  - iloc
summary: Cuenta cuántas veces aparece cada producto y calcula el porcentaje del primero.
hints:
  - value_counts() entrega los conteos ordenados de mayor a menor. Guárdalo en una variable.
  - text: El primero de ese resultado es el más frecuente. Su etiqueta está en conteo.index[0] y su conteo en conteo.iloc[0].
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
      producto
      pan      3
      leche    2
      queso    2
      café     1
      Name: count, dtype: int64
      Más frecuente: pan (37.5 %)
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-05-10,Sur,té,3,1990
        2026-05-10,Sur,azúcar,1,1350
        2026-05-11,Sur,té,6,1990
        2026-05-11,Sur,té,2,1990
    hidden: true
    out: |
      producto
      té        3
      azúcar    1
      Name: count, dtype: int64
      Más frecuente: té (75.0 %)
check: tokens
---

Muestra cuántas filas de `ventas.csv` corresponden a cada producto, del más frecuente al menos frecuente. Después muestra el más frecuente y qué porcentaje de las filas representa, con un decimal.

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
producto
pan      3
leche    2
queso    2
café     1
Name: count, dtype: int64
Más frecuente: pan (37.5 %)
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
conteo = ventas["producto"].value_counts()
print(conteo)
porcentaje = conteo.iloc[0] / len(ventas) * 100
print(f"Más frecuente: {conteo.index[0]} ({porcentaje:.1f} %)")
```

<!-- explicacion -->
`value_counts` entrega una Series cuyo índice son los productos. Por eso el nombre del primero se saca del índice y su conteo con `iloc`. También podrías usar `value_counts(normalize=True)` y multiplicar por 100.

<!-- pasos -->
1. Cuenta cuántas veces aparece cada producto. Ese conteo ya sale del más frecuente al menos frecuente.
2. Muestra el conteo completo.
3. El primero del conteo es el más frecuente: su etiqueta es el nombre, y su valor, la cantidad.
4. Divide esa cantidad por el número de filas y multiplícala por 100.

<!-- ojo -->
Se cuentan las filas de cada producto, y no sus unidades.

<!-- pregunta -->
```quiz
question: Hay 10 ventas y 4 son de pan. ¿Qué porcentaje se muestra?
options:
  - "4.0 %"
  - "40.0 %"
  - "25.0 %"
answer: 1
explain: "4 de 10 son el 40 %."
```
