---
title: Nota final ponderada
difficulty: media
minutes: 15
tags:
  - broadcasting
  - axis
  - round
summary: Calcula la nota final de cada estudiante con tres evaluaciones ponderadas.
tests:
  - in: |
      30 30 40
      3
      5.0 4.2 6.1
      3.5 3.0 4.1
      6.8 6.5 7.0
    out: |
      Estudiante 1: 5.2
      Estudiante 2: 3.6
      Estudiante 3: 6.8
      Aprobados: 2 de 3
  - in: |
      50 25 25
      2
      4.0 4.0 4.0
      3.9 3.2 3.4
    hidden: true
    out: |
      Estudiante 1: 4.0
      Estudiante 2: 3.6
      Aprobados: 1 de 2
  - in: |
      20 30 50
      4
      2.0 3.1 4.5
      5.5 6.0 6.3
      1.8 2.5 3.0
      4.4 3.8 4.2
    hidden: true
    out: |
      Estudiante 1: 3.6
      Estudiante 2: 6.0
      Estudiante 3: 2.6
      Estudiante 4: 4.1
      Aprobados: 2 de 4
---

La primera línea trae el peso de cada una de las tres evaluaciones de un ramo, en porcentaje. La segunda trae la cantidad de estudiantes, y cada línea siguiente las tres notas de uno de ellos.

Calcula la nota final de cada estudiante, la suma de cada nota por su peso dividida por 100, redondeada a un decimal. Muéstralas numeradas desde 1 y después cuántos aprobaron, con nota final de 4.0 o más. Usa arreglos de NumPy para el cálculo, sin un ciclo que recorra las notas.

Con la entrada:

```
30 30 40
3
5.0 4.2 6.1
3.5 3.0 4.1
6.8 6.5 7.0
```

```output
Estudiante 1: 5.2
Estudiante 2: 3.6
Estudiante 3: 6.8
Aprobados: 2 de 3
```

<!-- plantilla -->
```python
import numpy as np

pesos = np.array(input().split(), dtype=float)
n = int(input())
notas = np.array([input().split() for _ in range(n)], dtype=float)

```

<!-- solucion -->
```python
import numpy as np

pesos = np.array(input().split(), dtype=float)
n = int(input())
notas = np.array([input().split() for _ in range(n)], dtype=float)

finales = np.round((notas * pesos).sum(axis=1) / 100, 1)
for i in range(n):
    print(f"Estudiante {i + 1}: {finales[i]}")
print(f"Aprobados: {(finales >= 4.0).sum()} de {n}")
```

<!-- explicacion -->
`notas` tiene una fila por estudiante y `pesos` una columna por evaluación, así que `notas * pesos` multiplica cada nota por su peso sin ciclos. Sumar con `axis=1` junta las tres evaluaciones de cada fila. El ciclo solo muestra los resultados.
