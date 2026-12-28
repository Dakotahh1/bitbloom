---
title: Calor y helados
difficulty: media
minutes: 12
tags:
  - geom_point
  - geom_smooth
  - filtrar
summary: Grafica las ventas de helados según la temperatura con su recta de tendencia.
hints:
  - Separa los días con una máscara sobre la temperatura y promedia las ventas de cada grupo.
  - text: geom_smooth(method="lm") agrega la recta que mejor se ajusta a los puntos.
    after: 2
tests:
  - files:
      helados.csv: |
        dia,temperatura,ventas
        1,22,180
        2,25,240
        3,28,310
        4,31,390
        5,24,210
        6,27,300
        7,33,420
        8,29,330
        9,21,150
        10,26,260
        11,30,370
        12,23,200
        13,32,400
        14,20,140
    figures: 1
    out: |
      Día más caluroso: 7 (420 helados)
      Con 28 °C o más: 370.0
      Más frescos: 210.0
  - files:
      helados.csv: |
        dia,temperatura,ventas
        1,30,300
        2,20,100
        3,25,200
    hidden: true
    figures: 1
    out: |
      Día más caluroso: 1 (300 helados)
      Con 28 °C o más: 300.0
      Más frescos: 150.0
check: tokens
---

`helados.csv` tiene la temperatura máxima y los helados vendidos en cada día de dos semanas. Muestra el día más caluroso con sus ventas, y el promedio de ventas de los días con 28 °C o más y de los días más frescos, ambos con un decimal.

Después dibuja con plotnine un gráfico de puntos de las ventas según la temperatura, con su recta de tendencia, el título `Calor y helados` y `Temperatura (°C)` y `Helados vendidos` como nombres de los ejes.

```csv file=helados.csv
dia,temperatura,ventas
1,22,180
2,25,240
3,28,310
4,31,390
5,24,210
6,27,300
7,33,420
8,29,330
9,21,150
10,26,260
11,30,370
12,23,200
13,32,400
14,20,140
```

Con ese archivo:

```output
Día más caluroso: 7 (420 helados)
Con 28 °C o más: 370.0
Más frescos: 210.0
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, geom_smooth, labs

helados = pd.read_csv("helados.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, geom_smooth, labs

helados = pd.read_csv("helados.csv")
calor = helados.loc[helados["temperatura"].idxmax()]
print(f"Día más caluroso: {calor['dia']} ({calor['ventas']} helados)")
calurosos = helados[helados["temperatura"] >= 28]["ventas"]
frescos = helados[helados["temperatura"] < 28]["ventas"]
print(f"Con 28 °C o más: {calurosos.mean():.1f}")
print(f"Más frescos: {frescos.mean():.1f}")

p = (
    ggplot(helados, aes(x="temperatura", y="ventas"))
    + geom_point()
    + geom_smooth(method="lm")
    + labs(title="Calor y helados", x="Temperatura (°C)", y="Helados vendidos")
)
p.show()
```

<!-- explicacion -->
La recta de `geom_smooth(method="lm")` resume la relación en una línea: cada grado más se asocia a unos 23 helados más. La franja que la rodea es la incertidumbre de esa recta; es más angosta donde hay más días.

<!-- pasos -->
1. Busca la fila con la temperatura más alta, y muestra su día y sus ventas.
2. Separa las ventas de los días con 28 °C o más y las de los demás.
3. Muestra el promedio de cada grupo, con un decimal.
4. Dibuja los puntos, con la temperatura en el eje x y las ventas en el eje y.
5. Súmale la recta de tendencia, el título y los nombres de los ejes.

<!-- ojo -->
Se pide una recta: si no dices el método, sale una curva.

<!-- pregunta -->
```quiz
question: Un día hubo 28 °C justos. ¿En qué grupo van sus ventas?
options:
  - En el de 28 °C o más
  - En el de los más frescos
  - En ninguno
answer: 0
explain: "«O más» incluye el 28."
```
