---
title: Sueldos por área
difficulty: media
minutes: 10
tags:
  - geom_boxplot
  - groupby
summary: Compara los sueldos de tres áreas con diagramas de caja.
hints:
  - groupby("area")["sueldo"].median() entrega la mediana de cada área.
  - text: Con x="area" e y="sueldo" en aes, geom_boxplot() dibuja una caja por área.
    after: 2
tests:
  - files:
      sueldos.csv: |
        area,sueldo
        Ventas,650
        TI,1100
        Bodega,520
        Ventas,720
        TI,1350
        Bodega,560
        Ventas,800
        TI,980
        Bodega,610
        Ventas,1200
        TI,1500
        Bodega,540
        Ventas,690
        TI,1250
        Bodega,580
    figures: 1
    out: |
      area
      TI        1250.0
      Ventas     720.0
      Bodega     560.0
      Name: sueldo, dtype: float64
  - files:
      sueldos.csv: |
        area,sueldo
        Caja,500
        Caja,520
        Aseo,450
        Aseo,470
    hidden: true
    figures: 1
    out: |
      area
      Caja    510.0
      Aseo    460.0
      Name: sueldo, dtype: float64
check: tokens
---

`sueldos.csv` tiene el sueldo, en miles de pesos, de las personas de tres áreas de una empresa. Muestra la mediana del sueldo de cada área, de la más alta a la más baja. Después dibuja con plotnine un diagrama de caja por área, con el título `Sueldos por área` y `Área` y `Miles de pesos` como nombres de los ejes.

```csv file=sueldos.csv
area,sueldo
Ventas,650
TI,1100
Bodega,520
Ventas,720
TI,1350
Bodega,560
Ventas,800
TI,980
Bodega,610
Ventas,1200
TI,1500
Bodega,540
Ventas,690
TI,1250
Bodega,580
```

Con ese archivo:

```output
area
TI        1250.0
Ventas     720.0
Bodega     560.0
Name: sueldo, dtype: float64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, labs

sueldos = pd.read_csv("sueldos.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, labs

sueldos = pd.read_csv("sueldos.csv")
print(sueldos.groupby("area")["sueldo"].median().sort_values(ascending=False))

p = (
    ggplot(sueldos, aes(x="area", y="sueldo"))
    + geom_boxplot()
    + labs(title="Sueldos por área", x="Área", y="Miles de pesos")
)
p.show()
```

<!-- explicacion -->
En Ventas, un sueldo de 1200 queda como un punto suelto sobre la caja: es atípico para esa área. La mediana casi no se mueve por él, y por eso es la medida que conviene mostrar con números.

<!-- pasos -->
1. Agrupa por área y saca la mediana del sueldo.
2. Ordena de la más alta a la más baja, y muéstrala.
3. Para las cajas usa la tabla original, con el área en el eje x y el sueldo en el eje y.
4. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
Se pide la mediana, y no el promedio.

<!-- pregunta -->
```quiz
question: Los sueldos de un área son 500, 600 y 1900. ¿Cuál es la mediana?
options:
  - "1000.0"
  - "600.0"
  - "1900.0"
answer: 1
explain: Es el del medio. El promedio, 1000, lo sube una sola persona.
```
