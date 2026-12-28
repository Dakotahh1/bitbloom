---
title: Tabla de multiplicar
difficulty: facil
minutes: 5
tags:
  - for
  - range
summary: Muestra la tabla de multiplicar de un número, del 1 al 10.
hints:
  - Usa for i in range(1, 11) para que i vaya del 1 al 10.
tests:
  - in: '7'
    out: |
      7 x 1 = 7
      7 x 2 = 14
      7 x 3 = 21
      7 x 4 = 28
      7 x 5 = 35
      7 x 6 = 42
      7 x 7 = 49
      7 x 8 = 56
      7 x 9 = 63
      7 x 10 = 70
  - in: '1'
    out: |
      1 x 1 = 1
      1 x 2 = 2
      1 x 3 = 3
      1 x 4 = 4
      1 x 5 = 5
      1 x 6 = 6
      1 x 7 = 7
      1 x 8 = 8
      1 x 9 = 9
      1 x 10 = 10
  - in: '12'
    hidden: true
    out: |
      12 x 1 = 12
      12 x 2 = 24
      12 x 3 = 36
      12 x 4 = 48
      12 x 5 = 60
      12 x 6 = 72
      12 x 7 = 84
      12 x 8 = 96
      12 x 9 = 108
      12 x 10 = 120
  - in: '-3'
    hidden: true
    out: |
      -3 x 1 = -3
      -3 x 2 = -6
      -3 x 3 = -9
      -3 x 4 = -12
      -3 x 5 = -15
      -3 x 6 = -18
      -3 x 7 = -21
      -3 x 8 = -24
      -3 x 9 = -27
      -3 x 10 = -30
---

Lee un entero `n` y muestra su tabla de multiplicar del 1 al 10, una multiplicación por línea.

Con la entrada `7`:

```output
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
```

<!-- explicacion -->
`range(1, 11)` genera del 1 al 10 porque el límite superior no se incluye. La variable `i` cuenta las vueltas y a la vez es el segundo factor de cada multiplicación.

<!-- pasos -->
1. Lee el número.
2. Repite del 1 al 10, incluido el 10.
3. En cada vuelta muestra la multiplicación completa en una línea.

<!-- ojo -->
Hay un espacio a cada lado de la x y del signo igual.

<!-- pregunta -->
```quiz
question: La entrada es 4. ¿Cuál es la tercera línea?
options:
  - "3 x 4 = 12"
  - "4 x 3 = 12"
  - "4 x 2 = 8"
answer: 1
explain: Primero va el número leído y después el de la vuelta, que parte en 1.
```
