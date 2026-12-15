---
title: Hacia dónde va la cola
difficulty: media
minutes: 10
tags:
  - skew
  - mean
  - median
summary: Mide la asimetría de unos tiempos de entrega con skew.
hints:
  - skew() es positivo cuando hay una cola hacia la derecha y negativo cuando la cola va hacia la izquierda.
  - text: Con un if sobre el signo del skew decides qué mensaje mostrar.
    after: 2
tests:
  - files:
      tiempos.csv: |
        pedido,minutos
        1,12
        2,15
        3,14
        4,18
        5,13
        6,16
        7,45
        8,17
        9,14
        10,60
        11,15
        12,19
    out: |
      Promedio: 21.5
      Mediana: 15.5
      Asimetría: 2.18
      Cola hacia la derecha
  - files:
      tiempos.csv: |
        pedido,minutos
        1,6.5
        2,6.8
        3,6.2
        4,6.9
        5,3.0
        6,6.6
        7,6.4
        8,2.5
    hidden: true
    out: |
      Promedio: 5.6
      Mediana: 6.5
      Asimetría: -1.40
      Cola hacia la izquierda
check: tokens
---

`tiempos.csv` tiene los minutos que demoró cada pedido de un restorán en llegar a la mesa. Muestra el promedio y la mediana con un decimal, y la asimetría que mide `skew()` con dos decimales. Termina con `Cola hacia la derecha` si la asimetría es positiva, o `Cola hacia la izquierda` si no lo es.

```csv file=tiempos.csv
pedido,minutos
1,12
2,15
3,14
4,18
5,13
6,16
7,45
8,17
9,14
10,60
11,15
12,19
```

Con ese archivo:

```output
Promedio: 21.5
Mediana: 15.5
Asimetría: 2.18
Cola hacia la derecha
```

<!-- plantilla -->
```python
import pandas as pd

tiempos = pd.read_csv("tiempos.csv")

```

<!-- solucion -->
```python
import pandas as pd

tiempos = pd.read_csv("tiempos.csv")
m = tiempos["minutos"]
print(f"Promedio: {m.mean():.1f}")
print(f"Mediana: {m.median():.1f}")
asimetria = m.skew()
print(f"Asimetría: {asimetria:.2f}")
if asimetria > 0:
    print("Cola hacia la derecha")
else:
    print("Cola hacia la izquierda")
```

<!-- explicacion -->
Dos pedidos que demoraron 45 y 60 minutos tiran el promedio hacia arriba, mientras la mediana se queda con el pedido típico. `skew()` resume esa diferencia en un número: mientras más lejos de 0, más asimétrica es la distribución.
