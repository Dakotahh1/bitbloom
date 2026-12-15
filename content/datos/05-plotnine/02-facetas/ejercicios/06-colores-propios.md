---
title: Colores propios
difficulty: media
minutes: 10
tags:
  - scale_fill_manual
  - theme_minimal
  - labs
summary: Grafica las ventas por canal con una paleta propia, subtítulo y fuente.
hints:
  - Con fill="canal" en aes, scale_fill_manual(values=[...]) asigna un color de la lista a cada canal, en orden alfabético.
  - text: geom_col(show_legend=False) quita la leyenda, que sobra porque cada barra ya tiene su nombre en el eje.
    after: 2
tests:
  - files:
      canales.csv: |
        canal,ventas
        web,48
        tienda,35
        teléfono,17
    figures: 1
    out: |2
            canal  ventas  porcentaje
      0       web      48        48.0
      1    tienda      35        35.0
      2  teléfono      17        17.0
  - files:
      canales.csv: |
        canal,ventas
        app,70
        web,30
        tienda,0
    hidden: true
    figures: 1
    out: |2
          canal  ventas  porcentaje
      0     app      70        70.0
      1     web      30        30.0
      2  tienda       0         0.0
check: tokens
---

`canales.csv` tiene las ventas de un mes por canal, en millones de pesos. Muestra el porcentaje del total que vendió cada canal, con un decimal.

Después dibuja con plotnine una barra por canal, pintada con `fill` según el canal, con los colores `#2a9d8f`, `#e9c46a` y `#e76f51`, sin leyenda y con el tema `theme_minimal`. Usa el título `Ventas por canal`, el subtítulo `Millones de pesos` y la fuente `Datos de ejemplo`.

```csv file=canales.csv
canal,ventas
web,48
tienda,35
teléfono,17
```

Con ese archivo:

```output
      canal  ventas  porcentaje
0       web      48        48.0
1    tienda      35        35.0
2  teléfono      17        17.0
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, scale_fill_manual, theme_minimal, labs

canales = pd.read_csv("canales.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, scale_fill_manual, theme_minimal, labs

canales = pd.read_csv("canales.csv")
canales["porcentaje"] = (canales["ventas"] / canales["ventas"].sum() * 100).round(1)
print(canales)

p = (
    ggplot(canales, aes(x="canal", y="ventas", fill="canal"))
    + geom_col(show_legend=False)
    + scale_fill_manual(values=["#2a9d8f", "#e9c46a", "#e76f51"])
    + theme_minimal()
    + labs(title="Ventas por canal", subtitle="Millones de pesos", caption="Datos de ejemplo")
)
p.show()
```

<!-- explicacion -->
`scale_fill_manual` reemplaza la paleta automática, y los colores se asignan a los canales en orden alfabético. El subtítulo dice la unidad y la fuente cuenta de dónde salen los datos, dos cosas que el título no alcanza a decir.
