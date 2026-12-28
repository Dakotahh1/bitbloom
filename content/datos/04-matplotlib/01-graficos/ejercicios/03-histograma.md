---
title: El histograma del certamen
difficulty: media
minutes: 10
tags:
  - hist
  - describe
summary: Dibuja el histograma de las notas y resume cuántas aprobaron.
hints:
  - plt.hist(notas["nota"], bins=5) dibuja el histograma.
  - text: Para el porcentaje de aprobación, la máscara notas["nota"] >= 4.0 tiene mean().
    after: 2
tests:
  - files:
      notas.csv: |
        nota
        5.5
        6.1
        4.8
        3.9
        6.6
        5.0
        4.4
        5.8
        6.9
        2.8
        5.2
        4.9
    figures: 1
    out: |
      Promedio: 5.2
      Aprobación: 83 %
  - files:
      notas.csv: |
        nota
        3.0
        3.5
        4.0
        6.5
    hidden: true
    figures: 1
    out: |
      Promedio: 4.2
      Aprobación: 50 %
---

`notas.csv` tiene las notas de un certamen. Dibuja su histograma con 5 tramos, con título y nombres en los ejes, y muéstralo. Después muestra el promedio con un decimal y el porcentaje de notas mayores o iguales a 4.0, sin decimales.

```csv file=notas.csv
nota
5.5
6.1
4.8
3.9
6.6
5.0
4.4
5.8
6.9
2.8
5.2
4.9
```

Con ese archivo, el texto que muestra el programa es:

```output
Promedio: 5.2
Aprobación: 83 %
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

notas = pd.read_csv("notas.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

notas = pd.read_csv("notas.csv")
plt.hist(notas["nota"], bins=5, edgecolor="white")
plt.title("Notas del certamen")
plt.xlabel("Nota")
plt.ylabel("Estudiantes")
plt.show()

print(f"Promedio: {notas['nota'].mean():.1f}")
print(f"Aprobación: {(notas['nota'] >= 4.0).mean() * 100:.0f} %")
```

<!-- explicacion -->
El promedio resume las notas en un número, pero el histograma muestra lo que el número esconde: si el curso está parejo o si hay un grupo que se quedó atrás.

<!-- pasos -->
1. Dibuja el histograma de la columna de las notas, con 5 tramos.
2. Ponle título y nombres a los ejes, y muéstralo.
3. Calcula el promedio.
4. Compara las notas con 4.0. El promedio de esos verdaderos y falsos es la proporción que aprobó.
5. Pásala a porcentaje, sin decimales.

<!-- ojo -->
Una nota de justo 4.0 también aprueba.

<!-- pregunta -->
```quiz
question: ¿Qué muestra el alto de cada barra?
options:
  - Una nota
  - Cuántas notas cayeron en ese tramo
  - El promedio de ese tramo
answer: 1
explain: Por eso el eje y son estudiantes.
```
