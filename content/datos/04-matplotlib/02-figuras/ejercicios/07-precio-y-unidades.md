---
title: Precio y unidades
difficulty: media
minutes: 10
tags:
  - plot de pandas
  - scatter
  - nlargest
summary: Grafica las unidades vendidas según el precio y muestra los productos más vendidos.
hints:
  - El plot de un DataFrame acepta kind="scatter" con x e y como nombres de columna.
  - text: nlargest(3, "unidades") entrega las tres filas con más unidades.
    after: 2
tests:
  - files:
      productos.csv: |
        producto,precio,unidades
        Pan,1200,85
        Leche,990,60
        Queso,4590,18
        Café,3990,25
        Té,1990,30
        Jugo,1490,52
        Galletas,890,74
        Yogur,450,95
    figures: 1
    out: |2
         producto  precio  unidades
      7     Yogur     450        95
      0       Pan    1200        85
      6  Galletas     890        74
  - files:
      productos.csv: |
        producto,precio,unidades
        A,100,5
        B,200,3
        C,300,1
        D,50,9
    hidden: true
    figures: 1
    out: |2
        producto  precio  unidades
      3        D      50         9
      0        A     100         5
      1        B     200         3
check: tokens
---

`productos.csv` tiene el precio de cada producto de un almacén y las unidades que vendió en una semana. Muestra los tres productos más vendidos, con su precio y sus unidades.

Después dibuja con el `plot` de pandas un gráfico de dispersión de las unidades según el precio, con el título `Precio y unidades`.

```csv file=productos.csv
producto,precio,unidades
Pan,1200,85
Leche,990,60
Queso,4590,18
Café,3990,25
Té,1990,30
Jugo,1490,52
Galletas,890,74
Yogur,450,95
```

Con ese archivo:

```output
   producto  precio  unidades
7     Yogur     450        95
0       Pan    1200        85
6  Galletas     890        74
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

productos = pd.read_csv("productos.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

productos = pd.read_csv("productos.csv")
print(productos.nlargest(3, "unidades"))

productos.plot(kind="scatter", x="precio", y="unidades", title="Precio y unidades")
plt.show()
```

<!-- explicacion -->
Con `kind="scatter"`, pandas toma las columnas por su nombre y pone los nombres en los ejes. El gráfico muestra la tendencia general: los productos baratos se venden más.

<!-- pasos -->
1. Quédate con las tres filas que tienen más unidades, ya ordenadas, y muéstralas.
2. Pide a la tabla completa un gráfico de dispersión, y di qué columna va en cada eje.
3. Ponle el título y muéstralo.

<!-- ojo -->
El gráfico lleva todos los productos, y no solo los tres de la lista.

<!-- pregunta -->
```quiz
question: Se pide un gráfico «de las unidades según el precio». ¿Qué va en el eje y?
options:
  - El precio
  - Las unidades
  - El nombre del producto
answer: 1
explain: Lo que viene después de «según» va en el eje x.
```
