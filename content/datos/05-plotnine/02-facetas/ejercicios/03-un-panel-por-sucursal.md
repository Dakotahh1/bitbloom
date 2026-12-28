---
title: Un panel por sucursal
difficulty: facil
minutes: 8
tags:
  - facet_wrap
  - geom_line
summary: Grafica las ventas diarias de cada sucursal en su propio panel.
hints:
  - El mismo gráfico de línea, más facet_wrap("sucursal"), arma un panel por sucursal.
  - text: Para los totales, agrupa por sucursal y suma el monto.
    after: 2
tests:
  - files:
      ventas.csv: |
        dia,sucursal,monto
        1,Centro,420
        1,Norte,310
        1,Sur,260
        2,Centro,390
        2,Norte,330
        2,Sur,280
        3,Centro,450
        3,Norte,300
        3,Sur,310
        4,Centro,480
        4,Norte,350
        4,Sur,290
        5,Centro,510
        5,Norte,340
        5,Sur,330
    figures: 1
    out: |
      sucursal
      Centro    2250
      Norte     1630
      Sur       1470
      Name: monto, dtype: int64
  - files:
      ventas.csv: |
        dia,sucursal,monto
        1,Este,100
        2,Este,120
        1,Oeste,90
        2,Oeste,80
    hidden: true
    figures: 1
    out: |
      sucursal
      Este     220
      Oeste    170
      Name: monto, dtype: int64
check: tokens
---

`ventas.csv` tiene las ventas de cinco días de tres sucursales, en miles de pesos. Muestra el total de cada sucursal. Después dibuja con plotnine las ventas por día con una línea y puntos, con un panel por sucursal, el título `Ventas por sucursal` y `Día` y `Miles de pesos` como nombres de los ejes.

```csv file=ventas.csv
dia,sucursal,monto
1,Centro,420
1,Norte,310
1,Sur,260
2,Centro,390
2,Norte,330
2,Sur,280
3,Centro,450
3,Norte,300
3,Sur,310
4,Centro,480
4,Norte,350
4,Sur,290
5,Centro,510
5,Norte,340
5,Sur,330
```

Con ese archivo:

```output
sucursal
Centro    2250
Norte     1630
Sur       1470
Name: monto, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_line, geom_point, facet_wrap, labs

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_line, geom_point, facet_wrap, labs

ventas = pd.read_csv("ventas.csv")
print(ventas.groupby("sucursal")["monto"].sum())

p = (
    ggplot(ventas, aes(x="dia", y="monto"))
    + geom_line()
    + geom_point()
    + facet_wrap("sucursal")
    + labs(title="Ventas por sucursal", x="Día", y="Miles de pesos")
)
p.show()
```

<!-- explicacion -->
Sin paneles, las tres sucursales quedarían mezcladas en una sola línea que salta de una a otra. Con `facet_wrap`, cada panel tiene solo las filas de su sucursal, y como comparten la escala del eje y se ve de un vistazo que Centro vende más.

<!-- pasos -->
1. Agrupa por sucursal y suma los montos.
2. Indica los datos, con el día en el eje x y el monto en el eje y.
3. Suma la línea, los puntos y la separación en paneles.
4. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
Los totales quedan en miles de pesos, igual que en el archivo.

<!-- pregunta -->
```quiz
question: ¿Cuántos puntos hay en el panel de cada sucursal?
options:
  - "3"
  - "5"
  - "15"
answer: 1
explain: Uno por día.
```
