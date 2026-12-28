---
title: Sin repetidos
difficulty: media
minutes: 10
tags:
  - listas
  - in
summary: Muestra una lista sin repetidos, conservando el orden de la primera aparición.
hints:
  - Arma una lista nueva y agrega cada número solo si todavía no está en ella.
tests:
  - in: |-
      8
      4
      7
      4
      2
      7
      7
      9
      2
    out: |
      [4, 7, 2, 9]
      Distintos: 4
  - in: |-
      4
      1
      1
      1
      1
    out: |
      [1]
      Distintos: 1
  - in: |-
      6
      5
      3
      8
      1
      9
      2
    hidden: true
    out: |
      [5, 3, 8, 1, 9, 2]
      Distintos: 6
  - in: |-
      10
      -1
      0
      -1
      0
      3
      3
      -1
      4
      0
      4
    hidden: true
    out: |
      [-1, 0, 3, 4]
      Distintos: 4
---

Lee `n` y después `n` enteros, uno por línea. Muestra la lista de números sin repetidos, en el orden en que aparecieron por primera vez, y cuántos números distintos había.

Con la entrada `8` seguida de `4 7 4 2 7 7 9 2` (uno por línea), la salida es:

```output
[4, 7, 2, 9]
Distintos: 4
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
unicos = []
for i in range(n):
    x = int(input())
    if x not in unicos:
        unicos.append(x)

print(unicos)
print(f"Distintos: {len(unicos)}")
```

<!-- explicacion -->
`x not in unicos` pregunta si el dato todavía no está en la lista. Parece un solo paso, pero por dentro Python la recorre elemento por elemento hasta encontrarlo o llegar al final.

<!-- pasos -->
1. Parte con una lista vacía para los números distintos.
2. Por cada número leído, revisa si ya está en ella.
3. Si no está, agrégalo al final.
4. Muestra la lista y su largo.

<!-- ojo -->
Los números quedan en el orden en que aparecieron, sin ordenarlos.

<!-- pregunta -->
```quiz
question: Llegan 8, 3, 8 y 1. ¿Qué lista se muestra?
options:
  - "[1, 3, 8]"
  - "[8, 3, 1]"
  - "[3, 8, 1]"
answer: 1
explain: El 8 se queda en el lugar de su primera aparición.
```
