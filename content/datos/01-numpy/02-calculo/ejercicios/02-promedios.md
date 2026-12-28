---
title: Promedios por fila y por columna
difficulty: media
minutes: 12
tags:
  - axis
  - mean
  - argmax
summary: Promedia una tabla de notas por evaluación y por estudiante.
hints:
  - Junta las filas en una lista con un ciclo y conviértela con np.array(filas, dtype=float).
  - text: mean(axis=0) promedia cada columna y mean(axis=1), cada fila. argmax entrega la posición del mayor, contando desde 0.
    after: 2
tests:
  - in: |-
      3
      5.5 6.0 4.8 6.5
      3.9 4.2 5.1 4.4
      6.8 7.0 6.1 6.6
    out: |
      Por evaluación: [5.4 5.7 5.3 5.8]
      Por estudiante: [5.7 4.4 6.6]
      Mejor estudiante: 3
  - in: |-
      2
      4.0 4.0 4.0 4.0
      7.0 6.0 5.0 2.0
    out: |
      Por evaluación: [5.5 5.  4.5 3. ]
      Por estudiante: [4. 5.]
      Mejor estudiante: 2
  - in: |-
      4
      2.0 3.5 4.1 5.0
      6.2 5.8 6.9 7.0
      4.4 4.6 3.8 4.0
      5.1 5.0 5.3 4.9
    hidden: true
    out: |
      Por evaluación: [4.4 4.7 5.  5.2]
      Por estudiante: [3.6 6.5 4.2 5.1]
      Mejor estudiante: 2
check: tokens
---

Un curso tiene 4 evaluaciones. La entrada trae la cantidad de estudiantes y luego una línea por estudiante con sus 4 notas. Muestra, redondeados a un decimal:

1. el promedio de cada evaluación,
2. el promedio de cada estudiante,

y después el número del estudiante con mejor promedio, contando desde 1.

Con esta entrada:

```text
3
5.5 6.0 4.8 6.5
3.9 4.2 5.1 4.4
6.8 7.0 6.1 6.6
```

la salida es:

```output
Por evaluación: [5.4 5.7 5.3 5.8]
Por estudiante: [5.7 4.4 6.6]
Mejor estudiante: 3
```

<!-- plantilla -->
```python
import numpy as np

n = int(input())
filas = []
for i in range(n):
    filas.append(input().split())
notas = np.array(filas, dtype=float)

```

<!-- solucion -->
```python
import numpy as np

n = int(input())
filas = []
for i in range(n):
    filas.append(input().split())
notas = np.array(filas, dtype=float)

por_estudiante = notas.mean(axis=1)
print("Por evaluación:", notas.mean(axis=0).round(1))
print("Por estudiante:", por_estudiante.round(1))
print("Mejor estudiante:", por_estudiante.argmax() + 1)
```

<!-- explicacion -->
La tabla tiene una fila por estudiante y una columna por evaluación. Con `axis=0` desaparecen las filas y queda un promedio por evaluación; con `axis=1` desaparecen las columnas y queda uno por estudiante. `argmax` cuenta desde 0, por eso se le suma 1.

<!-- pasos -->
1. La tabla tiene una fila por estudiante y una columna por evaluación.
2. Para el promedio de cada evaluación, resume hacia abajo, por columna.
3. Para el de cada estudiante, resume hacia el lado, por fila.
4. Busca la posición del mayor promedio por estudiante, y súmale uno.

<!-- ojo -->
El mejor se elige con los promedios completos. El redondeo es solo para mostrarlos.

<!-- pregunta -->
```quiz
question: Hay 30 estudiantes. ¿Cuántos números muestra «Por evaluación»?
options:
  - "30"
  - "4"
  - "120"
answer: 1
explain: Es un promedio por cada una de las 4 evaluaciones.
```
