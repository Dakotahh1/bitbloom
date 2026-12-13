---
title: Tabla de potencias
difficulty: media
minutes: 20
tags:
  - for
  - acumulador
summary: Muestra las potencias de una base desde el exponente 0 hasta n, sin usar el operador **.
tests:
  - in: |-
      2
      5
    out: |
      2^0 = 1
      2^1 = 2
      2^2 = 4
      2^3 = 8
      2^4 = 16
      2^5 = 32
  - in: |-
      7
      0
    out: |
      7^0 = 1
  - in: |-
      -3
      4
    hidden: true
    out: |
      -3^0 = 1
      -3^1 = -3
      -3^2 = 9
      -3^3 = -27
      -3^4 = 81
  - in: |-
      10
      6
    hidden: true
    out: |
      10^0 = 1
      10^1 = 10
      10^2 = 100
      10^3 = 1000
      10^4 = 10000
      10^5 = 100000
      10^6 = 1000000
---

Lee una base `b` (entero) y un exponente máximo `n` (entero no negativo), cada uno en una línea. Muestra las potencias de `b` desde el exponente 0 hasta `n`, una por línea. No uses `**` ni `pow`: cada potencia se obtiene multiplicando la anterior por la base.

Con la entrada:

```
2
5
```

La salida es:

```output
2^0 = 1
2^1 = 2
2^2 = 4
2^3 = 8
2^4 = 16
2^5 = 32
```

<!-- plantilla -->
```python
b = int(input())
n = int(input())

```

<!-- solucion -->
```python
b = int(input())
n = int(input())

potencia = 1
for e in range(n + 1):
    print(f"{b}^{e} = {potencia}")
    potencia *= b
```

<!-- explicacion -->
No hace falta recalcular cada potencia desde cero: basta con multiplicar la anterior por la base. Por eso se muestra antes de multiplicar, empezando con 1, que es la potencia 0.
