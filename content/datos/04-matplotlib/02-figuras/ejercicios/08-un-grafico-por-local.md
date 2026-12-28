---
title: Un gráfico por local
difficulty: dificil
minutes: 15
tags:
  - subplots
  - ciclos
  - filtrar
summary: Dibuja una figura distinta para cada local, sin saber de antemano cuántos hay.
hints:
  - sorted(ventas["local"].unique()) entrega los locales en orden alfabético. Recórrelos con un ciclo.
  - text: Dentro del ciclo, filtra las filas del local, crea una figura con plt.subplots() y termina cada vuelta con plt.show().
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,local,total
        2026-03-02,Centro,45200
        2026-03-02,Norte,23100
        2026-03-02,Sur,18900
        2026-03-03,Centro,39800
        2026-03-03,Norte,27600
        2026-03-03,Sur,21400
        2026-03-04,Centro,51300
        2026-03-04,Norte,25200
        2026-03-04,Sur,16700
    figures: 3
    out: |
      Centro 136300
      Norte 75900
      Sur 57000
  - files:
      ventas.csv: |
        fecha,local,total
        2026-04-01,Plaza,1000
        2026-04-02,Plaza,1500
        2026-04-01,Mall,800
        2026-04-02,Mall,700
    hidden: true
    figures: 2
    out: |
      Mall 1500
      Plaza 2500
check: tokens
---

`ventas.csv` tiene el total vendido por día en cada local de una cadena, y la cantidad de locales puede cambiar de un archivo a otro. Para cada local, en orden alfabético, muestra su nombre y su total del período, y dibuja una figura aparte con una línea con puntos de sus ventas por fecha y el nombre del local como título.

```csv file=ventas.csv
fecha,local,total
2026-03-02,Centro,45200
2026-03-02,Norte,23100
2026-03-02,Sur,18900
2026-03-03,Centro,39800
2026-03-03,Norte,27600
2026-03-03,Sur,21400
2026-03-04,Centro,51300
2026-03-04,Norte,25200
2026-03-04,Sur,16700
```

Con ese archivo:

```output
Centro 136300
Norte 75900
Sur 57000
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
for local in sorted(ventas["local"].unique()):
    datos = ventas[ventas["local"] == local]
    print(local, datos["total"].sum())

    fig, ax = plt.subplots()
    ax.plot(datos["fecha"], datos["total"], marker="o")
    ax.set_title(local)
    plt.show()
```

<!-- explicacion -->
Cada `plt.show()` muestra la figura abierta y la cierra, así que en la vuelta siguiente `plt.subplots()` empieza una figura nueva. Si el `plt.show()` quedara fuera del ciclo, todas las figuras se mostrarían juntas al final, después de los textos.

<!-- pasos -->
1. Saca los nombres de los locales, sin repetir y en orden alfabético.
2. Por cada uno, quédate con sus filas.
3. Muestra su nombre y la suma de sus totales.
4. Crea una figura nueva, dibuja su línea con puntos, ponle el nombre como título y muéstrala.

<!-- ojo -->
No escribas los nombres de los locales en el código, porque cambian de un archivo a otro.

<!-- pregunta -->
```quiz
question: Un archivo trae 5 locales, con 3 días cada uno. ¿Cuántas figuras salen?
options:
  - "1"
  - "3"
  - "5"
answer: 2
explain: Una por local, con tres puntos cada una.
```
