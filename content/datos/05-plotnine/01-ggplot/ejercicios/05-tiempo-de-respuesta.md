---
title: Tiempo de respuesta
difficulty: media
minutes: 10
tags:
  - geom_histogram
  - mean
  - median
summary: Resume los tiempos de respuesta de un soporte y dibuja su histograma.
hints:
  - geom_histogram(bins=6, fill="steelblue", color="white") dibuja 6 intervalos con un borde blanco entre barras.
  - text: 'Compara el promedio con la mediana: si el promedio es mayor, hay algunos tiempos largos que lo tiran hacia arriba.'
    after: 2
tests:
  - files:
      respuestas.csv: |
        ticket,segundos
        1,34
        2,51
        3,28
        4,75
        5,42
        6,39
        7,66
        8,31
        9,48
        10,92
        11,37
        12,55
        13,44
        14,29
        15,61
        16,47
        17,36
        18,83
        19,40
        20,52
    figures: 1
    out: |
      Promedio: 49.5
      Mediana: 45.5
      Más de 60 segundos: 5
  - files:
      respuestas.csv: |
        ticket,segundos
        1,10
        2,70
        3,30
    hidden: true
    figures: 1
    out: |
      Promedio: 36.7
      Mediana: 30.0
      Más de 60 segundos: 1
check: tokens
---

`respuestas.csv` tiene los segundos que demoró un equipo de soporte en responder cada ticket. Muestra el promedio y la mediana, con un decimal, y cuántos tickets demoraron más de 60 segundos. Después dibuja con plotnine un histograma de 6 intervalos, con barras de color `steelblue` y borde blanco, el título `Tiempo de respuesta` y `Segundos` y `Tickets` como nombres de los ejes.

```csv file=respuestas.csv
ticket,segundos
1,34
2,51
3,28
4,75
5,42
6,39
7,66
8,31
9,48
10,92
11,37
12,55
13,44
14,29
15,61
16,47
17,36
18,83
19,40
20,52
```

Con ese archivo:

```output
Promedio: 49.5
Mediana: 45.5
Más de 60 segundos: 5
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, labs

respuestas = pd.read_csv("respuestas.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, labs

respuestas = pd.read_csv("respuestas.csv")
s = respuestas["segundos"]
print(f"Promedio: {s.mean():.1f}")
print(f"Mediana: {s.median():.1f}")
print("Más de 60 segundos:", (s > 60).sum())

p = (
    ggplot(respuestas, aes(x="segundos"))
    + geom_histogram(bins=6, fill="steelblue", color="white")
    + labs(title="Tiempo de respuesta", x="Segundos", y="Tickets")
)
p.show()
```

<!-- explicacion -->
En `geom_histogram`, `fill` pinta el interior de las barras y `color` su borde. El histograma muestra lo mismo que la diferencia entre promedio y mediana: la mayoría responde rápido y unos pocos tickets largos forman una cola hacia la derecha.

<!-- pasos -->
1. Toma la columna de los segundos y saca el promedio y la mediana, con un decimal.
2. Compara con 60 y cuenta cuántos lo pasan.
3. Para el histograma basta con una columna, en el eje x.
4. Fija en la geometría la cantidad de intervalos, el relleno y el borde.
5. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
El relleno y el borde son dos propiedades distintas.

<!-- pregunta -->
```quiz
question: Un ticket demoró 60 segundos justos. ¿Entra en la cuenta de «más de 60»?
options:
  - Sí
  - "No"
answer: 1
explain: "«Más de 60» parte después del 60."
```
