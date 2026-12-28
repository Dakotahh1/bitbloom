---
title: Un dato lo cambia todo
difficulty: media
minutes: 12
tags:
  - corr
  - spearman
  - atípicos
summary: Compara Pearson y Spearman cuando hay un valor atípico, y mide el efecto de sacarlo.
hints:
  - Series.corr(otra, method="spearman") calcula la correlación de Spearman.
  - text: idxmax entrega la etiqueta de la fila con más publicidad. drop(etiqueta) entrega la tabla sin esa fila.
    after: 2
tests:
  - files:
      publicidad.csv: |
        semana,publicidad,ventas
        1,10,120
        2,12,138
        3,15,145
        4,11,131
        5,18,168
        6,14,150
        7,16,158
        8,60,180
        9,13,142
        10,17,163
    out: |
      Pearson: 0.72
      Spearman: 0.99
      Pearson sin la semana 8: 0.98
  - files:
      publicidad.csv: |
        semana,publicidad,ventas
        1,1,10
        2,2,20
        3,3,30
        4,50,35
    hidden: true
    out: |
      Pearson: 0.70
      Spearman: 1.00
      Pearson sin la semana 8: 1.00
check: tokens
---

`publicidad.csv` tiene el gasto semanal en publicidad de una tienda, en miles de pesos, y sus ventas. Una semana se gastó mucho más que en las demás. Muestra la correlación de Pearson y la de Spearman entre publicidad y ventas, con dos decimales. Después quita la fila de la semana con más publicidad y muestra la correlación de Pearson sin ella.

```csv file=publicidad.csv
semana,publicidad,ventas
1,10,120
2,12,138
3,15,145
4,11,131
5,18,168
6,14,150
7,16,158
8,60,180
9,13,142
10,17,163
```

Con ese archivo:

```output
Pearson: 0.72
Spearman: 0.99
Pearson sin la semana 8: 0.98
```

<!-- plantilla -->
```python
import pandas as pd

datos = pd.read_csv("publicidad.csv")

```

<!-- solucion -->
```python
import pandas as pd

datos = pd.read_csv("publicidad.csv")
x = datos["publicidad"]
y = datos["ventas"]
print(f"Pearson: {x.corr(y):.2f}")
print(f"Spearman: {x.corr(y, method='spearman'):.2f}")

sin_extremo = datos.drop(x.idxmax())
print(f"Pearson sin la semana 8: {sin_extremo['publicidad'].corr(sin_extremo['ventas']):.2f}")
```

<!-- explicacion -->
La semana 8 está muy a la derecha de las demás y no sigue la misma recta, y Pearson, que mide qué tan cerca están los puntos de una recta, baja mucho por ella. Spearman solo mira el orden: la semana 8 tiene la mayor publicidad y también las mayores ventas, así que casi no le afecta.

<!-- pasos -->
1. Calcula las dos correlaciones entre publicidad y ventas, y muéstralas.
2. Busca en qué fila está la mayor publicidad.
3. Quita esa fila y guarda la tabla que queda.
4. Calcula de nuevo la de Pearson, con esa tabla.

<!-- ojo -->
Se quita la semana con más publicidad, y no la de más ventas.

<!-- pregunta -->
```quiz
question: Sin esa semana, Pearson pasa de 0.72 a 0.98. ¿Qué significa?
options:
  - Que esa semana estaba mal anotada
  - Que las otras semanas casi forman una recta
  - Que la publicidad no sirve
answer: 1
explain: Un solo punto lejano bajaba la correlación de todos.
```
