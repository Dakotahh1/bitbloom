---
title: Ventas del semestre
difficulty: facil
minutes: 8
tags:
  - geom_line
  - geom_point
summary: Grafica las ventas de cada mes con una línea y sus puntos.
hints:
  - 'Las capas se suman: ggplot(ventas, aes(x="mes", y="monto")) + geom_line() + geom_point().'
  - text: labs(title=..., x=..., y=...) pone el título y los nombres de los ejes.
    after: 2
tests:
  - files:
      ventas.csv: |
        mes,monto
        1,12.4
        2,11.8
        3,13.9
        4,14.6
        5,15.2
        6,16.8
    figures: 1
    out: |
      Total: 84.7
      Mejor mes: 6
  - files:
      ventas.csv: |
        mes,monto
        7,9.5
        8,10.5
    hidden: true
    figures: 1
    out: |
      Total: 20.0
      Mejor mes: 8
check: tokens
---

`ventas.csv` tiene las ventas de cada mes del semestre, en millones de pesos. Muestra el total con un decimal y el mes con más ventas. Después grafica las ventas con plotnine, con una línea y un punto en cada mes, el título `Ventas del semestre` y `Mes` y `Millones de pesos` como nombres de los ejes.

```csv file=ventas.csv
mes,monto
1,12.4
2,11.8
3,13.9
4,14.6
5,15.2
6,16.8
```

Con ese archivo:

```output
Total: 84.7
Mejor mes: 6
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_line, geom_point, labs

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_line, geom_point, labs

ventas = pd.read_csv("ventas.csv")
print(f"Total: {ventas['monto'].sum():.1f}")
print("Mejor mes:", ventas.loc[ventas["monto"].idxmax(), "mes"])

p = (
    ggplot(ventas, aes(x="mes", y="monto"))
    + geom_line()
    + geom_point()
    + labs(title="Ventas del semestre", x="Mes", y="Millones de pesos")
)
p.show()
```

<!-- explicacion -->
La línea muestra la tendencia y los puntos marcan dónde hay datos de verdad. Como las dos capas comparten el mismo `aes`, basta declararlo una vez en `ggplot`.
